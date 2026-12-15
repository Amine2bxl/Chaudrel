import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import { Container, Section, SectionHeading } from '@/components/ui';
import PhotoStrip from '@/components/ui/PhotoStrip';
import { ClockIcon, QuoteIcon, ToolsIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { BRAND } from '@/data/site';

/* L'histoire, en un paragraphe : uniquement des faits confirmés (année et
   lieu de fondation, métier d'origine, chantiers complets, siège et zone,
   un seul interlocuteur). Aucun chiffre ni jalon de plus. */
const HISTORY =
  'Au départ, les finitions intérieures : c’est notre métier d’origine. Puis sont venus les chantiers complets, la maison entière, de la façade au jardin. Notre siège est à Schaerbeek ; nos chantiers, eux, vont dans toute la Belgique. Du premier rendez-vous à la remise des clés, vous n’avez qu’un interlocuteur.';

/* Le même récit en trois images, à leur vrai format. Seule la maison en
   brique est un chantier Chaudrel ; les deux autres sont des ambiances,
   jamais légendées comme un chantier (D-033). */
const STORY = [
  { src: '/photos/chambre-enduit.webp', alt: '', w: 2880, h: 1620 },
  { src: '/photos/maison-brique.webp', alt: '', w: 1000, h: 1333 },
  { src: '/photos/toits-bruxelles.webp', alt: '', w: 1408, h: 704 },
];

/* Pourquoi nous : les engagements confirmés, rien d'autre. « Un seul
   interlocuteur » est déjà dit juste au-dessus (Interlocutor). */
const COMMITMENTS = [
  { icon: QuoteIcon, title: 'Devis gratuit', text: 'Sans engagement, visite comprise.' },
  { icon: ClockIcon, title: BRAND.promises.responseTime, text: 'À chaque demande.' },
  { icon: ToolsIcon, title: 'Poste par poste', text: 'Fourniture et pose séparées.' },
];

/**
 * Notre entreprise (D-053) : trois blocs en zigzag. L'histoire (texte à
 * gauche, photos à droite), Matteo (photo à gauche), pourquoi nous confier
 * la maison (texte à gauche, photo à droite). Sur téléphone, la photo vient
 * avant le texte : la page s'ouvre sur des images.
 */
export default function About() {
  const { address } = BRAND;
  return (
    <>
      <PageHero
        title="Notre entreprise"
        aside={
          <h2 id="story-title" className="t-sub">
            Notre histoire
          </h2>
        }
      />

      <section aria-labelledby="story-title" className="sec pb-section">
        <Container className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
          <Reveal className="halo lg:order-last lg:col-span-7">
            <PhotoStrip photos={STORY} lead="always" maxH={60} sizes="(min-width: 1024px) 50vw, 100vw" />
          </Reveal>
          <Reveal delay={40} className="lg:col-span-5">
            <p className="t-h2 max-w-[18ch] text-balance">
              Une entreprise de rénovation née à <span className="t-accent">Schaerbeek en {BRAND.founded}.</span>
            </p>
            <p className="mt-6 max-w-[52ch] text-[1rem] leading-relaxed text-ink/85 sm:text-[1.0625rem]">{HISTORY}</p>
          </Reveal>
        </Container>
      </section>

      <Interlocutor source="about" story={false} />

      <Section tone="umber" aria-labelledby="why-title">
        <Container className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
          <Reveal className="halo lg:order-last lg:col-span-5 lg:flex lg:justify-end">
            <div
              className="photo-cap overflow-hidden rounded-card bg-linen"
              style={{ '--r': 928 / 1152, '--cap-h': '46svh', '--cap-h-lg': 'min(62svh, 32rem)' }}
            >
              <img
                {...imageAttrs('/photos/plafonnage-chantier.webp', '(min-width: 1024px) 30vw, 80vw')}
                alt=""
                width={928}
                height={1152}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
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
                    <h3 className="t-h3 text-ink">{title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{text}</p>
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
