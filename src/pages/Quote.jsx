import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { Button, Container, Panel, Section } from '@/components/ui';
import { Chip, ContactRows, contactItems } from '@/components/layout/ContactList';
import {
  CheckIcon,
  FacadeIcon,
  HouseIcon,
  KeyIcon,
  LandscapeIcon,
  PersonIcon,
  PlusIcon,
  PoolIcon,
  QuoteDocIcon,
  RollerIcon,
  RoofIcon,
} from '@/components/ui/Icons';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND, EMAIL_DISPLAY, PENDING, whatsappUrl } from '@/data/site';
import { BUDGETS, CONTACT_PREFS, LIMITS, PROJECT_TYPES, PROPERTY_TYPES, TIMELINES, validateQuote } from '@/data/quote';
import { cn } from '@/lib/utils';

/**
 * /devis - la demande de projet (pas un devis automatique).
 *
 * 1 Projet → 2 Lieu et calendrier → 3 Coordonnées → 4 Code reçu par e-mail,
 * saisi ici même → 5 Récapitulatif modifiable → envoi → confirmation.
 * L'adresse e-mail est vérifiée réellement (D-029) : /api/otp envoie un
 * code, sa preuve signée accompagne la demande vers /api/lead.
 *
 * Brouillon : seulement le projet (pas les coordonnées, pas les fichiers),
 * en sessionStorage, effacé à la fermeture de l'onglet ou à l'envoi.
 */

/* Le symbole de chaque type de travaux, comme les tuiles de la PR #7. */
const PROJECT_ICONS = {
  'Rénovation complète': HouseIcon,
  'Finitions intérieures': RollerIcon,
  'Aménagement extérieur': LandscapeIcon,
  Toiture: RoofIcon,
  Façade: FacadeIcon,
  Piscine: PoolIcon,
  'Autre projet': PlusIcon,
};

const STEPS = ['Projet', 'Lieu et calendrier', 'Coordonnées', 'Vérification', 'Récapitulatif'];
const TITLES = [
  'Votre projet',
  'Où et quand',
  'Comment vous joindre',
  'Vérifiez votre adresse e-mail',
  'Relisez votre demande',
];
const DRAFT_KEY = 'chaudrel:devis';
const DRAFT_FIELDS = ['projectType', 'propertyType', 'description', 'postalCode', 'commune', 'timeline', 'budget'];
const RESEND_AFTER = 30;

const EMPTY = {
  projectType: '',
  propertyType: '',
  description: '',
  postalCode: '',
  commune: '',
  timeline: '',
  budget: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  contactPref: 'email',
  consent: false,
  company: '',
};

/* Champ → étape, pour renvoyer le visiteur au bon endroit après une erreur. */
const FIELD_STEP = {
  projectType: 1,
  propertyType: 1,
  description: 1,
  postalCode: 2,
  commune: 2,
  timeline: 2,
  budget: 2,
  firstName: 3,
  lastName: 3,
  email: 3,
  phone: 3,
  contactPref: 3,
  consent: 3,
};

async function post(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  // Sans réponse JSON, ce n'est pas notre fonction qui répond (aperçu local
  // sans API, coupure réseau) : on le dit plutôt que de simuler un succès.
  if (!(res.headers.get('content-type') || '').includes('application/json')) {
    return { ok: false, status: res.status, body: { code: 'unreachable' } };
  }
  return { ok: res.ok, status: res.status, body: await res.json().catch(() => ({})) };
}

export default function Quote() {
  const [step, setStep] = useState(1);
  const [reached, setReached] = useState(1);
  const [editing, setEditing] = useState(false);
  const [data, setData] = useState(EMPTY);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState(null);
  const [otp, setOtp] = useState({ token: '', sentTo: '', sentAt: 0, proof: '', proofFor: '' });
  const [code, setCode] = useState('');
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const headRef = useRef(null);
  const formRef = useRef(null);
  const stepRef = useRef(step);
  stepRef.current = step;

  /* Arrivée : brouillon de la session, puis métier passé dans l'adresse. */
  useEffect(() => {
    let draft = {};
    try {
      draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}');
    } catch {
      draft = {};
    }
    const metier = new URLSearchParams(window.location.search).get('metier');
    const fromUrl = PROJECT_TYPES.find((t) => t.service && t.service === metier)?.value;
    const restored = Object.fromEntries(
      DRAFT_FIELDS.filter((k) => typeof draft[k] === 'string' && draft[k]).map((k) => [k, draft[k]])
    );
    setData((d) => ({ ...d, ...restored, ...(fromUrl && !restored.projectType ? { projectType: fromUrl } : {}) }));
  }, []);

  /* Brouillon : le projet seulement, le temps de la session. */
  useEffect(() => {
    if (done) return undefined;
    const id = setTimeout(() => {
      try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(Object.fromEntries(DRAFT_FIELDS.map((k) => [k, data[k]]))));
      } catch {
        /* stockage indisponible : le brouillon reste en mémoire */
      }
    }, 400);
    return () => clearTimeout(id);
  }, [data, done]);

  /* Abandon : mesuré à la fermeture de la page si le formulaire a été commencé. */
  useEffect(() => {
    const onHide = () => {
      if (started.current && !done) track(EVENTS.QUOTE_ABANDON, { step: stepRef.current });
    };
    window.addEventListener('pagehide', onHide);
    return () => window.removeEventListener('pagehide', onHide);
  }, [done]);

  const set = (key) => (value) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
    if (!started.current) {
      started.current = true;
      track(EVENTS.QUOTE_START);
    }
  };

  const goTo = (n, { edit = false, keepNotice = false } = {}) => {
    setStep(n);
    setReached((r) => Math.max(r, n));
    setEditing(edit);
    if (!keepNotice) setNotice(null);
    requestAnimationFrame(() => {
      const top = formRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) window.scrollTo({ top: window.scrollY + top - 120, behavior: 'smooth' });
      headRef.current?.focus({ preventScroll: true });
    });
  };

  const check = (n) => {
    const e = validateQuote(data, n);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) requestAnimationFrame(() => document.getElementById(`f-${first}`)?.focus());
    return !first;
  };

  const email = data.email.trim().toLowerCase();
  const verified = Boolean(otp.proof) && otp.proofFor === email;

  /* Erreurs serveur : un message clair, et toujours une autre voie. */
  const fail = (r, phase) => {
    const unavailable = r.body?.code === 'email_unconfigured' || r.body?.code === 'unreachable';
    setNotice({
      // Code refusé par la limite ou envoi en échec : la demande ne doit pas se perdre.
      fallback: unavailable || phase === 'submit' || r.status === 429 || r.status >= 500,
      text: unavailable
        ? 'L’envoi en ligne n’est pas disponible pour le moment. Votre demande est prête : envoyez-la par e-mail, ou passez par la page contact.'
        : r.body?.error || 'Une erreur est survenue. Réessayez dans un instant.',
    });
  };

  const sendCode = async () => {
    setBusy('send');
    setNotice(null);
    try {
      const r = await post('/api/otp', { action: 'send', email });
      if (r.ok) {
        setOtp((o) => ({ ...o, token: r.body.token, sentTo: email, sentAt: Date.now() }));
        setCode('');
        setErrors({});
        track(EVENTS.QUOTE_VERIFY_SENT);
        goTo(4, { edit: editing });
      } else fail(r, 'send');
    } catch {
      fail({ body: { code: 'unreachable' } }, 'send');
    } finally {
      setBusy('');
    }
  };

  const verify = async () => {
    if (code.length !== 6) {
      setErrors({ code: 'Saisissez les six chiffres reçus par e-mail.' });
      document.getElementById('f-code')?.focus();
      return;
    }
    setBusy('verify');
    setNotice(null);
    try {
      const r = await post('/api/otp', { action: 'verify', email: otp.sentTo, code, token: otp.token });
      if (r.ok) {
        setOtp((o) => ({ ...o, proof: r.body.proof, proofFor: o.sentTo }));
        track(EVENTS.QUOTE_VERIFY_OK);
        track(EVENTS.QUOTE_REVIEW);
        goTo(5);
      } else {
        track(EVENTS.QUOTE_VERIFY_FAIL, { reason: r.body.code });
        if (r.body.code === 'code_wrong') {
          setErrors({ code: r.body.error });
          document.getElementById('f-code')?.select();
        } else fail(r, 'verify');
      }
    } catch {
      fail({ body: { code: 'unreachable' } }, 'verify');
    } finally {
      setBusy('');
    }
  };

  const next = () => {
    if (!check(step)) return;
    track(EVENTS.QUOTE_STEP, { step, name: STEPS[step - 1] });
    if (step === 3) {
      if (verified) {
        track(EVENTS.QUOTE_REVIEW);
        return goTo(5);
      }
      return sendCode();
    }
    if (editing) return verified ? goTo(5) : goTo(3, { edit: true });
    return goTo(step + 1);
  };

  const submit = async () => {
    const all = validateQuote(data);
    if (Object.keys(all).length) {
      setErrors(all);
      return goTo(FIELD_STEP[Object.keys(all)[0]], { edit: true });
    }
    setBusy('submit');
    setNotice(null);
    track(EVENTS.QUOTE_SUBMIT, { projectType: data.projectType, files: files.length });
    try {
      const r = await post('/api/lead', {
        ...data,
        email,
        proof: otp.proof,
        files: files.map((f) => ({ name: f.name, type: f.type, data: f.data })),
      });
      if (r.ok) {
        setDone(true);
        try {
          sessionStorage.removeItem(DRAFT_KEY);
        } catch {
          /* rien à effacer */
        }
        track(EVENTS.QUOTE_SUCCESS, { projectType: data.projectType });
        window.scrollTo({ top: 0 });
        return undefined;
      }
      track(EVENTS.QUOTE_ERROR, { code: r.body.code ?? r.status });
      if (r.body.code === 'unverified') {
        setOtp((o) => ({ ...o, proof: '', proofFor: '' }));
        return sendCode();
      }
      if (r.body.fields) {
        setErrors(r.body.fields);
        return goTo(FIELD_STEP[Object.keys(r.body.fields)[0]] ?? 1, { edit: true });
      }
      return fail(r, 'submit');
    } catch {
      return fail({ body: { code: 'unreachable' } }, 'submit');
    } finally {
      setBusy('');
    }
  };

  if (done) return <Done data={data} email={email} />;

  const label =
    busy === 'send'
      ? 'Envoi du code…'
      : busy === 'verify'
        ? 'Vérification…'
        : busy === 'submit'
          ? 'Envoi de la demande…'
          : step === 3
            ? verified
              ? 'Voir le récapitulatif'
              : 'Recevoir mon code'
            : step === 4
              ? 'Vérifier le code'
              : step === 5
                ? 'Envoyer ma demande'
                : editing
                  ? 'Enregistrer'
                  : 'Continuer';

  return (
    <>
      <PageHeader
        title="Demander un devis."
        intro="Quelques questions pour comprendre votre projet. C’est gratuit et sans engagement : nous revenons vers vous pour en parler et, si le projet le demande, venir voir sur place."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Demander un devis' }]}
      />

      <Section className="pt-block">
        <Container className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div ref={formRef} className="scroll-mt-28 lg:col-span-8">
            <Panel pad="p-6 sm:p-10">
              <Stepper step={step} reached={reached} onGo={(n) => goTo(n, { edit: reached >= 5 })} />

              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step === 4) verify();
                  else if (step === 5) submit();
                  else next();
                }}
                className="relative mt-10"
              >
                {/* Champ piège pour les robots : invisible, jamais rempli par un humain. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="f-company">Ne pas remplir</label>
                  <input
                    id="f-company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={data.company}
                    onChange={(e) => set('company')(e.target.value)}
                  />
                </div>

                <h2
                  ref={headRef}
                  tabIndex={-1}
                  className="font-display text-[1.9rem] leading-tight text-ink outline-none sm:text-[2.3rem]"
                >
                  {TITLES[step - 1]}
                </h2>

                {step === 1 && (
                  <div className="mt-8 space-y-10">
                    <Tiles
                      id="projectType"
                      legend="Type de travaux"
                      options={PROJECT_TYPES.map((t) => t.value)}
                      value={data.projectType}
                      onChange={set('projectType')}
                      error={errors.projectType}
                      icons={PROJECT_ICONS}
                    />
                    <Pills
                      id="propertyType"
                      legend="Type de bien"
                      options={PROPERTY_TYPES}
                      value={data.propertyType}
                      onChange={set('propertyType')}
                      error={errors.propertyType}
                    />
                    <Field
                      id="description"
                      label="Décrivez votre projet"
                      hint="Les pièces ou parties concernées, leur état, ce que vous souhaitez. Quelques phrases suffisent."
                      error={errors.description}
                    >
                      {(props) => (
                        <textarea
                          {...props}
                          rows={6}
                          maxLength={LIMITS.description}
                          value={data.description}
                          onChange={(e) => set('description')(e.target.value)}
                          placeholder="Ex. : maison des années 30, toiture en tuiles à refaire et combles à isoler ; infiltrations au-dessus de la salle de bain."
                        />
                      )}
                    </Field>
                    <FileUpload files={files} onChange={setFiles} />
                  </div>
                )}

                {step === 2 && (
                  <div className="mt-8 space-y-10">
                    <div className="grid gap-6 sm:grid-cols-[minmax(0,11rem)_1fr]">
                      <Field id="postalCode" label="Code postal du chantier" error={errors.postalCode}>
                        {(props) => (
                          <input
                            {...props}
                            inputMode="numeric"
                            autoComplete="postal-code"
                            maxLength={4}
                            value={data.postalCode}
                            onChange={(e) => set('postalCode')(e.target.value.replace(/\D/g, ''))}
                          />
                        )}
                      </Field>
                      <Field id="commune" label="Commune" optional error={errors.commune}>
                        {(props) => (
                          <input
                            {...props}
                            autoComplete="address-level2"
                            maxLength={LIMITS.commune}
                            value={data.commune}
                            onChange={(e) => set('commune')(e.target.value)}
                          />
                        )}
                      </Field>
                    </div>
                    <Pills
                      id="timeline"
                      legend="Quand souhaitez-vous commencer ?"
                      optional
                      options={TIMELINES}
                      value={data.timeline}
                      onChange={set('timeline')}
                      error={errors.timeline}
                    />
                    <Pills
                      id="budget"
                      legend="Budget envisagé"
                      optional
                      hint="Une fourchette large suffit ; elle aide à proposer des solutions réalistes."
                      options={BUDGETS}
                      value={data.budget}
                      onChange={set('budget')}
                      error={errors.budget}
                    />
                  </div>
                )}

                {step === 3 && (
                  <div className="mt-8 space-y-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id="firstName" label="Prénom" error={errors.firstName}>
                        {(props) => (
                          <input
                            {...props}
                            autoComplete="given-name"
                            maxLength={LIMITS.name}
                            value={data.firstName}
                            onChange={(e) => set('firstName')(e.target.value)}
                          />
                        )}
                      </Field>
                      <Field id="lastName" label="Nom" error={errors.lastName}>
                        {(props) => (
                          <input
                            {...props}
                            autoComplete="family-name"
                            maxLength={LIMITS.name}
                            value={data.lastName}
                            onChange={(e) => set('lastName')(e.target.value)}
                          />
                        )}
                      </Field>
                    </div>
                    <Field
                      id="email"
                      label="E-mail"
                      hint="Nous y envoyons un code de vérification, puis l’accusé de réception de votre demande."
                      error={errors.email}
                    >
                      {(props) => (
                        <input
                          {...props}
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          value={data.email}
                          onChange={(e) => set('email')(e.target.value)}
                        />
                      )}
                    </Field>
                    <Pills
                      id="contactPref"
                      legend="Comment préférez-vous être recontacté ?"
                      options={CONTACT_PREFS.map((c) => c.label)}
                      value={CONTACT_PREFS.find((c) => c.value === data.contactPref)?.label}
                      onChange={(l) => set('contactPref')(CONTACT_PREFS.find((c) => c.label === l).value)}
                      error={errors.contactPref}
                    />
                    <Field
                      id="phone"
                      label="Téléphone"
                      optional={data.contactPref === 'email'}
                      hint={data.contactPref === 'email' ? 'Utile pour convenir d’une visite.' : undefined}
                      error={errors.phone}
                    >
                      {(props) => (
                        <input
                          {...props}
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          maxLength={LIMITS.phone}
                          value={data.phone}
                          onChange={(e) => set('phone')(e.target.value)}
                        />
                      )}
                    </Field>
                    <div>
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          id="f-consent"
                          type="checkbox"
                          checked={data.consent}
                          onChange={(e) => set('consent')(e.target.checked)}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? 'f-consent-error' : undefined}
                          className="mt-1 h-[18px] w-[18px] flex-none"
                        />
                        <span className="t-small text-ink/80">
                          J’accepte que Chaudrel Rénovation utilise ces informations pour répondre à ma demande.{' '}
                          <Link to="/confidentialite" target="_blank" className="link-line text-ink">
                            Confidentialité
                          </Link>
                        </span>
                      </label>
                      {errors.consent && <FieldError id="f-consent-error">{errors.consent}</FieldError>}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="mt-6 space-y-6">
                    <p className="t-body max-w-[54ch] text-ink/80">
                      Un code à six chiffres vient d’être envoyé à{' '}
                      <strong className="font-medium text-ink">{otp.sentTo}</strong>. Saisissez-le ci-dessous. Il est
                      valable dix minutes ; pensez à regarder dans les courriers indésirables.
                    </p>
                    <Field id="code" label="Code de vérification" error={errors.code}>
                      {(props) => (
                        <input
                          {...props}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          value={code}
                          onChange={(e) => {
                            setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                            setErrors({});
                          }}
                          className={cn(
                            props.className,
                            't-num max-w-[12rem] text-center text-[1.5rem] tracking-[0.4em]'
                          )}
                        />
                      )}
                    </Field>
                    <ResendRow
                      sentAt={otp.sentAt}
                      busy={busy === 'send'}
                      onResend={sendCode}
                      onChangeEmail={() => goTo(3, { edit: editing })}
                    />
                  </div>
                )}

                {step === 5 && (
                  <Review data={data} email={email} files={files} onEdit={(n) => goTo(n, { edit: true })} />
                )}

                {notice && <Notice notice={notice} data={data} />}

                <div className="mt-10 flex flex-col-reverse gap-3 border-t border-ink/[0.09] pt-8 sm:flex-row sm:items-center sm:justify-between">
                  {step > 1 && step < 5 && !editing ? (
                    <Button variant="soft" onClick={() => goTo(step === 4 ? 3 : step - 1)} disabled={Boolean(busy)}>
                      Retour
                    </Button>
                  ) : editing && step < 5 && verified ? (
                    <Button variant="soft" onClick={() => goTo(5)} disabled={Boolean(busy)}>
                      Revenir au récapitulatif
                    </Button>
                  ) : (
                    <span />
                  )}
                  <Button type="submit" size="lg" arrow disabled={Boolean(busy)}>
                    {label}
                  </Button>
                </div>
                {step === 5 && (
                  <p className="t-caption mt-4 text-ink/60 sm:text-right">
                    En envoyant, vous confirmez ces informations. Elles servent uniquement à vous répondre.
                  </p>
                )}
                <p aria-live="polite" className="sr-only">
                  {busy ? 'Traitement en cours' : ''}
                </p>
              </form>
            </Panel>
          </div>

          <Aside data={data} files={files} verified={verified} />
        </Container>
      </Section>
    </>
  );
}

/* ---------- Étapes ---------- */

/** Les cinq étapes en un coup d'œil (dessin de la PR #7) : faites (cochées,
    cliquables pour y revenir), en cours (bronze), à venir. L'étape du code
    ne se rouvre pas d'un clic : elle suit l'envoi d'un nouveau code. */
function Stepper({ step, reached, onGo }) {
  return (
    <ol className="flex items-start" aria-label={`Étape ${step} sur ${STEPS.length} : ${STEPS[step - 1]}`}>
      {STEPS.map((name, i) => {
        const n = i + 1;
        const on = n === step;
        const done = n !== step && n <= reached;
        const can = done && n !== 4;
        const Dot = can ? 'button' : 'span';
        return (
          <li
            key={name}
            aria-current={on ? 'step' : undefined}
            className="relative flex flex-1 flex-col items-center text-center"
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-[calc(-50%+24px)] right-[calc(50%+24px)] top-[17px] h-px transition-colors duration-500',
                  n <= Math.max(step, reached) ? 'bg-gold' : 'bg-ink/15'
                )}
              />
            )}
            <Dot
              {...(can ? { type: 'button', onClick: () => onGo(n), 'aria-label': `Aller à l’étape ${name}` } : {})}
              className={cn(
                'grid h-9 w-9 place-items-center rounded-full text-[13px] font-medium tabular-nums transition-colors duration-300',
                done && 'bg-gold text-white',
                can && 'hover:bg-gold-hover',
                on && 'border-2 border-gold bg-gold/10 text-ink',
                !done && !on && 'border border-ink/15 text-ink/50'
              )}
            >
              {done ? <CheckIcon size={16} aria-hidden="true" /> : n}
            </Dot>
            <span
              className={cn('t-small mt-2.5 px-1 leading-tight', on ? 'block text-ink' : 'hidden text-ink/60 sm:block')}
            >
              {name}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Récapitulatif ---------- */

function Review({ data, email, files, onEdit }) {
  const pref = CONTACT_PREFS.find((c) => c.value === data.contactPref)?.label;
  const groups = [
    {
      step: 1,
      title: 'Projet',
      rows: [
        ['Type de travaux', data.projectType],
        ['Type de bien', data.propertyType],
        ['Description', data.description],
        ['Pièces jointes', files.length ? files.map((f) => f.name).join(', ') : 'Aucune'],
      ],
    },
    {
      step: 2,
      title: 'Lieu et calendrier',
      rows: [
        ['Lieu', [data.postalCode, data.commune].filter(Boolean).join(' ')],
        ['Échéance', data.timeline || 'Non précisée'],
        ['Budget', data.budget || 'Non précisé'],
      ],
    },
    {
      step: 3,
      title: 'Coordonnées',
      rows: [
        ['Nom', `${data.firstName} ${data.lastName}`],
        ['E-mail', `${email} (vérifiée)`],
        ['Téléphone', data.phone || 'Non communiqué'],
        ['Recontact', pref],
      ],
    },
  ];
  return (
    <div className="mt-8 space-y-3">
      {groups.map((g) => (
        <section key={g.title} className="rounded-lg border border-ink/[0.09] bg-shell px-5 py-5 sm:px-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[1.35rem] leading-tight text-ink">{g.title}</h3>
            <button
              type="button"
              onClick={() => onEdit(g.step)}
              className="t-label link-line pb-1 text-ink"
              aria-label={`Modifier : ${g.title}`}
            >
              Modifier
            </button>
          </div>
          <dl className="mt-4 grid gap-3">
            {g.rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="t-small text-ink/60">{k}</dt>
                <dd className="t-small whitespace-pre-line break-words text-ink/90">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

/* ---------- Renvoyer le code ---------- */

function ResendRow({ sentAt, busy, onResend, onChangeEmail }) {
  const [now, setNow] = useState(Date.now());
  const wait = Math.max(0, RESEND_AFTER - Math.floor((now - sentAt) / 1000));
  useEffect(() => {
    if (wait === 0) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [wait]);
  return (
    <div className="t-small flex flex-wrap items-center gap-x-6 gap-y-2 text-ink/70">
      <button
        type="button"
        onClick={onResend}
        disabled={wait > 0 || busy}
        className="link-line text-ink disabled:cursor-not-allowed disabled:text-ink/60 disabled:[background-size:0_1px]"
      >
        {wait > 0 ? `Renvoyer le code (dans ${wait} s)` : 'Renvoyer le code'}
      </button>
      <button type="button" onClick={onChangeEmail} className="link-line text-ink">
        Modifier l’adresse e-mail
      </button>
    </div>
  );
}

/* ---------- Message et voie de secours ---------- */

function Notice({ notice, data }) {
  const mailto = useMemo(() => {
    const lines = [
      `Type de travaux : ${data.projectType}`,
      `Type de bien : ${data.propertyType}`,
      `Lieu : ${[data.postalCode, data.commune].filter(Boolean).join(' ')}`,
      data.timeline ? `Échéance : ${data.timeline}` : '',
      data.budget ? `Budget : ${data.budget}` : '',
      '',
      data.description,
      '',
      [`${data.firstName} ${data.lastName}`, data.phone, data.email].filter(Boolean).join(' · '),
    ];
    return `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Demande de devis : ${data.projectType || 'rénovation'}`
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
  }, [data]);

  return (
    <div role="alert" className="mt-8 rounded-lg border border-error/40 bg-error/[0.07] px-5 py-4">
      <p className="t-small text-ink">{notice.text}</p>
      {notice.fallback && (
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <Button href={mailto} size="sm" onClick={() => track(EVENTS.EMAIL_CLICK, { source: 'quote_fallback' })}>
            Envoyer par e-mail
          </Button>
          {whatsappUrl() && (
            <Button
              href={whatsappUrl(
                `Bonjour Chaudrel, je souhaite un devis : ${data.projectType || 'rénovation'}${data.postalCode ? ` à ${data.postalCode}` : ''}.`
              )}
              variant="soft"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'quote_fallback' })}
            >
              WhatsApp
            </Button>
          )}
          {BRAND.phones[0] && (
            <Button
              href={`tel:${BRAND.phones[0].tel}`}
              variant="soft"
              size="sm"
              onClick={() => track(EVENTS.PHONE_CLICK, { source: 'quote_fallback' })}
            >
              Appeler {BRAND.phones[0].name}
            </Button>
          )}
          <Button to="/contact" variant="soft" size="sm">
            Page contact
          </Button>
        </div>
      )}
    </div>
  );
}

/* ---------- Colonne latérale ---------- */

function Aside({ data, files, verified }) {
  const rows = [
    ['Travaux', data.projectType],
    ['Bien', data.propertyType],
    ['Lieu', [data.postalCode, data.commune].filter(Boolean).join(' ')],
    ['Échéance', data.timeline],
    ['Budget', data.budget],
    ['Fichiers', files.length ? `${files.length} joint${files.length > 1 ? 's' : ''}` : ''],
  ];
  const promises = [
    [QuoteDocIcon, `${BRAND.promises.quote}.`],
    PENDING.responseTime && [KeyIcon, `${BRAND.promises.responseTime}.`],
    [PersonIcon, 'Une demande de projet, pas un devis automatique : nous revenons vers vous pour en parler.'],
    [HouseIcon, 'Si le projet le demande, une visite sur place avant le devis.'],
    [KeyIcon, 'Vos données servent uniquement à vous répondre.'],
  ].filter(Boolean);
  return (
    <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
      {/* À côté : la demande qui se construit (grand écran), et pourquoi c'est sans risque. */}
      <Panel pad="p-6 sm:p-7" className="hidden lg:block">
        <p className="t-label text-gold-light">Votre demande</p>
        <dl className="mt-4 divide-y divide-ink/10">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="t-small text-ink/60">{k}</dt>
              <dd className={cn('t-small text-right', v ? 'text-ink' : 'text-ink/55')}>{v || '-'}</dd>
            </div>
          ))}
        </dl>
        {verified && (
          <p className="t-small mt-4 flex items-center gap-2 text-green">
            <CheckIcon size={16} aria-hidden="true" /> Adresse e-mail vérifiée.
          </p>
        )}
      </Panel>

      <Panel pad="p-6 sm:p-7">
        <ul className="space-y-3.5">
          {promises.map(([Icon, t]) => (
            <li key={t} className="t-small flex items-start gap-3 text-ink/75">
              <Icon size={18} aria-hidden="true" className="mt-px flex-none text-gold-light" />
              {t}
            </li>
          ))}
        </ul>
        <p className="t-label mt-8 text-ink/60">Vous préférez en parler ?</p>
        <ContactRows
          source="quote_aside"
          compact
          items={contactItems('quote_aside').filter((i) => i.id !== 'quote' && i.id !== 'mail')}
          className="mt-3"
        />
      </Panel>
    </aside>
  );
}

/* ---------- Confirmation ---------- */

function Done({ data, email }) {
  const pref = CONTACT_PREFS.find((c) => c.value === data.contactPref)?.label;
  return (
    <>
      <PageHeader
        title="Votre demande est envoyée."
        intro={`Merci ${data.firstName}. Un accusé de réception avec le récapitulatif vient de partir vers ${email}.`}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Demande envoyée' }]}
      />
      <Section className="pt-block">
        <Container className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <Panel as="ol" pad="p-6 sm:p-10" className="space-y-3 lg:col-span-8">
            {[
              ['Nous lisons votre demande', 'Photos et plans compris, pour arriver préparés.'],
              [
                'Nous vous recontactons',
                `${pref}, comme vous l’avez choisi, pour parler du projet et, s’il le demande, convenir d’une visite.`,
              ],
              [
                'Vous recevez un devis détaillé',
                'Poste par poste, gratuit et sans engagement. La décision reste la vôtre.',
              ],
            ].map(([t, d], i) => (
              <li key={t} className="flex items-start gap-4 rounded-lg border border-ink/[0.09] bg-shell px-5 py-5">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full border-2 border-gold bg-gold/10 text-[13px] font-medium tabular-nums text-ink">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-[1.3rem] leading-tight text-ink">{t}</span>
                  <span className="t-small mt-1.5 block text-ink/75">{d}</span>
                </span>
              </li>
            ))}
          </Panel>
          <Panel pad="p-6 sm:p-7" className="space-y-5 lg:col-span-4">
            <p className="t-small text-ink/70">
              Pas d’e-mail reçu ? Regardez dans les courriers indésirables, ou écrivez-nous à{' '}
              <a href={`mailto:${BRAND.email}`} className="link-line text-ink">
                {EMAIL_DISPLAY}
              </a>
              .
            </p>
            <Button to="/realisations" variant="soft" size="lg">
              Voir nos réalisations
            </Button>
          </Panel>
        </Container>
      </Section>
    </>
  );
}

/* ---------- Champs ---------- */

function FieldError({ id, children }) {
  return (
    <p id={id} className="t-small mt-2 text-error">
      {children}
    </p>
  );
}

/** Champ texte : libellé, aide et erreur reliés par aria-describedby. */
function Field({ id, label, hint, error, optional, children }) {
  const describedBy = [hint && `f-${id}-hint`, error && `f-${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={`f-${id}`} className="t-label block text-ink/70">
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-ink/55">facultatif</span>}
      </label>
      {hint && (
        <p id={`f-${id}-hint`} className="t-caption mt-1 text-ink/60">
          {hint}
        </p>
      )}
      <div className="mt-2.5">
        {children({
          id: `f-${id}`,
          name: id,
          className: 'field',
          'aria-invalid': Boolean(error),
          'aria-describedby': describedBy,
        })}
      </div>
      {error && <FieldError id={`f-${id}-error`}>{error}</FieldError>}
    </div>
  );
}

const choice = (on) =>
  on
    ? 'border-gold/70 bg-gold/[0.1] text-ink'
    : 'border-ink/[0.12] bg-shell text-ink/80 hover:border-ink/25 hover:text-ink';

/** Choix en tuiles (type de travaux). */
function Tiles({ id, legend, options, value, onChange, error, icons }) {
  return (
    <fieldset aria-describedby={error ? `f-${id}-error` : undefined}>
      <legend className="t-label text-ink/70">{legend}</legend>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {options.map((o, i) => (
          <label
            key={o}
            className={cn(
              'flex cursor-pointer flex-col items-start gap-3 rounded-[16px] border p-4 text-[15px] leading-snug transition-[border-color,background-color,color] duration-300 ease-soft has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/50',
              choice(value === o)
            )}
          >
            {icons?.[o] && <Chip icon={icons[o]} accent compact />}
            <input
              id={i === 0 ? `f-${id}` : undefined}
              type="radio"
              name={id}
              checked={value === o}
              onChange={() => onChange(o)}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
      {error && <FieldError id={`f-${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}

/** Choix en pilules (bien, échéance, budget, recontact). Facultatif : un second clic désélectionne. */
function Pills({ id, legend, options, value, onChange, error, hint, optional }) {
  return (
    <fieldset
      aria-describedby={[hint && `f-${id}-hint`, error && `f-${id}-error`].filter(Boolean).join(' ') || undefined}
    >
      <legend className="t-label text-ink/70">
        {legend}
        {optional && <span className="ml-2 normal-case tracking-normal text-ink/55">facultatif</span>}
      </legend>
      {hint && (
        <p id={`f-${id}-hint`} className="t-caption mt-1 text-ink/60">
          {hint}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o, i) => {
          const on = value === o;
          return (
            <label
              key={o}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-2.5 text-[14.5px] transition-[border-color,background-color,color] duration-300 ease-soft has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/50',
                choice(on)
              )}
            >
              <input
                id={i === 0 ? `f-${id}` : undefined}
                type="radio"
                name={id}
                checked={on}
                onChange={() => onChange(o)}
                onClick={() => optional && on && onChange('')}
                className="sr-only"
              />
              {o}
            </label>
          );
        })}
      </div>
      {error && <FieldError id={`f-${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}

/* ---------- Pièces jointes ----------
   Photos réduites dans le navigateur (JPEG, 1600 px) avant l'envoi ; PDF et
   vidéo tels quels. Limites alignées sur le serveur (api/_lib/security.js). */

const MB = 1024 * 1024;
const LIMIT = { files: 5, video: 1, perFile: 1 * MB, perVideo: 1.5 * MB, total: 3 * MB };
const fmt = (b) => (b < MB ? `${Math.max(1, Math.round(b / 1024))} Ko` : `${(b / MB).toFixed(1).replace('.', ',')} Mo`);
const bytesOf = (b64) => Math.floor((b64.length * 3) / 4);

function readDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error(`Impossible de lire « ${file.name} ».`));
    r.readAsDataURL(file);
  });
}

function shrink(dataUrl, max = 1600, quality = 0.82) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

function FileUpload({ files, onChange }) {
  const input = useRef(null);
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);

  const add = async (list) => {
    setError('');
    setReading(true);
    const next = [...files];
    try {
      for (const file of Array.from(list)) {
        const isImage = /^image\/(jpeg|png|webp)$/.test(file.type);
        const isVideo = /^video\/(mp4|webm)$/.test(file.type);
        const isPdf = file.type === 'application/pdf';
        if (!isImage && !isVideo && !isPdf)
          throw new Error(`« ${file.name} » : format non accepté (JPG, PNG, WebP, PDF, vidéo MP4 ou WebM).`);
        let dataUrl = await readDataUrl(file);
        let name = file.name;
        let type = file.type;
        if (isImage) {
          const small = await shrink(dataUrl);
          if (!small) throw new Error(`« ${file.name} » ne peut pas être lue comme une image.`);
          dataUrl = small;
          type = 'image/jpeg';
          name = `${file.name.replace(/\.[^.]+$/, '')}.jpg`;
        }
        const data = dataUrl.slice(dataUrl.indexOf(',') + 1);
        const size = bytesOf(data);
        const videos = next.filter((f) => f.kind === 'video').length;
        if (isVideo && videos >= LIMIT.video) throw new Error('Une seule vidéo par demande.');
        if (isVideo && size > LIMIT.perVideo) throw new Error(`La vidéo dépasse ${fmt(LIMIT.perVideo)}.`);
        if (!isVideo && next.length - videos >= LIMIT.files) throw new Error(`Jusqu’à ${LIMIT.files} photos ou plans.`);
        if (!isVideo && size > LIMIT.perFile) throw new Error(`« ${file.name} » dépasse ${fmt(LIMIT.perFile)}.`);
        if (next.reduce((sum, f) => sum + f.size, 0) + size > LIMIT.total)
          throw new Error(`L’ensemble des fichiers dépasse ${fmt(LIMIT.total)}.`);
        next.push({
          name,
          type,
          data,
          size,
          kind: isVideo ? 'video' : isImage ? 'image' : 'pdf',
          preview: isImage ? dataUrl : null,
        });
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setReading(false);
      onChange(next);
    }
  };

  return (
    <div>
      <p className="t-label text-ink/70">
        Photos, plans ou vidéo <span className="ml-2 normal-case tracking-normal text-ink/55">facultatif</span>
      </p>
      <p id="f-files-hint" className="t-caption mt-1 text-ink/60">
        Jusqu’à {LIMIT.files} photos ou PDF et une courte vidéo, {fmt(LIMIT.total)} au total. Les photos sont allégées
        avant l’envoi.
      </p>
      <button
        type="button"
        onClick={() => input.current?.click()}
        aria-describedby="f-files-hint"
        className="mt-3 flex w-full items-center justify-center gap-3 rounded-[16px] border border-dashed border-ink/25 bg-shell px-5 py-6 text-ink/75 transition-colors hover:border-gold hover:text-ink"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 16V4M7 9l5-5 5 5M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="t-small">{reading ? 'Préparation des fichiers…' : 'Ajouter des fichiers'}</span>
      </button>
      <input
        ref={input}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,application/pdf,video/mp4,video/webm"
        onChange={(e) => {
          if (e.target.files?.length) add(e.target.files);
          e.target.value = '';
        }}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
      {files.length > 0 && (
        <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 py-2.5">
              {f.preview ? (
                <img src={f.preview} alt="" className="h-10 w-10 flex-none rounded-[var(--r-photo)] object-cover" />
              ) : (
                <span className="t-label grid h-10 w-10 flex-none place-items-center rounded-[var(--r-photo)] bg-ink/[0.07] text-gold-light">
                  {f.kind === 'pdf' ? 'PDF' : 'Vid'}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="t-small block truncate text-ink">{f.name}</span>
                <span className="t-caption text-ink/55">{fmt(f.size)}</span>
              </span>
              <button
                type="button"
                onClick={() => onChange(files.filter((_, j) => j !== i))}
                aria-label={`Retirer ${f.name}`}
                className="grid h-10 w-10 place-items-center rounded-full text-ink/60 transition-colors hover:bg-error/10 hover:text-error"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M1 1l12 12M13 1 1 13" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p role="alert" className="t-small mt-2 text-error">
          {error}
        </p>
      )}
    </div>
  );
}
