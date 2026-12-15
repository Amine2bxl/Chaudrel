import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import { Container, Photo, Section, SectionHeading } from '@/components/ui';
import { ClockIcon, QuoteIcon, ToolsIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { BRAND } from '@/data/site';
import { cn } from '@/lib/utils';

/* L'histoire, en un paragraphe : uniquement des faits confirmés (année et
   lieu de fondation, métier d'origine, chantiers complets, siège et zone,
   un seul interlocuteur). Aucun chiffre ni jalon de plus. */
const HISTORY =
  'Au départ, les finitions intérieures : c’est notre métier d’origine. Puis sont venus les chantiers complets, la maison entière, de la façade au jardin. Notre siège est à Schaerbeek ; nos chantiers, eux, vont dans toute la Belgique. Du premier rendez-vous à la remise des clés, vous n’avez qu’un interlocuteur.';

/* Le même récit en trois images. Seule la maison en brique est un chantier
   Chaudrel ; les deux autres sont des ambiances, jamais légendées comme un
   chantier (D-033). */
const STORY = [
  { when: 'Au départ', title: 'Finitions intérieures', src: '/photos/chambre-enduit.webp', w: 2880, h: 1620 },
  { when: 'Ensuite', title: 'Chantiers complets', src: '/photos/maison-brique.webp', w: 1000, h: 1333 },
  { when: 'Aujourd’hui', title: 'Toute la Belgique', src: '/photos/toits-bruxelles.webp', w: 1408, h: 704 },
];

/* Pourquoi nous : les engagements confirmés, rien d'autre. « Un seul
   interlocuteur » est déjà dit juste au-dessus (Interlocutor). */
const COMMITMENTS = [
  { icon: QuoteIcon, title: 'Devis gratuit', text: 'Sans engagement, visite comprise.' },
  { icon: ClockIcon, title: BRAND.promises.responseTime, text: 'À chaque demande.' },
  { icon: ToolsIcon, title: 'Poste par poste', text: 'Fourniture et pose séparées.' },
];

export default function About() {
  const { address } = BRAND;
  return (
    <>
      <PageHero title="Notre entreprise" />

      <Section aria-labelledby="story-title" className="!pt-0">
        <Container>
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <h2 id="story-title" className="t-sub">
                Notre histoire
              </h2>
              <p className="t-h2 mt-5 max-w-[20ch] text-balance">
                Une entreprise de rénovation née à{' '}
                <span className="t-accent">
                  Schaerbeek en {BRAND.founded}.
                </span>
              </p>
            </Reveal>
            <Reveal as="p" delay={40} className="max-w-[54ch] text-[1rem] leading-relaxed text-ink/85 sm:text-[1.0625rem] lg:col-span-5">
              {HISTORY}
            </Reveal>
          </div>

          <ol className="mt-block grid grid-cols-2 gap-3 sm:gap-8 lg:grid-cols-3">
            {STORY.map((p, i) => (
              <Reveal as="li" key={p.when} delay={i * 40} className={cn('flex', i === 0 && 'col-span-2 lg:col-span-1')}>
                <figure
                  className={cn(
                    'relative isolate w-full overflow-hidden rounded-card bg-linen lg:aspect-[4/5]',
                    i === 0 ? 'aspect-[16/10]' : 'aspect-[3/4] sm:aspect-[4/3]'
                  )}
                >
                  <img
                    {...imageAttrs(p.src, i === 0 ? '(min-width: 1024px) 31vw, 100vw' : '(min-width: 1024px) 31vw, 50vw')}
                    alt=""
                    width={p.w}
                    height={p.h}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 h-full w-full object-cover"
                  />
                  <figcaption className="absolute bottom-0 left-0 max-w-full p-2.5 sm:p-5">
                    <span className={cn('card-label', i > 0 && 'max-sm:card-label-sm')}>
                      <span className="t-caps mb-1 block text-gilt">{p.when}</span>
                      {p.title}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Interlocutor source="about" story={false} />

      <Section tone="umber" aria-labelledby="why-title">
        <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <Photo
              src="/photos/plafonnage-chantier.webp"
              alt=""
              width={928}
              height={1152}
              ratio="aspect-[16/10] lg:aspect-[5/4]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading id="why-title" title="Pourquoi" accent="nous confier la maison." />
            </Reveal>
            <ul className="mt-block grid gap-2.5 sm:gap-3">
              {COMMITMENTS.map(({ icon: Icon, title, text }, i) => (
                <Reveal
                  as="li"
                  key={title}
                  delay={i * 40}
                  className="flex items-center gap-4 rounded-card bg-walnut/70 p-4 ring-1 ring-inset ring-ink/[0.08] sm:gap-5 sm:p-5"
                >
                  <span className="grid size-11 flex-none place-items-center rounded-full bg-gilt/[0.1] text-gilt ring-1 ring-inset ring-gilt/25 sm:size-12">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.125rem] leading-tight text-ink sm:text-[1.375rem]">{title}</h3>
                    <p className="mt-1 text-[0.875rem] leading-snug text-muted">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal as="dl" className="flex flex-wrap gap-x-12 gap-y-5 text-[0.9375rem]">
            <div>
              <dt className="t-caps text-muted">Siège</dt>
              <dd className="mt-1.5">
                {address.street}, {address.postalCode} {address.city}
              </dd>
            </div>
            <div>
              <dt className="t-caps text-muted">TVA</dt>
              <dd className="mt-1.5 tabular-nums">{BRAND.vat}</dd>
            </div>
            {/* TODO_VALIDATION : assurance RC professionnelle, à afficher une fois confirmée (docs/VERIFICATION.md). */}
          </Reveal>
        </Container>
      </Section>

      <CTASection source="about" />
    </>
  );
}
