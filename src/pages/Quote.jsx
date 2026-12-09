import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import ToggleButton from '@mui/material/ToggleButton';
import FileUpload from '@/components/quote/FileUpload';
import { Button, Container } from '@/components/ui';
import { CheckIcon, PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { ApartmentIcon, DotsIcon, HouseIcon, PlusIcon, ShopIcon } from '@/components/ui/Icons';
import { BRAND, whatsappUrl } from '@/data/site';
import {
  BUDGET_OPTIONS,
  CONTACT_PREFS,
  PROJECT_TYPES,
  PROPERTY_TYPES,
  SURFACE_OPTIONS,
  TIMELINE_OPTIONS,
  projectTypeByLabel,
  projectTypeBySlug,
  provinceFromPostal,
  quoteSummary,
} from '@/data/quote';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * Le devis : une question par écran, des réponses en un toucher.
 *
 * Les cinq premières questions se répondent d'un geste et passent seules à
 * la suivante ; le lieu et les coordonnées sont les deux seuls écrans à
 * remplir. Le récapitulatif se construit en direct à droite (en haut sur
 * mobile) et chaque réponse s'y modifie. `?projet=<slug>` pré-remplit la
 * première question (accueil, pages métier, fin de page).
 */
const STEPS = [
  { key: 'projectType', title: 'Quels travaux ?', short: 'Travaux' },
  { key: 'propertyType', title: 'Quel type de bien ?', short: 'Bien' },
  { key: 'surface', title: 'Quelle surface, environ ?', short: 'Surface' },
  { key: 'timeline', title: 'Pour quand ?', short: 'Échéance' },
  { key: 'budget', title: 'Quel budget envisagez-vous ?', short: 'Budget' },
  { key: 'place', title: 'Où se trouve le chantier ?', short: 'Lieu' },
  { key: 'contact', title: 'Où vous répondre ?', short: 'Contact' },
];
const LAST = STEPS.length;

const PROPERTY_ICONS = { Maison: HouseIcon, Appartement: ApartmentIcon, Commerce: ShopIcon, Autre: DotsIcon };
const OPTIONS = { surface: SURFACE_OPTIONS, timeline: TIMELINE_OPTIONS, budget: BUDGET_OPTIONS };

/* Destination du repli « envoyer par e-mail » - provisoire, pour les tests.
   Passer à BRAND.email en production. */
const QUOTE_FALLBACK_EMAIL = 'amineazouzi2009@gmail.com';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9][0-9\s./-]{7,}$/;
const ADVANCE_MS = 240;

const EMPTY = {
  projectType: '',
  propertyType: '',
  surface: '',
  timeline: '',
  budget: '',
  postalCode: '',
  commune: '',
  description: '',
  files: [],
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  contactPref: '',
  consent: false,
  company: '',
};

/* ---------- Brouillon ----------
   Recharger la page ou revenir plus tard ne fait rien perdre : le brouillon
   se garde dans le navigateur. Si le stockage est saturé (photos), on ne
   garde que le texte. */
const DRAFT_KEY = 'chaudrel:devis:draft';

function loadDraft() {
  if (typeof localStorage === 'undefined') return null;
  try {
    const v = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    return v && typeof v === 'object' && v.data ? v : null;
  } catch {
    return null;
  }
}

export default function Quote() {
  const [params] = useSearchParams();
  const [draft] = useState(loadDraft);
  const [data, setData] = useState(() => ({ ...EMPTY, ...(draft?.data || {}) }));
  const [step, setStep] = useState(() => Math.min(Math.max(Number(draft?.step) || 1, 1), LAST));
  const [dir, setDir] = useState('next');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [unconfigured, setUnconfigured] = useState(false);
  const started = useRef(Boolean(draft));
  const headingRef = useRef(null);
  const timer = useRef(null);

  const province = provinceFromPostal(data.postalCode);
  const projectType = projectTypeByLabel(data.projectType);

  // ?projet=… : la première question est déjà répondue.
  useEffect(() => {
    const t = projectTypeBySlug(params.get('projet'));
    if (!t) return;
    setData((d) => ({ ...d, projectType: t.label }));
    setStep((s) => (s === 1 ? 2 : s));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sauvegarde différée du brouillon.
  useEffect(() => {
    if (status === 'success') return undefined;
    const id = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, data }));
      } catch {
        try {
          localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, data: { ...data, files: [] } }));
        } catch {
          /* le brouillon reste en mémoire */
        }
      }
    }, 400);
    return () => clearTimeout(id);
  }, [step, data, status]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const go = (target, direction) => {
    clearTimeout(timer.current);
    setDir(direction ?? (target < step ? 'back' : 'next'));
    setErrors({});
    setStep(target);
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      const top = headingRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 80 || top > window.innerHeight * 0.6) window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const set = (key, value) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    if (!started.current) {
      started.current = true;
      track(EVENTS.QUOTE_START);
    }
  };

  /** Réponse d'un geste : on enregistre, puis on passe à la question suivante. */
  const pick = (key, value) => {
    set(key, value);
    track(EVENTS.QUOTE_STEP, { step, value });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => go(step + 1, 'next'), ADVANCE_MS);
  };

  const validate = (s) => {
    const e = {};
    if (s === 6 && !province) e.postalCode = 'Code postal belge à 4 chiffres. Exemple : 1030.';
    if (s === 7) {
      if (data.firstName.trim().length < 2) e.firstName = 'Indiquez votre prénom.';
      if (data.lastName.trim().length < 2) e.lastName = 'Indiquez votre nom.';
      if (!PHONE_RE.test(data.phone.trim())) e.phone = 'Numéro incomplet. Exemple : 0477 12 34 56.';
      if (!EMAIL_RE.test(data.email.trim())) e.email = 'Adresse e-mail incomplète. Exemple : prenom@exemple.be';
      if (!data.consent) e.consent = 'Votre accord est nécessaire pour vous recontacter.';
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`q-${first}`)?.focus();
    return !first;
  };

  const next = () => {
    if (!validate(step)) return;
    track(EVENTS.QUOTE_STEP, { step });
    go(step + 1, 'next');
  };

  const submit = async (e) => {
    e.preventDefault();
    if (step < LAST) return next();
    if (!validate(LAST)) return undefined;

    setStatus('loading');
    setServerError('');
    setUnconfigured(false);
    track(EVENTS.QUOTE_SUBMIT, { projectType: data.projectType, files: data.files.length });

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          province: province || '',
          files: data.files.map((f) => ({ name: f.name, type: f.type, data: f.data })),
          sentAt: new Date().toISOString(),
        }),
      });
      // Sans JSON, la réponse ne vient pas de l'endpoint (serveur de dev
      // local, par exemple) : un échec avoué vaut mieux qu'un faux succès.
      if (!(res.headers.get('content-type') || '').includes('application/json')) {
        throw new Error(
          "Le serveur de devis n'est pas joignable ici. Envoyez la demande par WhatsApp ou par e-mail ci-dessous.",
        );
      }
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (body.code === 'email_unconfigured') setUnconfigured(true);
        throw new Error(body.error || 'L’envoi a échoué.');
      }
      setStatus('success');
      localStorage.removeItem(DRAFT_KEY);
      track(EVENTS.QUOTE_SUCCESS, { projectType: data.projectType });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setStatus('error');
      setServerError(err.message);
      track(EVENTS.QUOTE_ERROR, { message: err.message });
      requestAnimationFrame(() =>
        document.getElementById('quote-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
      );
    }
    return undefined;
  };

  const summary = useMemo(() => quoteSummary({ ...data, province }), [data, province]);
  const fullSummary = `${summary}\n\n${data.firstName} ${data.lastName} · ${data.phone} · ${data.email}`;
  const mailtoHref = `mailto:${QUOTE_FALLBACK_EMAIL}?subject=${encodeURIComponent(
    `Demande de devis - ${data.projectType || 'rénovation'}`,
  )}&body=${encodeURIComponent(fullSummary)}`;

  if (status === 'success') {
    return <Success data={data} summary={summary} projectType={projectType} />;
  }

  const current = STEPS[step - 1];
  const answers = STEPS.slice(0, 5).map((s, i) => ({ ...s, n: i + 1, value: data[s.key] }));
  answers.push({ key: 'place', n: 6, short: 'Lieu', value: province ? `${data.postalCode} · ${province}` : '' });

  return (
    <div className="min-h-[100svh] bg-paper pb-20 pt-24 sm:pt-28 lg:pb-28">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          {/* En-tête : titre, retour, progression. */}
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-[15px] font-semibold">
              Devis gratuit{' '}
              <span className="font-normal text-ink/60">· {BRAND.promises.responseTime.toLowerCase()}</span>
            </h1>
            <span className="text-[14px] tabular-nums text-ink/60" aria-live="polite">
              Étape {step} sur {LAST}
            </span>
          </div>
          <div
            className="mt-3 flex gap-1.5"
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={LAST}
            aria-label="Progression du devis"
          >
            {STEPS.map((s, i) => (
              <span key={s.key} className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                <span
                  className="block h-full origin-left rounded-full bg-bronze transition-transform duration-300 ease-soft"
                  style={{ transform: `scaleX(${i < step ? 1 : 0})` }}
                />
              </span>
            ))}
          </div>

          {/* Récap mobile : les réponses données, touchables pour modifier. */}
          {step > 1 && (
            <ul
              className="rail -mx-5 mt-4 flex gap-2 scroll-px-5 px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:hidden"
              aria-label="Vos réponses"
            >
              {answers
                .filter((a) => a.value && a.n < step)
                .map((a) => (
                  <li key={a.key} className="flex-none">
                    <button
                      type="button"
                      onClick={() => go(a.n)}
                      className="flex h-11 items-center gap-2 whitespace-nowrap rounded-md border border-ink/15 bg-card px-3 text-[14px] active:scale-[0.97]"
                    >
                      <span className="text-ink/55">{a.short}</span>
                      <span className="font-semibold">{a.value}</span>
                    </button>
                  </li>
                ))}
            </ul>
          )}

          <form onSubmit={submit} noValidate className="mt-8 lg:mt-12">
            <div className="absolute left-[-9999px]" aria-hidden="true">
              <label htmlFor="company">Ne pas remplir</label>
              <input
                id="company"
                tabIndex={-1}
                autoComplete="off"
                value={data.company}
                onChange={(e) => set('company', e.target.value)}
              />
            </div>

            <div key={step} className="step-in" data-dir={dir}>
              <div className="flex items-start justify-between gap-4">
                <h2 ref={headingRef} tabIndex={-1} className="t-h2 outline-none">
                  {current.title}
                </h2>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => go(step - 1, 'back')}
                    className="group mt-1 inline-flex h-11 flex-none items-center gap-2 rounded-md px-3 text-[15px] font-semibold text-ink/70 transition-colors hover:bg-ink/[0.05] hover:text-ink"
                  >
                    Retour
                  </button>
                )}
              </div>

              <div className="mt-8">
                {step === 1 && (
                  <ul
                    className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
                    role="group"
                    aria-label={current.title}
                  >
                    {PROJECT_TYPES.map((t) => (
                      <li key={t.slug}>
                        <PhotoTile
                          type={t}
                          selected={data.projectType === t.label}
                          onSelect={() => pick('projectType', t.label)}
                        />
                      </li>
                    ))}
                  </ul>
                )}

                {step === 2 && (
                  <ul
                    className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
                    role="group"
                    aria-label={current.title}
                  >
                    {PROPERTY_TYPES.map((p) => {
                      const Icon = PROPERTY_ICONS[p];
                      const on = data.propertyType === p;
                      return (
                        <li key={p}>
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => pick('propertyType', p)}
                            className={cn(
                              'flex aspect-[5/4] w-full flex-col items-start justify-between rounded-lg border p-4 text-left transition-[border-color,background-color,transform,box-shadow] duration-200 ease-soft active:scale-[0.97] sm:p-5',
                              on
                                ? 'border-ink bg-ink text-paper shadow-lift'
                                : 'border-ink/15 bg-card hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-soft',
                            )}
                          >
                            <Icon size={34} className={on ? 'text-bronze-light' : 'text-bronze-deep'} />
                            <span className="font-display text-[1.125rem] leading-[1.1] sm:text-[1.25rem]">{p}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {step >= 3 && step <= 5 && (
                  <ul className="grid max-w-[40rem] gap-2.5" role="group" aria-label={current.title}>
                    {OPTIONS[current.key].map((o) => (
                      <li key={o}>
                        <OptionRow label={o} selected={data[current.key] === o} onSelect={() => pick(current.key, o)} />
                      </li>
                    ))}
                  </ul>
                )}

                {step === 6 && (
                  <div className="grid max-w-[40rem] gap-6">
                    <div>
                      <Field
                        id="q-postalCode"
                        label="Code postal"
                        value={data.postalCode}
                        onChange={(v) => set('postalCode', v.replace(/\D/g, '').slice(0, 4))}
                        error={errors.postalCode}
                        inputMode="numeric"
                        autoComplete="postal-code"
                        placeholder="1030"
                        sx={{
                          maxWidth: '12rem',
                          '& input': {
                            fontSize: '1.25rem',
                            fontVariantNumeric: 'tabular-nums',
                            letterSpacing: '0.08em',
                          },
                        }}
                      />
                      {province && (
                        <p className="mt-3 flex items-center gap-2 text-[15px] text-green" aria-live="polite">
                          <CheckIcon width={16} height={16} aria-hidden="true" />
                          <span>
                            <strong className="font-semibold">{province}</strong> : dans notre zone.
                          </span>
                        </p>
                      )}
                    </div>
                    <Field
                      id="q-commune"
                      label="Commune"
                      optional
                      value={data.commune}
                      onChange={(v) => set('commune', v)}
                      autoComplete="address-level2"
                      placeholder="Schaerbeek"
                    />
                    <Field
                      id="q-description"
                      label="Le projet en quelques mots"
                      optional
                      multiline
                      minRows={4}
                      value={data.description}
                      onChange={(v) => set('description', v)}
                      placeholder="Ex. : maison 3 façades, châssis à remplacer et façade à enduire."
                    />
                    <FileUpload files={data.files} onChange={(f) => set('files', f)} />
                  </div>
                )}

                {step === 7 && (
                  <div className="grid max-w-[40rem] gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        id="q-firstName"
                        label="Prénom"
                        value={data.firstName}
                        onChange={(v) => set('firstName', v)}
                        error={errors.firstName}
                        autoComplete="given-name"
                      />
                      <Field
                        id="q-lastName"
                        label="Nom"
                        value={data.lastName}
                        onChange={(v) => set('lastName', v)}
                        error={errors.lastName}
                        autoComplete="family-name"
                      />
                    </div>
                    <Field
                      id="q-phone"
                      label="Téléphone"
                      type="tel"
                      value={data.phone}
                      onChange={(v) => set('phone', v)}
                      error={errors.phone}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                    <Field
                      id="q-email"
                      label="E-mail"
                      type="email"
                      value={data.email}
                      onChange={(v) => set('email', v)}
                      error={errors.email}
                      autoComplete="email"
                      inputMode="email"
                    />
                    <fieldset>
                      <legend className="text-[15px] font-semibold">
                        Vous préférez <span className="font-normal text-ink/60">(facultatif)</span>
                      </legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {CONTACT_PREFS.map((c) => (
                          <ToggleButton
                            key={c}
                            value={c}
                            selected={data.contactPref === c}
                            onChange={() => set('contactPref', data.contactPref === c ? '' : c)}
                          >
                            {c}
                          </ToggleButton>
                        ))}
                      </div>
                    </fieldset>
                    <div>
                      <FormControlLabel
                        control={
                          <Checkbox
                            id="q-consent"
                            checked={data.consent}
                            onChange={(e) => set('consent', e.target.checked)}
                            slotProps={{
                              input: {
                                'aria-invalid': Boolean(errors.consent),
                                'aria-describedby': errors.consent ? 'q-consent-error' : undefined,
                              },
                            }}
                          />
                        }
                        label="J’accepte que Chaudrel utilise ces informations pour me recontacter au sujet de ce projet."
                      />
                      {errors.consent && <FieldError id="q-consent-error">{errors.consent}</FieldError>}
                    </div>
                  </div>
                )}
              </div>

              {/* Les écrans à remplir ont leur bouton ; les autres avancent seuls,
                  mais gardent « Continuer » quand on y revient avec une réponse. */}
              {(step >= 6 || (data[current.key] && step < 6)) && (
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button type="submit" size="lg" disabled={status === 'loading'}>
                    {step === LAST ? (status === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande') : 'Continuer'}
                  </Button>
                  {step === LAST && <span className="text-[14px] text-ink/60">Gratuit et sans engagement.</span>}
                </div>
              )}
            </div>

            {status === 'error' && (
              <div
                id="quote-error"
                role="alert"
                className="mt-8 max-w-[40rem] rounded-lg border border-error/30 bg-error/[0.05] p-5 sm:p-6"
              >
                <p className="text-[15px] font-semibold text-error">{serverError}</p>
                <p className="mt-2 text-[15px] text-ink/75">
                  {unconfigured
                    ? 'Votre demande est prête : envoyez-la en un geste.'
                    : 'Rien n’est perdu : vos réponses sont gardées.'}
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <Button
                    href={whatsappUrl(`Bonjour Chaudrel, voici ma demande de devis :\n\n${fullSummary}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={WhatsappIcon}
                    onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'quote_error' })}
                  >
                    Envoyer par WhatsApp
                  </Button>
                  <Button
                    href={`tel:${BRAND.phones[0].tel}`}
                    variant="ghost"
                    icon={PhoneIcon}
                    onClick={() => track(EVENTS.PHONE_CLICK, { source: 'quote_error' })}
                  >
                    Appeler {BRAND.phones[0].name}
                  </Button>
                  <Button
                    href={mailtoHref}
                    variant="ghost"
                    onClick={() => track(EVENTS.EMAIL_CLICK, { source: 'quote_error' })}
                  >
                    Par e-mail
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Récap grand écran : la photo du projet choisi, les réponses, modifiables. */}
        <aside className="hidden lg:col-span-4 lg:block" aria-label="Votre demande">
          <div className="sticky top-28 overflow-hidden rounded-xl bg-stone">
            <div className="relative aspect-[16/10] bg-ink/10">
              {projectType?.image ? (
                <img
                  key={projectType.image}
                  {...imageAttrs(projectType.image, '30vw')}
                  alt=""
                  width="800"
                  height="500"
                  className="step-in h-full w-full object-cover"
                />
              ) : (
                <span className="grid h-full place-items-center text-ink/40">
                  <PlusIcon size={28} />
                </span>
              )}
            </div>
            <div className="p-6">
              <p className="font-display text-[1.25rem] leading-[1.1]">{data.projectType || 'Votre projet'}</p>
              <dl className="mt-5 border-t border-ink/15">
                {answers.slice(1).map((a) => (
                  <div
                    key={a.key}
                    className="flex items-center justify-between gap-3 border-b border-ink/15 py-2.5 text-[14px]"
                  >
                    <dt className="text-ink/60">{a.short}</dt>
                    <dd className="flex items-center gap-2 text-right font-semibold">
                      {a.value || <span className="font-normal text-ink/40">-</span>}
                      {a.value && a.n !== step && (
                        <button
                          type="button"
                          onClick={() => go(a.n)}
                          className="rounded-sm px-1.5 py-1 text-[13px] font-semibold text-bronze-deep underline-offset-2 hover:underline"
                          aria-label={`Modifier : ${a.short}`}
                        >
                          Modifier
                        </button>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[14px] text-ink/70">
                Une question ?{' '}
                <a
                  href={`tel:${BRAND.phones[0].tel}`}
                  className="link-line font-semibold text-ink"
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'quote_aside' })}
                >
                  {BRAND.phones[0].name}, {BRAND.phones[0].number}
                </a>
              </p>
            </div>
          </div>
        </aside>
      </Container>
    </div>
  );
}

/* ---------- Réponses ---------- */

function PhotoTile({ type, selected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        'group relative block aspect-[4/5] w-full overflow-hidden rounded-lg bg-stone text-left transition-[transform,box-shadow] duration-200 ease-soft active:scale-[0.97] sm:aspect-[3/4]',
        selected
          ? 'shadow-lift ring-[3px] ring-bronze ring-offset-2 ring-offset-paper'
          : 'hover:-translate-y-0.5 hover:shadow-soft',
      )}
    >
      {type.image ? (
        <>
          <img
            {...imageAttrs(type.image, '(min-width: 768px) 16vw, 45vw')}
            alt=""
            width="600"
            height="800"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/85 to-transparent"
          />
        </>
      ) : (
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-ink/40">
          <PlusIcon size={36} />
        </span>
      )}
      <span
        className={cn(
          'absolute inset-x-2.5 bottom-2.5 font-display text-[1rem] leading-[1.15] sm:inset-x-3 sm:bottom-3 sm:text-[1.1875rem]',
          'text-ink',
        )}
      >
        {type.label}
      </span>
      {selected && (
        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-bronze text-night">
          <CheckIcon width={16} height={16} aria-hidden="true" />
        </span>
      )}
    </button>
  );
}

function OptionRow({ label, selected, onSelect }) {
  return (
    <ToggleButton
      value={label}
      selected={selected}
      onChange={onSelect}
      fullWidth
      sx={{
        minHeight: '3.75rem',
        px: 2.5,
        justifyContent: 'space-between',
        gap: 2,
        fontSize: '1.0625rem',
        textAlign: 'left',
      }}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          'grid h-6 w-6 flex-none place-items-center rounded-full border transition-colors duration-200',
          selected ? 'border-bronze bg-bronze text-night' : 'border-ink/25',
        )}
      >
        {selected && <CheckIcon width={13} height={13} />}
      </span>
    </ToggleButton>
  );
}

function FieldError({ id, children }) {
  return (
    <FormHelperText id={id} error>
      {children}
    </FormHelperText>
  );
}

/** Champ Material UI : libellé au-dessus, contour fin, message d'erreur dessous. */
function Field({ id, label, value, onChange, error, optional, type = 'text', inputMode, sx, ...rest }) {
  return (
    <FormControl fullWidth error={Boolean(error)}>
      <FormLabel htmlFor={id}>
        {label} {optional && <span className="font-normal text-ink/60">(facultatif)</span>}
      </FormLabel>
      <OutlinedInput
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        inputProps={inputMode ? { inputMode } : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        sx={sx}
        {...rest}
      />
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </FormControl>
  );
}

/* ---------- Envoyé ---------- */

function Success({ data, summary, projectType }) {
  return (
    <div className="bg-paper pb-20 pt-28 sm:pt-32 lg:pb-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-green text-paper">
            <CheckIcon width={26} height={26} aria-hidden="true" />
          </span>
          <h1 className="t-h1 mt-8">C’est envoyé{data.firstName ? `, ${data.firstName}` : ''}.</h1>
          <p className="t-lead mt-6 max-w-[34rem] text-ink/75">
            Votre demande est partie. Vous recevez un e-mail de confirmation, et nous vous recontactons sous 48 h
            {data.contactPref ? ` (${data.contactPref.toLowerCase()})` : ''}.
          </p>

          <ol className="mt-10 border-t border-ink/15">
            {[
              ['01', 'Nous lisons votre demande et vos photos.'],
              ['02', 'Nous convenons d’une visite sur place, gratuite.'],
              ['03', 'Vous recevez un devis détaillé, poste par poste.'],
            ].map(([n, text]) => (
              <li key={n} className="flex items-baseline gap-5 border-b border-ink/15 py-4">
                <span className="t-num text-[14px] text-ink/50">{n}</span>
                <span className="text-[16px]">{text}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              href={whatsappUrl(`Bonjour Chaudrel, je viens d’envoyer une demande de devis :\n\n${summary}`)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              icon={WhatsappIcon}
              onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'quote_success' })}
            >
              Ajouter des photos sur WhatsApp
            </Button>
            <Button to="/realisations" variant="ghost" size="lg">
              Voir les réalisations
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl bg-stone">
            {projectType?.image && (
              <img
                {...imageAttrs(projectType.image, '40vw')}
                alt=""
                width="800"
                height="500"
                className="aspect-[16/10] w-full object-cover"
              />
            )}
            <pre className="whitespace-pre-wrap p-6 font-sans text-[15px] leading-relaxed text-ink/80">{summary}</pre>
          </div>
        </div>
      </Container>
    </div>
  );
}
