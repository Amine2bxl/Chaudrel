import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import { Button, Container } from '@/components/ui';
import { BRAND } from '@/data/site';
import { PROVINCES } from '@/data/belgium';
import { SERVICES, getService } from '@/data/services';
import { createQuotePdf, createQuoteReference } from '@/lib/quotePdf';

const STORAGE_KEY = 'chaudrel:devis:studio';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9][0-9\s./-]{7,}$/;
const EMPTY = {
  projectType: '',
  propertyType: '',
  surface: '',
  description: '',
  address: '',
  province: '',
  postalCode: '',
  commune: '',
  timeline: '',
  budget: '',
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  consent: false,
  company: '',
};

const inputClass = 'field mt-2';
const labelClass = 'block text-sm font-medium text-ink/85';

function readDraft() {
  if (typeof window === 'undefined') return null;
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
    return value && typeof value === 'object' ? value : null;
  } catch {
    return null;
  }
}

function bytesToBase64(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return window.btoa(binary);
}

function Field({ id, label, value, onChange, error, type = 'text', placeholder, autoComplete, inputMode }) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        className={inputClass}
      />
      {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
    </div>
  );
}

function SelectField({ id, label, value, onChange, options, placeholder = 'Choisir…', error }) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>{label}</label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={inputClass}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value || option} value={option.value || option}>
            {option.label || option}
          </option>
        ))}
      </select>
      {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
    </div>
  );
}

function StepHeader({ number, title, description }) {
  return (
    <div className="mb-8">
      <p className="t-sub text-muted">ÉTAPE {String(number).padStart(2, '0')}</p>
      <h2 className="t-h2 mt-3">{title}</h2>
      {description && <p className="mt-3 max-w-[52ch] text-sm leading-7 text-muted">{description}</p>}
    </div>
  );
}

function EmailText({ value }) {
  return (
    <div className="rounded-card border border-ink/15 bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="t-sub text-muted">MESSAGE PRÉPARÉ</p>
        <span className="text-xs text-muted">E-mail à Chaudrel</span>
      </div>
      <textarea
        aria-label="Texte du message envoyé à Chaudrel"
        readOnly
        value={value}
        rows={15}
        className="field mt-4 resize-y text-sm leading-6"
      />
    </div>
  );
}

export default function QuoteStudio() {
  const { search } = useLocation();
  const [reference] = useState(() => createQuoteReference());
  const [draft] = useState(readDraft);
  const [step, setStep] = useState(() => Math.min(4, Math.max(1, Number(draft?.step) || 1)));
  const [data, setData] = useState(() => {
    const saved = { ...EMPTY, ...(draft?.data || {}) };
    const service = getService(new URLSearchParams(search).get('metier') || '');
    return service && !saved.projectType ? { ...saved, projectType: service.title } : saved;
  });
  const [errors, setErrors] = useState({});
  const [pdfUrl, setPdfUrl] = useState('');
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [copyState, setCopyState] = useState('Copier le texte');
  const [sent, setSent] = useState(false);

  const update = (key) => (value) => {
    setData((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const emailText = useMemo(() => {
    const lines = [
      'Bonjour l’équipe Chaudrel,',
      '',
      'Je souhaite recevoir un devis pour mon projet de rénovation.',
      '',
      'RÉFÉRENCE : ' + reference,
      'PROJET : ' + (data.projectType || 'À préciser'),
      'TYPE DE BIEN : ' + (data.propertyType || 'À préciser'),
      'SURFACE : ' + (data.surface || 'À préciser'),
      'ADRESSE DU CHANTIER : ' + [data.address, data.postalCode, data.commune, data.province].filter(Boolean).join(', '),
      'ÉCHÉANCE : ' + (data.timeline || 'À discuter'),
      'BUDGET ENVISAGÉ : ' + (data.budget || 'À discuter'),
      '',
      'DESCRIPTION DU PROJET :',
      data.description || 'À préciser',
      '',
      'COORDONNÉES :',
      'Nom : ' + [data.firstName, data.lastName].filter(Boolean).join(' '),
      'Téléphone : ' + data.phone,
      'E-mail : ' + data.email,
      '',
      'Merci de me recontacter afin de convenir des prochaines étapes et, si nécessaire, d’une visite sur place.',
      '',
      'Bien cordialement,',
      [data.firstName, data.lastName].filter(Boolean).join(' '),
    ];
    return lines.join('\n');
  }, [data, reference]);

  const mailtoHref = useMemo(() => {
    const subject = 'Demande de devis - ' + (data.projectType || 'Rénovation') + ' - ' + reference;
    return 'mailto:' + BRAND.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(emailText);
  }, [data.projectType, emailText, reference]);

  useEffect(() => {
    if (status === 'success') return undefined;
    const timeout = window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, data }));
      } catch {
        // Le formulaire reste utilisable même si le stockage local est indisponible.
      }
    }, 350);
    return () => window.clearTimeout(timeout);
  }, [step, data, status]);

  useEffect(() => {
    if (step !== 4) return undefined;
    const bytes = createQuotePdf({ ...data, reference });
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    setPdfUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [step, data, reference]);

  const validate = (targetStep) => {
    const nextErrors = {};
    if (targetStep === 1) {
      if (!data.projectType) nextErrors.projectType = 'Choisissez le type de travaux.';
      if (!data.propertyType) nextErrors.propertyType = 'Choisissez le type de bien.';
      if (!data.surface) nextErrors.surface = 'Indiquez une surface approximative.';
      if (data.description.trim().length < 10) nextErrors.description = 'Décrivez le projet en quelques mots (10 caractères minimum).';
    }
    if (targetStep === 2) {
      if (!data.address.trim()) nextErrors.address = 'Indiquez l’adresse du chantier.';
      if (!/^\d{4}$/.test(data.postalCode.trim())) nextErrors.postalCode = 'Code postal belge à 4 chiffres.';
      if (!data.province) nextErrors.province = 'Choisissez la province.';
      if (!data.timeline) nextErrors.timeline = 'Indiquez l’échéance souhaitée.';
    }
    if (targetStep === 3) {
      if (data.firstName.trim().length < 2) nextErrors.firstName = 'Indiquez votre prénom.';
      if (data.lastName.trim().length < 2) nextErrors.lastName = 'Indiquez votre nom.';
      if (!PHONE_RE.test(data.phone.trim())) nextErrors.phone = 'Vérifiez votre numéro de téléphone.';
      if (!EMAIL_RE.test(data.email.trim())) nextErrors.email = 'Vérifiez votre adresse e-mail.';
      if (!data.consent) nextErrors.consent = 'Votre accord est nécessaire pour vous recontacter.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    setStep((current) => Math.min(4, current + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const back = () => {
    setStep((current) => Math.max(1, current - 1));
    setStatus('idle');
    setServerError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const downloadPdf = () => {
    const bytes = createQuotePdf({ ...data, reference });
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Chaudrel-' + reference + '.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailText);
      setCopyState('Texte copié');
      window.setTimeout(() => setCopyState('Copier le texte'), 1800);
    } catch {
      setCopyState('Sélectionnez le texte pour le copier');
    }
  };

  const submit = async () => {
    if (!validate(3)) {
      setStep(3);
      return;
    }
    setStatus('loading');
    setServerError('');
    try {
      const pdf = createQuotePdf({ ...data, reference });
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          reference,
          message: emailText,
          sentAt: new Date().toISOString(),
          files: [{
            name: 'Chaudrel-' + reference + '.pdf',
            type: 'application/pdf',
            data: bytesToBase64(pdf),
          }],
        }),
      });
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Le service de réception est indisponible sur cet environnement.');
      }
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'L’envoi n’a pas abouti.');
      }
      setStatus('success');
      setSent(true);
      try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setStatus('error');
      setServerError(error.message || 'Une erreur est survenue.');
    }
  };

  if (sent) {
    return (
      <>
        <PageHero title="Demande transmise" />
        <section className="sec pb-section">
          <Container>
            <div className="mx-auto max-w-2xl border border-ink/15 bg-card p-8 sm:p-12">
              <p className="t-sub text-muted">RÉFÉRENCE {reference}</p>
              <h2 className="t-h2 mt-5">Merci pour votre confiance.</h2>
              <p className="mt-5 text-base leading-7 text-muted">
                Votre demande a bien été transmise à Chaudrel. Un e-mail de confirmation vous sera envoyé à {data.email} si le service de messagerie le permet.
              </p>
              <p className="mt-8 text-sm text-muted">Matteo · Design & relation client</p>
              <div className="mt-8">
                <Button to="/" variant="outline">Retour à l’accueil</Button>
              </div>
            </div>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero title="Demande de devis" />
      <section className="sec pb-section">
        <Container>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
            <div>
              <p className="t-sub text-muted">VOTRE PROJET, ÉTAPE PAR ÉTAPE</p>
              <p className="mt-2 text-sm text-muted">Un formulaire simple, sans engagement.</p>
            </div>
            <p className="text-sm text-muted">{String(step).padStart(2, '0')} / 04</p>
          </div>

          <div className="mb-10 grid grid-cols-4 gap-2" aria-label="Progression du formulaire">
            {['Projet', 'Chantier', 'Coordonnées', 'Prévisualisation'].map((name, index) => (
              <div key={name}>
                <div className={'h-1 ' + (step >= index + 1 ? 'bg-bronze' : 'bg-ink/10')} />
                <p className={'mt-2 text-xs ' + (step === index + 1 ? 'text-ink' : 'text-muted')}>{name}</p>
              </div>
            ))}
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {step === 1 && (
                <div>
                  <StepHeader number={1} title="Parlez-nous du projet" description="Quelques informations suffisent pour comprendre votre besoin." />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <SelectField id="projectType" label="Type de travaux" value={data.projectType} onChange={update('projectType')} error={errors.projectType} options={[...SERVICES.map((service) => service.title), 'Autre']} />
                    <SelectField id="propertyType" label="Type de bien" value={data.propertyType} onChange={update('propertyType')} error={errors.propertyType} options={['Maison', 'Appartement', 'Commerce', 'Autre']} />
                    <SelectField id="surface" label="Surface approximative" value={data.surface} onChange={update('surface')} error={errors.surface} options={['Moins de 50 m²', '50 à 100 m²', '100 à 150 m²', 'Plus de 150 m²', 'Je ne sais pas']} />
                  </div>
                  <div className="mt-7">
                    <label className={labelClass} htmlFor="description">Description du projet</label>
                    <textarea id="description" rows={5} value={data.description} onChange={(event) => update('description')(event.target.value)} placeholder="Ex. : rénovation de la façade, remplacement des châssis, finitions souhaitées…" className={inputClass} aria-invalid={Boolean(errors.description)} />
                    {errors.description && <p className="mt-2 text-sm text-red-700" role="alert">{errors.description}</p>}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <StepHeader number={2} title="Où se situe le chantier ?" description="L’adresse nous permet de préparer la suite de votre demande." />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field id="address" label="Adresse du chantier" value={data.address} onChange={update('address')} error={errors.address} autoComplete="street-address" placeholder="Rue et numéro" />
                    </div>
                    <Field id="postalCode" label="Code postal" value={data.postalCode} onChange={update('postalCode')} error={errors.postalCode} inputMode="numeric" autoComplete="postal-code" />
                    <Field id="commune" label="Commune" value={data.commune} onChange={update('commune')} placeholder="Facultatif" autoComplete="address-level2" />
                    <SelectField id="province" label="Province" value={data.province} onChange={update('province')} error={errors.province} options={PROVINCES.map((province) => province.name)} />
                    <SelectField id="timeline" label="Échéance souhaitée" value={data.timeline} onChange={update('timeline')} error={errors.timeline} options={['Dès que possible', 'Dans le mois', 'Dans 1 à 3 mois', 'Plus tard dans l’année', 'Pas encore de date']} />
                    <div className="sm:col-span-2">
                      <SelectField id="budget" label="Budget envisagé (facultatif)" value={data.budget} onChange={update('budget')} options={['Moins de 10 000 €', '10 000 à 30 000 €', '30 000 à 80 000 €', 'Plus de 80 000 €', 'Je préfère en discuter']} />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <StepHeader number={3} title="Comment vous joindre ?" description="Ces coordonnées serviront uniquement à traiter votre demande." />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="firstName" label="Prénom" value={data.firstName} onChange={update('firstName')} error={errors.firstName} autoComplete="given-name" />
                    <Field id="lastName" label="Nom" value={data.lastName} onChange={update('lastName')} error={errors.lastName} autoComplete="family-name" />
                    <Field id="phone" label="Téléphone" type="tel" value={data.phone} onChange={update('phone')} error={errors.phone} autoComplete="tel" />
                    <Field id="email" label="Adresse e-mail" type="email" value={data.email} onChange={update('email')} error={errors.email} autoComplete="email" />
                  </div>
                  <label className="mt-8 flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink/80">
                    <input type="checkbox" checked={data.consent} onChange={(event) => update('consent')(event.target.checked)} className="mt-1 h-4 w-4 accent-bronze" />
                    <span>J’accepte que Chaudrel utilise ces informations pour me recontacter. <a href="/confidentialite" className="underline underline-offset-4">Politique de confidentialité</a>.</span>
                  </label>
                  {errors.consent && <p className="mt-2 text-sm text-red-700" role="alert">{errors.consent}</p>}
                </div>
              )}

              {step === 4 && (
                <div>
                  <StepHeader number={4} title="Vérifiez votre demande" description="Le document est généré à partir des informations que vous venez de saisir." />
                  <div className="overflow-hidden border border-ink/15 bg-[#15110e]">
                    <div className="flex items-center justify-between gap-3 border-b border-[#ae8a56]/40 px-4 py-3 text-[#eee4d7]">
                      <span className="text-xs tracking-[0.18em]">DOCUMENT PDF</span>
                      <span className="text-xs text-[#ae8a56]">{reference}</span>
                    </div>
                    {pdfUrl ? (
                      <iframe title="Prévisualisation du document PDF Chaudrel" src={pdfUrl} className="h-[620px] w-full bg-white" />
                    ) : (
                      <div className="flex h-[620px] items-center justify-center text-sm text-[#eee4d7]">Préparation du document…</div>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button onClick={downloadPdf} variant="outline" size="md">Télécharger le PDF</Button>
                    <Button onClick={copyEmail} variant="outline" size="md">{copyState}</Button>
                  </div>
                </div>
              )}

              {serverError && (
                <div className="mt-8 border border-red-900/20 bg-red-50 p-4 text-sm leading-6 text-red-900" role="alert">
                  <p>{serverError}</p>
                  <p className="mt-2">Vous pouvez utiliser l’envoi de secours : téléchargez le PDF puis ouvrez votre messagerie avec le texte déjà préparé.</p>
                  <a href={mailtoHref} onClick={downloadPdf} className="mt-3 inline-flex font-medium underline underline-offset-4">Télécharger le PDF et ouvrir mon e-mail</a>
                </div>
              )}
            </div>

            <aside className="lg:col-span-5">
              {step === 4 ? (
                <EmailText value={emailText} />
              ) : (
                <div className="border border-ink/15 bg-card p-6 sm:p-7">
                  <p className="t-sub text-muted">RÉCAPITULATIF</p>
                  <h3 className="t-h3 mt-4">{data.projectType || 'Votre projet'}</h3>
                  <dl className="mt-6 space-y-4 text-sm">
                    <SummaryRow label="Bien" value={data.propertyType} />
                    <SummaryRow label="Surface" value={data.surface} />
                    <SummaryRow label="Lieu" value={[data.postalCode, data.commune].filter(Boolean).join(' ')} />
                    <SummaryRow label="Échéance" value={data.timeline} />
                    <SummaryRow label="Budget" value={data.budget} />
                  </dl>
                  <div className="mt-7 border-t border-ink/15 pt-5">
                    <p className="text-sm leading-6 text-muted">Aucun prix n’est inventé. Chaudrel étudiera votre demande et préparera un devis détaillé après échange et, si nécessaire, une visite sur place.</p>
                  </div>
                </div>
              )}
            </aside>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-7">
            {step > 1 && <Button onClick={back} variant="outline" size="lg" disabled={status === 'loading'}>Retour</Button>}
            {step < 4 ? (
              <Button onClick={next} size="lg">Continuer</Button>
            ) : (
              <Button onClick={submit} size="lg" disabled={status === 'loading' || !pdfUrl}>
                {status === 'loading' ? 'Transmission…' : 'Envoyer ma demande à Chaudrel'}
              </Button>
            )}
            <span className="text-xs text-muted">Gratuit · Sans engagement · Réponse sous 48 h</span>
          </div>
        </Container>
      </section>
    </>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="max-w-[62%] text-right text-ink">{value || '—'}</dd>
    </div>
  );
}
