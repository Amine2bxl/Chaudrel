import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import { Container, Section } from '@/components/ui';
import Zig, { ZIG, ZigPhoto } from '@/components/sections/Zig';
import { ClockIcon, QuoteIcon, ToolsIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { BRAND } from '@/data/site';
import { cn } from '@/lib/utils';

/* L'histoire en trois temps (D-054), en zigzag : uniquement des faits
   confirmés (année et lieu de fondation, métier d'origine, chantiers
   complets, intervenants coordonnés, siège et zone, un seul interlocuteur).
   Seule la maison en brique est un chantier Chaudrel ; les deux autres
   images sont des ambiances, jamais légendées comme un chantier (D-033). */
const STORY = [
  {
    id: 'story-title',
    title: (
      <>
        Une entreprise de rénovation née à <span className="t-accent">Schaerbeek en {BRAND.founded}.</span>
      </>
    ),
    sub: 'Au départ · Finitions intérieures',
    text: 'Notre métier d’origine, ce sont les finitions : sols, cloisons, plafonnage, peinture. Tout ce qui fait l’allure d’une pièce.',
    photo: { src: '/photos/chambre-enduit.webp', alt: '', w: 2880, h: 1620 },
  },
  {
    id: 'story-2',
    title: 'Puis la maison entière.',
    sub: 'Ensuite · Chantiers complets',
    text: 'Sont venus les chantiers complets : gros œuvre, techniques et finitions, de la façade au jardin. Nous coordonnons tous les intervenants du chantier.',
    photo: { src: '/photos/maison-brique.webp', alt: 'Grande maison en brique, allée neuve en asphalte et garages', w: 1000, h: 1333 },
    caption: 'Sur nos chantiers',
  },
  {
    id: 'story-3',
    title: 'Aujourd’hui, toute la Belgique.',
    sub: 'Aujourd’hui · Depuis Schaerbeek',
    text: 'Notre siège est à Schaerbeek ; nos chantiers vont dans toute la Belgique. Du premier rendez-vous à la remise des clés, vous n’avez qu’un interlocuteur.',
    photo: { src: '/photos/toits-bruxelles.webp', alt: '', w: 1408, h: 704 },
  },
];

/* Pourquoi nous : les engagements confirmés, rien d'autre. « Un seul
   interlocuteur » est déjà dit juste au-dessus (Interlocutor). */
const COMMITMENTS = [
  { icon: QuoteIcon, title: 'Devis gratuit', text: 'Sans engagement, visite comprise.' },
  { icon: ClockIcon, title: BRAND.promises.responseTime, text: 'À chaque demande.' },
  { icon: ToolsIcon, title: 'Poste par poste', text: 'Fourniture et pose séparées.' },
];

/**
 * Notre entreprise (D-054) : l'histoire en trois rangées en zigzag (texte à
 * gauche, photo à droite, puis l'inverse, puis de nouveau), Matteo (photo à
 * gauche), pourquoi nous confier la maison (photo à droite). Les photos
 * forment le grand zigzag, les textes le petit. Le siège et la TVA restent
 * au pied de page et dans la feuille Contact.
 */
export default function About() {
  return (
    <>
      <PageHero
        title="Notre entreprise"
        lead="Chaudrel rénove maisons et appartements dans toute la Belgique, depuis Schaerbeek. Du plan aux clés, vous parlez à une seule personne."
        cta="about"
      />

      {STORY.map((r, i) => {
        const flip = i % 2 === 1;
        return (
          <Zig
            key={r.id}
            flip={flip}
            labelledBy={r.id}
            visual={<ZigPhoto {...r.photo} caption={r.caption} end={!flip} sizes="(min-width: 1320px) 760px, (min-width: 1024px) 58vw, 100vw" />}
          >
            <h2 id={r.id} className={ZIG.title}>
              {r.title}
            </h2>
            <p className={cn(ZIG.sub, 'mt-3')}>{r.sub}</p>
            <p className={cn(ZIG.text, 'mt-4')}>{r.text}</p>
          </Zig>
        );
      })}

      <Interlocutor source="about" story={false} />

      <Section tone="umber" aria-labelledby="why-title">
        <Container className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
          <Reveal className="halo lg:order-last lg:col-span-7 lg:flex lg:justify-end">
            <div
              className="photo-cap overflow-hidden rounded-frame bg-linen"
              style={{ '--r': 928 / 1152, '--cap-h': '50svh', '--cap-h-lg': 'min(70svh, 38rem)' }}
            >
              <img
                {...imageAttrs('/photos/plafonnage-chantier.webp', '(min-width: 1024px) 34vw, 80vw')}
                alt=""
                width={928}
                height={1152}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="why-title" className={ZIG.title}>
                Pourquoi <span className="t-accent">nous confier la maison.</span>
              </h2>
            </Reveal>
            <ul className="mt-7 grid gap-2.5 sm:gap-3">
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

      <CTASection source="about" />
    </>
  );
}
