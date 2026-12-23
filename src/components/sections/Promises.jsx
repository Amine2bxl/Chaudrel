import { BRAND, CTA } from '@/data/site';
import { METHOD } from '@/data/method';
import { Button, Container, Section } from '@/components/ui';
import { CheckIcon, PersonIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { EVENTS, track } from '@/lib/analytics';

const m = BRAND.founders[0];

/* ---------- Ce que montrent les images : la promesse, pas un chantier ----------
   Une photo d'ambiance et, posé dessus, l'objet qui explique la promesse.
   Ce sont des exemples : aucun prix, aucune date, aucun nom de client. */

/** Un seul interlocuteur : tous les intervenants passent par Matteo. */
function OneContact() {
  return (
    <div className="promise-doc text-center">
      <p className="mx-auto flex w-fit items-center gap-2.5 rounded-btn bg-ivory px-4 py-2.5 text-[1rem] font-semibold text-ink">
        <PersonIcon aria-hidden="true" className="size-4 text-gilt" />
        Vous et {m.name}
      </p>
      <span className="mx-auto block h-5 w-px bg-ivory/40" />
      <ul className="grid grid-cols-3 gap-1.5 border-t border-ivory/30 pt-3 text-[max(12px,0.8125rem)] font-medium leading-tight">
        {['Maçon', 'Électricien', 'Plombier', 'Carreleur', 'Couvreur', 'Peintre'].map((t) => (
          <li key={t} className="rounded-tag bg-ivory/[0.08] px-1 py-2">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Le devis poste par poste : fourniture et pose sur deux colonnes. */
function QuoteSheet() {
  return (
    <div className="promise-doc">
      <DocTitle>Devis</DocTitle>
      <table className="mt-2 w-full text-left text-[max(12px,0.875rem)]">
        <thead>
          <tr className="text-[max(11px,0.75rem)] text-ivory/70">
            <th className="py-1.5 font-medium">Poste</th>
            <th className="w-[27%] py-1.5 text-right font-medium">Fourniture</th>
            <th className="w-[22%] py-1.5 text-right font-medium">Pose</th>
          </tr>
        </thead>
        <tbody>
          {['Plafonnage', 'Carrelage', 'Peinture'].map((t) => (
            <tr key={t} className="border-t border-ivory/15">
              <td className="py-2 font-medium">{t}</td>
              {[0, 1].map((c) => (
                <td key={c} className="py-2 text-right">
                  <CheckIcon aria-hidden="true" className="ml-auto size-4 text-[#735631]" />
                  <span className="sr-only">prix détaillé</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Le planning : l'ordre des travaux, fixé avant de commencer. */
function Planning() {
  const bars = [
    ['Démolition', 0, 24],
    ['Techniques', 20, 32],
    ['Finitions', 48, 40],
    ['Remise des clés', 88, 12],
  ];
  return (
    <div className="promise-doc">
      <DocTitle>Planning</DocTitle>
      <ul className="mt-3 grid gap-2.5 text-[max(12px,0.8125rem)] font-medium">
        {bars.map(([label, from, w], i) => (
          <li key={label} className="grid grid-cols-[7rem_1fr] items-center gap-3">
            {label}
            <span className="relative h-3 rounded-[3px] bg-ivory/10">
              <span
                className={cn('absolute inset-y-0 rounded-[3px]', i === 3 ? 'bg-ivory' : 'bg-[#8a6a3e]')}
                style={{ left: `${from}%`, width: `${w}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** La réception : on parcourt le chantier ensemble, pièce par pièce. */
function Handover() {
  return (
    <div className="promise-doc">
      <DocTitle>Tour du chantier</DocTitle>
      <ul className="mt-2 text-[max(12px,0.875rem)] font-medium">
        {['Cuisine', 'Salle de bain', 'Façade'].map((t) => (
          <li key={t} className="flex items-center justify-between border-t border-ivory/15 py-2 first:border-0">
            {t}
            <span className="flex items-center gap-1.5 text-[#735631]">
              <CheckIcon aria-hidden="true" className="size-4" /> Validé par vous
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DocTitle({ children }) {
  return (
    <p className="flex items-baseline justify-between gap-3">
      <span className="font-display text-[1.25rem] leading-none">{children}</span>
      <span className="text-[max(11px,0.75rem)] text-ivory/70">Exemple</span>
    </p>
  );
}

/* Faits confirmés seulement (site.js `promises`, faqs.js, method.js). */
const PROMISES = [
  {
    id: 'contact',
    title: 'Vous n’appelez qu’une personne.',
    text: `Maçon, électricien, carreleur : nous les coordonnons tous. ${m.name} suit votre projet du premier rendez-vous à la remise des clés.`,
    image: { src: '/photos/plans-table.webp', w: 2880, h: 1620 },
    Visual: OneContact,
    cta: { label: `Appeler ${m.name}`, href: `tel:${m.tel}`, event: EVENTS.PHONE_CLICK },
  },
  {
    id: 'devis',
    title: 'Vous savez ce que vous payez.',
    text: 'Le devis est gratuit et détaillé poste par poste, avec la fourniture et la pose séparées. Vous décidez ensuite, sans engagement.',
    image: { src: '/photos/salle-de-bain-pierre.webp', w: 2880, h: 1620 },
    Visual: QuoteSheet,
    cta: { label: 'Recevoir mon devis', to: CTA.to, event: EVENTS.QUOTE_CTA },
  },
  {
    id: 'planning',
    title: 'Vous connaissez les dates.',
    text: 'Le calendrier et l’ordre des travaux sont fixés avant de commencer. Le planning accompagne le devis.',
    image: { src: METHOD[2].image, w: METHOD[2].w, h: METHOD[2].h },
    Visual: Planning,
    cta: { label: 'Planifier mes travaux', to: CTA.to, event: EVENTS.QUOTE_CTA },
  },
  {
    id: 'fin',
    title: 'C’est fini quand vous le dites.',
    text: 'Nous parcourons le chantier ensemble avant de vous rendre les clés. Le nettoyage de fin de chantier fait partie de nos rénovations complètes.',
    image: { src: '/photos/cuisine-noyer.webp', w: 2880, h: 1620 },
    Visual: Handover,
    cta: { label: 'Lancer mon projet', to: CTA.to, event: EVENTS.QUOTE_CTA },
  },
];

/**
 * Nos quatre promesses (D-055, demande client : « les images des promesses,
 * pas des chantiers ; elles doivent expliquer : titre, texte et CTA »).
 * Chaque carte : une image qui montre la promesse, un titre à la deuxième
 * personne, deux phrases, un bouton.
 */
export default function Promises() {
  return (
    <Section aria-labelledby="promises-title" className="seam">
      <Container>
        <Reveal className="max-w-[46rem]">
          <h2 id="promises-title" className="t-h2">
            Quatre promesses, <span className="t-accent">du premier appel aux clés.</span>
          </h2>
        </Reveal>
        <ul className="mt-block grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
          {PROMISES.map(({ id, title, text, image, Visual, cta }, i) => {
            const { label, event, ...link } = cta;
            return (
              <Reveal as="li" key={id} delay={(i % 2) * 40} className="flex flex-col">
                <div className="relative isolate grid min-h-[15.5rem] place-items-center overflow-hidden rounded-card bg-linen p-5 sm:min-h-[21rem] sm:p-8">
                  <img
                    {...imageAttrs(image.src, '(min-width: 768px) 46vw, 100vw')}
                    alt=""
                    width={image.w}
                    height={image.h}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 h-full w-full object-cover"
                  />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-charcoal/45" />
                  <Visual />
                </div>
                <h3 className="mt-5 font-display text-[1.5rem] leading-tight tracking-[-0.01em] sm:text-[1.75rem]">{title}</h3>
                <p className="t-body mt-2 max-w-[52ch] text-ink/80">{text}</p>
                <div className="mt-auto pt-5">
                  <Button {...link} variant={i === 1 ? 'primary' : 'outline'} arrow onClick={() => track(event, { source: `promise_${id}` })}>
                    {label}
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
