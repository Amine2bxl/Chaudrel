import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import { Button, Container } from '@/components/ui';
import { CheckIcon, PlusIcon } from '@/components/ui/Icons';
import { BRAND, whatsappUrl } from '@/data/site';
import { PROVINCES } from '@/data/belgium';
import { SERVICES, getService } from '@/data/services';
import { EVENTS, track } from '@/lib/analytics';
import { useContactDialog } from '@/lib/contactDialog';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/* Les types de projet sont les métiers de services.js, chacun avec sa photo :
   on choisit ce qu'on voit. « Autre » reste ouvert. */
const OTHER = 'Autre';
const PROJECT_TYPES = [...SERVICES.map((s) => ({ value: s.title, image: s.image })), { value: OTHER }];
const imageOf = (type) => PROJECT_TYPES.find((t) => t.value === type)?.image;

/* Le type de bien conditionne l'organisation du chantier. */
const PROPERTY_TYPES = ['Maison', 'Appartement', 'Commerce', 'Autre'];

/* Les questions de qualification (docs/RESEAUX-SOCIAUX.md). Chacune offre une
   issue « je ne sais pas » : personne n'est bloqué. */
const SURFACE_OPTIONS = ['Moins de 50 m²', '50 à 100 m²', '100 à 150 m²', 'Plus de 150 m²', 'Je ne sais pas encore'];
const OCCUPIED_OPTIONS = ['Oui, entièrement', 'Partiellement', 'Non, le logement sera vide'];
const TIMELINE_OPTIONS = ['Dès que possible', 'Dans le mois', 'Dans 1 à 3 mois', 'Plus tard dans l’année', 'Pas encore de date'];
const BUDGET_OPTIONS = [
  'Moins de 10 000 €',
  '10 000 à 30 000 €',
  '30 000 à 80 000 €',
  'Plus de 80 000 €',
  'Je préfère en discuter',
];
const OWNER_STATUS_OPTIONS = ['Je suis propriétaire', 'Je suis locataire'];

/* Mêmes noms que la carte de couverture (src/data/belgium.js). */
const PROVINCE_NAMES = PROVINCES.map((p) => p.name);

const STEPS = ['Projet', 'Lieu et calendrier', 'Budget', 'Coordonnées'];
/* D-054 : la question de l'étape, en haut à droite face au titre de la page
   (elle remplace le grand titre d'étape qui empilait trois lignes à gauche). */
const STEP_TITLES = ['Votre projet', 'Où et quand\u00a0?', 'Votre budget', 'Vos coordonnées'];

/* « Et ensuite ? » : uniquement les engagements confirmés. */
const NEXT = [
  { title: BRAND.promises.responseTime, text: 'À votre demande, par téléphone ou par e-mail.' },
  { title: 'Visite gratuite', text: 'Sur place, sans engagement.' },
  { title: 'Devis détaillé', text: 'Poste par poste, fourniture et pose séparées.' },
];

/* Destination du repli « envoyer par e-mail » - provisoire, pour les tests.
   TODO_VALIDATION : passer à BRAND.email en production. */
const QUOTE_FALLBACK_EMAIL = 'amineazouzi2009@gmail.com';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9][0-9\s./-]{7,}$/;
const POSTAL_RE = /^\d{4}$/;

/* Limites des pièces jointes - à garder dans l'enveloppe de l'endpoint Vercel
   (4,5 Mo max sur le corps) : 5 photos/plans, une vidéo courte, 3 Mo au total. */
const ATTACH = {
  maxFiles: 5,
  maxVideo: 1,
  perFile: 1 * 1024 * 1024,
  perVideo: 1.5 * 1024 * 1024,
  total: 3 * 1024 * 1024,
};
/* Le corps voyage en base64 (+33 %) : marge sous la limite de l'endpoint. */
const ATTACH_TOTAL_B64 = Math.ceil(ATTACH.total * 1.4);

const EMPTY = {
  projectType: '',
  propertyType: '',
  surface: '',
  description: '',
  occupied: '',
  province: '',
  postalCode: '',
  commune: '',
  timeline: '',
  budget: '',
  ownerStatus: '',
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  consent: false,
  company: '',
  files: [],
};

const LABEL = 'block text-[0.875rem] font-medium text-ink/85';
const HINT = 'mt-2 text-[0.875rem] leading-relaxed text-muted';

/* ---------- Brouillon ----------
   Recharger la page ou revenir plus tard ne perd rien : le brouillon se garde
   dans le navigateur. Si le stockage est saturé, on ne garde que le texte. */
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

function hasDraftContent(d) {
  return Object.keys(EMPTY).some((k) => (k === 'files' ? (d[k] || []).length > 0 : Boolean(d[k])));
}

/**
 * Demande de devis en quatre étapes : projet, lieu et calendrier, budget
 * (facultatif), coordonnées et photos. À droite (en dessous sur téléphone),
 * la demande se compose sous les yeux : la photo du métier choisi et les
 * réponses, puis « Et ensuite ? ».
 *
 * `?metier=<slug>` (pages métier, fiches chantier) pré-sélectionne le type de
 * projet. Champs, API (/api/lead) et repli (e-mail, WhatsApp, appel) inchangés.
 */
export default function Quote() {
  const { openDialog } = useContactDialog();
  const { search } = useLocation();
  const [draft] = useState(loadDraft);
  const [step, setStep] = useState(() => (draft && draft.step >= 1 && draft.step <= STEPS.length ? draft.step : 1));
  const [data, setData] = useState(() => {
    const base = { ...EMPTY, ...(draft?.data || {}) };
    const metier = getService(new URLSearchParams(search).get('metier') || '');
    return metier && !base.projectType ? { ...base, projectType: metier.title } : base;
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [started, setStarted] = useState(false);
  const [serverError, setServerError] = useState('');
  const [unconfigured, setUnconfigured] = useState(false);
  const legendRef = useRef(null);
  const moved = useRef(false);

  /* Sauvegarde différée (400 ms après la dernière frappe). */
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

  /* Changement d'étape : on remonte au titre de l'étape et on y pose le focus,
     pour qu'un lecteur d'écran annonce la nouvelle question. */
  useEffect(() => {
    if (!moved.current) return;
    const el = legendRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  }, [step]);

  const clearDraft = () => {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(DRAFT_KEY);
    setData(EMPTY);
    setStep(1);
    setErrors({});
    track(EVENTS.QUOTE_START, { reset: true });
  };

  const hasDraft = started || (draft ? hasDraftContent(data) : false);

  const set = (key) => (value) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    if (!started) {
      setStarted(true);
      track(EVENTS.QUOTE_START);
    }
  };

  const validate = (s) => {
    const e = {};
    if (s === 1) {
      if (!data.projectType) e.projectType = 'Choisissez le type de projet.';
      if (!data.propertyType) e.propertyType = 'Indiquez de quel bien il s’agit.';
      if (!data.surface) e.surface = 'Un ordre de grandeur suffit.';
      if (data.description.trim().length < 10)
        e.description = 'Quelques mots suffisent : pièces concernées et état actuel.';
    }
    if (s === 2) {
      if (!data.province) e.province = 'Indiquez la province du chantier.';
      if (!POSTAL_RE.test(data.postalCode.trim())) e.postalCode = 'Code postal à 4 chiffres. Exemple : 1030.';
      if (!data.occupied) e.occupied = 'Le logement sera-t-il occupé pendant les travaux ?';
      if (!data.timeline) e.timeline = 'Indiquez l’échéance souhaitée.';
      if (!data.ownerStatus) e.ownerStatus = 'Précisez votre situation : elle détermine les autorisations.';
    }
    if (s === 4) {
      if (data.firstName.trim().length < 2) e.firstName = 'Indiquez votre prénom.';
      if (data.lastName.trim().length < 2) e.lastName = 'Indiquez votre nom.';
      if (!PHONE_RE.test(data.phone.trim())) e.phone = 'Numéro incomplet. Exemple : 0477 27 31 18.';
      if (!EMAIL_RE.test(data.email.trim())) e.email = 'Adresse e-mail incomplète. Exemple : prenom@exemple.be';
      if (!data.consent) e.consent = 'Votre accord est nécessaire pour vous recontacter.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goTo = (s) => {
    moved.current = true;
    setStep(s);
  };

  const next = () => {
    if (!validate(step)) return;
    track(EVENTS.QUOTE_STEP, { step });
    goTo(Math.min(STEPS.length, step + 1));
  };

  const back = () => goTo(Math.max(1, step - 1));

  const submit = async (e) => {
    e.preventDefault();
    if (!validate(STEPS.length)) return;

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
          files: data.files.map((f) => ({ name: f.name, type: f.type, data: f.data })),
          sentAt: new Date().toISOString(),
        }),
      });
      // Sans en-tête JSON, la réponse ne vient pas de l'endpoint : mieux vaut
      // un échec avoué qu'un « succès » qui n'a rien envoyé.
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        throw new Error("Le serveur de devis n'est pas joignable ici. Utilisez l'envoi par e-mail ci-dessous.");
      }
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (body.code === 'email_unconfigured') setUnconfigured(true);
        throw new Error(body.error || 'L’envoi a échoué.');
      }
      setStatus('success');
      if (typeof localStorage !== 'undefined') localStorage.removeItem(DRAFT_KEY);
      track(EVENTS.QUOTE_SUCCESS, { projectType: data.projectType });
      window.scrollTo({ top: 0 });
    } catch (err) {
      setStatus('error');
      setServerError(err.message);
      track(EVENTS.QUOTE_ERROR, { message: err.message });
    }
  };

  /* Repli : la demande prête à partir depuis la messagerie du visiteur. */
  const mailtoHref = useMemo(() => {
    const lines = [
      `Type de travaux : ${data.projectType}`,
      `Type de bien : ${data.propertyType}`,
      data.surface && `Surface : ${data.surface}`,
      data.occupied && `Logement occupé pendant les travaux : ${data.occupied}`,
      `Lieu : ${data.postalCode}${data.province ? `, ${data.province}` : ''}${data.commune ? ` (${data.commune})` : ''}`,
      data.timeline && `Échéance : ${data.timeline}`,
      data.budget && `Budget : ${data.budget}`,
      data.ownerStatus && `Situation : ${data.ownerStatus}`,
      '',
      'Le projet :',
      data.description,
      data.files.length ? `\nPièces jointes à joindre : ${data.files.length} fichier(s).` : '',
      '',
      `Coordonnées : ${data.firstName} ${data.lastName} - ${data.phone} - ${data.email}`,
    ]
      .filter((l) => l)
      .join('\n');
    return `mailto:${QUOTE_FALLBACK_EMAIL}?subject=${encodeURIComponent(
      `Demande de devis - ${data.projectType || 'rénovation'}`
    )}&body=${encodeURIComponent(lines)}`;
  }, [data]);

  if (status === 'success') return <Success contact={BRAND.founders[0].name} />;

  return (
    <>
      {/* En-tête compact (D-054) : le titre à gauche, l'étape en cours à
          droite, la progression dessous ; le formulaire et le récapitulatif
          partent ensuite de la même ligne. */}
      <header className="sec pb-8 pt-header sm:pb-10">
        <Container>
          <div className="flex items-end justify-between gap-x-5">
            <h1 className="t-h2 min-w-0 text-balance lg:t-h1">Demande de devis</h1>
            <p
              ref={legendRef}
              tabIndex={-1}
              className="flex-none scroll-mt-24 text-right outline-none lg:scroll-mt-28"
            >
              <span className="t-caps block tabular-nums text-bronze-ink">
                Étape {step}/{STEPS.length}
              </span>
              <span className="mt-1.5 block font-display text-[1.125rem] leading-tight sm:text-[1.375rem] lg:text-[1.5rem]">
                {STEP_TITLES[step - 1]}
              </span>
            </p>
          </div>
          <Progress step={step} />
        </Container>
      </header>

      <section className="sec pb-section">
        <Container className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <form onSubmit={submit} noValidate>
              <div className="absolute left-[-9999px]" aria-hidden="true">
                <label htmlFor="company">Ne pas remplir</label>
                <input
                  id="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={data.company}
                  onChange={(e) => set('company')(e.target.value)}
                />
              </div>

              {step === 1 && (
                <Fieldset legend="Votre projet">
                  <ProjectTypes value={data.projectType} onChange={set('projectType')} error={errors.projectType} />
                  <ChoiceGroup
                    label="Type de bien"
                    name="propertyType"
                    options={PROPERTY_TYPES}
                    value={data.propertyType}
                    onChange={set('propertyType')}
                    error={errors.propertyType}
                  />
                  <ChoiceGroup
                    label="Surface approximative"
                    name="surface"
                    options={SURFACE_OPTIONS}
                    value={data.surface}
                    onChange={set('surface')}
                    error={errors.surface}
                  />
                  <div className="mt-10">
                    <label htmlFor="description" className={LABEL}>
                      Le projet en quelques mots
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      value={data.description}
                      onChange={(e) => set('description')(e.target.value)}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'description-error' : undefined}
                      placeholder="Ex. : appartement de 90 m², cuisine et salle de bain à refaire."
                      className="field mt-3"
                    />
                    {errors.description && <FieldError id="description-error">{errors.description}</FieldError>}
                  </div>
                </Fieldset>
              )}

              {step === 2 && (
                <Fieldset legend="Où et quand ?">
                  <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="province" className={LABEL}>
                        Province
                      </label>
                      <select
                        id="province"
                        name="province"
                        value={data.province}
                        onChange={(e) => set('province')(e.target.value)}
                        aria-invalid={Boolean(errors.province)}
                        aria-describedby={errors.province ? 'province-error' : undefined}
                        className="field mt-3"
                      >
                        <option value="">Choisir une province…</option>
                        {PROVINCE_NAMES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      {errors.province && <FieldError id="province-error">{errors.province}</FieldError>}
                    </div>
                    <Field
                      id="postalCode"
                      label="Code postal"
                      value={data.postalCode}
                      onChange={set('postalCode')}
                      error={errors.postalCode}
                      autoComplete="postal-code"
                      inputMode="numeric"
                    />
                    <Field
                      id="commune"
                      label="Commune"
                      value={data.commune}
                      onChange={set('commune')}
                      hint="Facultatif."
                      autoComplete="address-level2"
                    />
                  </div>
                  <ChoiceGroup
                    label="Le logement sera-t-il occupé pendant les travaux ?"
                    name="occupied"
                    options={OCCUPIED_OPTIONS}
                    value={data.occupied}
                    onChange={set('occupied')}
                    error={errors.occupied}
                  />
                  <ChoiceGroup
                    label="Échéance souhaitée"
                    name="timeline"
                    options={TIMELINE_OPTIONS}
                    value={data.timeline}
                    onChange={set('timeline')}
                    error={errors.timeline}
                  />
                  <ChoiceGroup
                    label="Vous êtes"
                    name="ownerStatus"
                    options={OWNER_STATUS_OPTIONS}
                    value={data.ownerStatus}
                    onChange={set('ownerStatus')}
                    hint="Locataire : certains travaux demandent l’accord du propriétaire."
                    error={errors.ownerStatus}
                  />
                </Fieldset>
              )}

              {step === 3 && (
                <Fieldset legend="Un budget en tête ?">
                  <p className="max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">
                    Facultatif. Une fourchette nous aide seulement à proposer des solutions à sa mesure.
                  </p>
                  <ChoiceGroup
                    name="budget"
                    options={BUDGET_OPTIONS}
                    value={data.budget}
                    onChange={set('budget')}
                    label="Budget prévisionnel"
                  />
                </Fieldset>
              )}

              {step === 4 && (
                <Fieldset legend="Comment vous joindre ?">
                  <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                    <Field
                      id="firstName"
                      label="Prénom"
                      value={data.firstName}
                      onChange={set('firstName')}
                      error={errors.firstName}
                      autoComplete="given-name"
                    />
                    <Field
                      id="lastName"
                      label="Nom"
                      value={data.lastName}
                      onChange={set('lastName')}
                      error={errors.lastName}
                      autoComplete="family-name"
                    />
                    <Field
                      id="phone"
                      label="Téléphone"
                      type="tel"
                      value={data.phone}
                      onChange={set('phone')}
                      error={errors.phone}
                      autoComplete="tel"
                    />
                    <Field
                      id="email"
                      label="E-mail"
                      type="email"
                      value={data.email}
                      onChange={set('email')}
                      error={errors.email}
                      autoComplete="email"
                    />
                  </div>

                  <FileUpload files={data.files} onChange={set('files')} />

                  <label className="mt-10 flex cursor-pointer items-start gap-3.5 text-[0.9375rem] leading-relaxed text-ink/80">
                    <input
                      type="checkbox"
                      checked={data.consent}
                      onChange={(e) => set('consent')(e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      className="mt-1 h-[1.125rem] w-[1.125rem] flex-none"
                    />
                    <span>
                      J’accepte que Chaudrel utilise ces informations pour me recontacter.{' '}
                      <a href="/confidentialite" className="link-line text-ink">
                        Politique de confidentialité
                      </a>
                    </span>
                  </label>
                  {errors.consent && <FieldError id="consent-error">{errors.consent}</FieldError>}
                </Fieldset>
              )}

              {/* Sur téléphone, le récapitulatif passe juste avant l'envoi. */}
              {step === STEPS.length && (
                <div className="mt-12 lg:hidden">
                  <Summary data={data} onEdit={goTo} />
                </div>
              )}

              <div className="mt-12 flex flex-wrap items-center gap-3">
                {step < STEPS.length ? (
                  <Button onClick={next} size="lg" arrow>
                    {step === 3 && !data.budget ? 'Passer cette étape' : 'Continuer'}
                  </Button>
                ) : (
                  <Button type="submit" size="lg" arrow disabled={status === 'loading'}>
                    {status === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande'}
                  </Button>
                )}
                {step > 1 && (
                  <Button variant="outline" size="lg" onClick={back} disabled={status === 'loading'}>
                    Retour
                  </Button>
                )}
              </div>

              {hasDraft && (
                <div className="mt-6 flex items-center gap-4 text-[0.875rem] text-muted">
                  <span>Votre brouillon est conservé.</span>
                  <button
                    type="button"
                    onClick={clearDraft}
                    className="inline-flex min-h-11 items-center text-ink/80 transition-colors duration-hover ease-out hover:text-ink"
                  >
                    <span className="link-line">Tout effacer</span>
                  </button>
                </div>
              )}

              <p aria-live="polite" className="sr-only">
                {status === 'loading' ? 'Envoi de votre demande en cours' : ''}
              </p>

              {status === 'error' && (
                <Fallback
                  message={
                    unconfigured
                      ? 'Le serveur d’e-mails n’est pas encore branché. Votre demande est prête : envoyez-la d’un clic.'
                      : serverError
                  }
                  mailtoHref={mailtoHref}
                  data={data}
                />
              )}
            </form>
          </div>

          {/* D-054 : plus de colonne collante ; elle défile avec le formulaire. */}
          <aside aria-label="Votre demande" className="lg:col-span-5 xl:col-span-4">
            <div>
              <div className="mb-12 hidden lg:block">
                <Summary data={data} onEdit={goTo} />
              </div>

              <h2 className="t-caps text-bronze-ink">Et ensuite ?</h2>
              <ol className="mt-5 space-y-5">
                {NEXT.map((n, i) => (
                  <li key={n.title} className="grid grid-cols-[2rem_1fr] gap-x-3">
                    <span aria-hidden="true" className="font-display text-[1.125rem] leading-snug text-bronze-deep">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium">{n.title}</p>
                      <p className="mt-0.5 text-[0.875rem] text-muted">{n.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-10 text-[0.875rem] text-muted">
                Vous préférez parler ?{' '}
                <button
                  type="button"
                  onClick={() => openDialog('quote_aside')}
                  className="inline-flex min-h-11 items-center text-ink"
                >
                  <span className="link-line">Appeler {BRAND.founders[0].name}</span>
                </button>
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}

/* ---------- Progression : quatre segments nommés ---------- */

function Progress({ step }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={step}
      aria-valuemin={1}
      aria-valuemax={STEPS.length}
      aria-valuetext={`Étape ${step} sur ${STEPS.length} : ${STEPS[step - 1]}`}
      aria-label="Progression de la demande"
      className="mt-4 grid grid-cols-4 gap-1.5 sm:mt-5 sm:gap-2"
    >
      {/* Les segments sont décoratifs : `aria-valuetext` dit déjà l'étape. */}
      {STEPS.map((label, i) => (
        <span key={label} aria-hidden="true" className="block h-[3px] overflow-hidden rounded-full bg-ink/10">
          <span
            className={cn(
              'block h-full origin-left rounded-full bg-[image:var(--bronze-text)] transition-transform duration-enter ease-out',
              i + 1 <= step ? 'scale-x-100' : 'scale-x-0'
            )}
          />
        </span>
      ))}
    </div>
  );
}

/* ---------- Types de projet : des photos à choisir ---------- */

function ProjectTypes({ value, onChange, error }) {
  return (
    <div role="radiogroup" aria-labelledby="projectType-label" aria-describedby={error ? 'projectType-error' : undefined}>
      {/* L'étape s'appelle déjà « Votre projet » : le libellé reste pour les lecteurs d'écran. */}
      <span id="projectType-label" className="sr-only">
        Type de travaux
      </span>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {PROJECT_TYPES.map((t) => {
          const on = value === t.value;
          return (
            <label key={t.value} className="group relative cursor-pointer">
              <input
                type="radio"
                name="projectType"
                value={t.value}
                checked={on}
                onChange={() => onChange(t.value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  'relative block aspect-[4/3] overflow-hidden rounded-card bg-linen ring-1 transition-[box-shadow] duration-hover ease-out peer-focus-visible:ring-2 peer-focus-visible:ring-bronze-deep',
                  on ? 'ring-2 ring-bronze-deep' : 'ring-ink/10 group-hover:ring-ink/30'
                )}
              >
                {t.image ? (
                  <img
                    {...imageAttrs(t.image, '(min-width: 1280px) 15vw, (min-width: 640px) 22vw, 46vw')}
                    alt=""
                    width="480"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-dusk text-gilt">
                    <PlusIcon size={26} />
                  </span>
                )}
                {t.image && <span aria-hidden="true" className="veil-bottom absolute inset-0" />}
                <span className="absolute inset-x-3 bottom-2.5 text-[0.9375rem] font-medium leading-tight text-ink">
                  {t.value}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-gilt text-charcoal transition-[opacity,transform] duration-hover ease-out',
                    on ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                  )}
                >
                  <CheckIcon size={15} strokeWidth="2" />
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {error && <FieldError id="projectType-error">{error}</FieldError>}
    </div>
  );
}

/* ---------- Récapitulatif : la demande qui se compose ---------- */

function Summary({ data, onEdit }) {
  // Tant qu'aucun métier n'est choisi : le plan sur la table, le début de tout projet.
  const image = imageOf(data.projectType) ?? '/photos/plans-table.webp';
  const place = [data.postalCode, data.commune || data.province].filter(Boolean).join(' ');
  const rows = [
    { label: 'Bien', value: [data.propertyType, data.surface].filter(Boolean).join(' · '), step: 1 },
    { label: 'Lieu', value: place, step: 2 },
    { label: 'Échéance', value: data.timeline, step: 2 },
    { label: 'Budget', value: data.budget, step: 3 },
    { label: 'Photos', value: data.files.length ? `${data.files.length} fichier${data.files.length > 1 ? 's' : ''}` : '', step: 4 },
  ];

  return (
    <div className="overflow-hidden rounded-frame border border-ink/10 bg-card shadow-raised">
      <div className="relative aspect-[16/9] bg-linen">
        {image && (
          <img
            key={image}
            {...imageAttrs(image, '(min-width: 1024px) 30vw, 100vw')}
            alt=""
            width="800"
            height="450"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <span aria-hidden="true" className="veil-bottom absolute inset-0" />
        <div className="absolute inset-x-5 bottom-4">
          <p className="t-caps text-gilt">Votre demande</p>
          <p className="t-h3 mt-1.5">{data.projectType || 'Projet à préciser'}</p>
        </div>
      </div>
      <dl className="divide-y divide-ink/[0.08] px-5">
        {rows.map((r) => (
          <div key={r.label} className="flex min-h-[3.25rem] items-center gap-4 py-2">
            <dt className="w-20 flex-none text-[max(12px,0.8125rem)] text-muted">{r.label}</dt>
            <dd className={cn('min-w-0 flex-1 truncate text-[0.9375rem]', !r.value && 'text-ink/35')}>
              {r.value || '—'}
            </dd>
            {r.value && (
              <button
                type="button"
                onClick={() => onEdit(r.step)}
                className="-mr-2 inline-flex min-h-11 flex-none items-center px-2 text-[max(12px,0.8125rem)] text-ink/70 transition-colors duration-hover ease-out hover:text-bronze-ink"
                aria-label={`Modifier : ${r.label}`}
              >
                Modifier
              </button>
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------- Envoi réussi ---------- */

function Success({ contact }) {
  return (
    <>
      <PageHero
        title="Demande envoyée"
        lead={`Votre demande est partie. ${contact} vous répond sous 48 h.`}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/realisations" size="lg" arrow>
            Voir les réalisations
          </Button>
          <Button
            href={whatsappUrl('Bonjour Chaudrel, je viens de vous envoyer une demande de devis.')}
            variant="outline"
            size="lg"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'quote_success' })}
          >
            WhatsApp
          </Button>
        </div>
      </PageHero>
      <section className="sec py-section">
        <Container>
          <h2 className="t-caps text-bronze-ink">La suite</h2>
          <ol className="mt-6 grid gap-10 sm:grid-cols-3">
            {NEXT.map((n, i) => (
              <li key={n.title} className="border-l border-bronze/40 pl-5">
                <span aria-hidden="true" className="t-accent font-display text-[2.5rem] leading-none">
                  {i + 1}
                </span>
                <p className="t-h3 mt-3">{n.title}</p>
                <p className="mt-1.5 text-[0.9375rem] text-muted">{n.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}

/* ---------- Échec de l'envoi : trois autres chemins ---------- */

function Fallback({ message, mailtoHref, data }) {
  const phone = BRAND.phones[0];
  return (
    <div role="alert" className="mt-10 border-l-2 border-error/70 pl-5">
      <p className="font-medium">Votre demande n’a pas pu partir automatiquement.</p>
      {message && <p className="mt-1.5 text-[0.9375rem] text-muted">{message}</p>}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button href={mailtoHref} onClick={() => track(EVENTS.EMAIL_CLICK, { source: 'quote_fallback' })}>
          Envoyer par e-mail
        </Button>
        <Button
          href={whatsappUrl(`Bonjour Chaudrel, voici ma demande : ${data.projectType} à ${data.postalCode}.`)}
          variant="outline"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'quote_fallback' })}
        >
          WhatsApp
        </Button>
        <Button
          href={`tel:${phone.tel}`}
          variant="outline"
          onClick={() => track(EVENTS.PHONE_CLICK, { source: 'quote_fallback' })}
        >
          Appeler {phone.name}
        </Button>
      </div>
    </div>
  );
}

/* ---------- Pièces jointes ---------- */

const fmtBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
};

/** Lit un fichier en base64 (sans préfixe data URL). */
function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      resolve({ dataUrl, base64: dataUrl.slice(dataUrl.indexOf(',') + 1) });
    };
    reader.onerror = () => reject(new Error(`Impossible de lire ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

/** Réduit une image (canvas) pour qu'elle reste légère dans l'e-mail. */
function shrinkImage(dataUrl, max = 1600, quality = 0.82) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      if (scale >= 1 && dataUrl.length < 400 * 1024) {
        resolve(dataUrl.slice(dataUrl.indexOf(',') + 1));
        return;
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const out = canvas.toDataURL('image/jpeg', quality);
      resolve(out.slice(out.indexOf(',') + 1));
    };
    img.onerror = () => resolve(dataUrl.slice(dataUrl.indexOf(',') + 1));
    img.src = dataUrl;
  });
}

function FileUpload({ files, onChange }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');

  const addFiles = async (list) => {
    setError('');
    const incoming = Array.from(list);
    let images = files.filter((f) => !f.type.startsWith('video/')).length;
    let videos = files.filter((f) => f.type.startsWith('video/')).length;

    for (const file of incoming) {
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');
      const isPdf = file.type === 'application/pdf';

      if (!isVideo && !isImage && !isPdf) {
        setError('Formats acceptés : JPG, PNG, WebP, PDF et une vidéo (MP4, WebM, MOV).');
        return;
      }
      if (isVideo) {
        if (videos >= ATTACH.maxVideo) {
          setError('Une seule vidéo par demande.');
          return;
        }
        if (file.size > ATTACH.perVideo) {
          setError(`La vidéo dépasse ${fmtBytes(ATTACH.perVideo)}.`);
          return;
        }
        videos += 1;
      } else {
        if (images >= ATTACH.maxFiles) {
          setError(`Jusqu’à ${ATTACH.maxFiles} photos ou plans.`);
          return;
        }
        if (file.size > ATTACH.perFile && isPdf) {
          setError(`Le PDF dépasse ${fmtBytes(ATTACH.perFile)}.`);
          return;
        }
        images += 1;
      }
    }

    const processed = [];
    for (const file of incoming) {
      const isImage = file.type.startsWith('image/');
      const raw = await readAsBase64(file);
      const data = isImage ? await shrinkImage(raw.dataUrl) : raw.base64;

      const sized = {
        name: isImage && file.type !== 'image/jpeg' ? `${file.name.replace(/\.[^.]+$/, '')}.jpg` : file.name,
        type: isImage ? 'image/jpeg' : file.type,
        data,
        size: Math.round((data.length * 3) / 4),
        kind: file.type.startsWith('video/') ? 'video' : 'image',
      };

      // Total encodé : on reste sous le plafond pour que l'envoi tienne dans l'endpoint.
      const total = [...files, ...processed].reduce((acc, f) => acc + f.data.length, 0);
      if (total + sized.data.length > ATTACH_TOTAL_B64) {
        setError(`L’ensemble des fichiers dépasse ${fmtBytes(ATTACH.total)}.`);
        return;
      }
      processed.push(sized);
    }

    if (processed.length) onChange([...files, ...processed]);
  };

  const remove = (index) => onChange(files.filter((_, i) => i !== index));

  return (
    <div className="mt-10">
      <span className={LABEL}>Photos, plan ou vidéo</span>
      <p className={HINT}>
        Facultatif : jusqu’à {ATTACH.maxFiles} photos ou PDF et une courte vidéo ({fmtBytes(ATTACH.total)} au total).
      </p>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="press mt-4 flex w-full items-center justify-center gap-3 rounded-card border border-dashed border-ink/20 px-6 py-6 text-ink/75 transition-colors duration-hover ease-out hover:border-ink/50 hover:text-ink"
      >
        <PlusIcon size={20} />
        <span className="text-[0.9375rem]">Ajouter des fichiers</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,application/pdf,video/mp4,video/webm,video/quicktime"
        onChange={(e) => {
          if (e.target.files?.length) addFiles(e.target.files);
          e.target.value = '';
        }}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />

      {files.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="relative aspect-square overflow-hidden rounded-card bg-linen">
              {f.kind === 'image' && f.type.startsWith('image/') ? (
                <img src={`data:${f.type};base64,${f.data}`} alt={f.name} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <span className="absolute inset-0 grid place-items-center p-2 text-center text-[0.75rem] text-muted">{f.name}</span>
              )}
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label={`Retirer ${f.name}`}
                className="press absolute right-1 top-1 grid h-11 w-11 place-items-center"
              >
                <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-charcoal/80 text-ink">
                  <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}

/* ---------- Champs ---------- */

function Fieldset({ legend, children }) {
  return (
    <fieldset className="min-w-0 border-0 p-0">
      {/* La question s'affiche en haut à droite (STEP_TITLES) ; la légende reste pour les lecteurs d'écran. */}
      <legend className="sr-only">{legend}</legend>
      {children}
    </fieldset>
  );
}

function FieldError({ id, children }) {
  return (
    <p id={id} role="alert" className="mt-3 text-[0.875rem] text-error">
      {children}
    </p>
  );
}

function ChoiceGroup({ label, name, options, value, onChange, error, hint }) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={`${name}-label`}
      aria-describedby={error ? `${name}-error` : undefined}
      className="mt-9"
    >
      <span id={`${name}-label`} className={LABEL}>
        {label}
      </span>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {options.map((t) => {
          const on = value === t;
          return (
            <label key={t} className="cursor-pointer">
              <input type="radio" name={name} checked={on} onChange={() => onChange(t)} className="peer sr-only" />
              <span
                className={cn(
                  // D-052 : rectangle plat, comme les filtres (.chip).
                  'press inline-flex min-h-10 items-center gap-2 rounded-tag border px-4 text-[0.9375rem] transition-colors duration-hover ease-out peer-focus-visible:ring-2 peer-focus-visible:ring-bronze-deep peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ivory',
                  on ? 'border-gilt/70 bg-gilt/[0.1] text-ink' : 'border-ink/[0.14] bg-ink/[0.05] text-ink/85 hover:bg-ink/[0.09] hover:text-ink'
                )}
              >
                {on && <CheckIcon size={14} strokeWidth="2" className="-ml-1 text-bronze-deep" />}
                {t}
              </span>
            </label>
          );
        })}
      </div>
      {hint && <p className={HINT}>{hint}</p>}
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </div>
  );
}

function Field({ id, label, value, onChange, error, hint, type = 'text', className, ...rest }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="field mt-3"
        {...rest}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className={HINT}>
          {hint}
        </p>
      )}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}
