import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowGlyph, Button, Container, Figure, PhotoSlot, Section, SectionHead, TextLink } from '@/components/ui';
import House3D, { CAMERAS, SERVICE_CAMERA, SERVICE_PARTS } from '@/components/sections/House3D';
import BeforeAfter, { BEFORE_AFTER_PAIRS, BeforeAfterSlot } from '@/components/sections/BeforeAfter';
import { BelgiumMap } from '@/components/sections/BelgiumCoverage';
import Testimonials from '@/components/sections/Testimonials';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { SERVICES } from '@/data/services';
import { METHOD } from '@/data/method';
import { getProject } from '@/data/projects';
import { cn } from '@/lib/utils';

/* La photo du hero : la plus nette des vraies photos (DD-04). */
const HERO = {
  src: '/photos/maison-brique.webp',
  alt: 'Grande maison en brique rouge, allée neuve en asphalte devant les garages',
  w: 1000,
  h: 1333,
  project: 'abords-et-garages',
};

/* Trois chantiers pour l'accueil, sans reprendre la photo du hero. */
const SHOWCASE = ['toitures-et-volumes', 'facades-enduites', 'portes-d-entree'].map(getProject).filter(Boolean);

export default function Home() {
  return (
    <>
      <Hero />
      <Signature />
      <Trades />
      <Showcase />
      <Testimonials />
      <BeforeAfterBand />
      <MethodBand />
      <AboutBand />
    </>
  );
}

/* ---------- 1. Hero ----------
   Texte à gauche, vraie photo verticale à droite jusqu'au bord de l'écran ;
   sur mobile, la photo d'abord. La photo s'ouvre depuis son bord gauche au
   chargement, comme la porte du logo sur ses gonds. */
function Hero() {
  return (
    <section className="relative pt-[var(--nav-h)]">
      <div className="mx-auto grid w-full max-w-page lg:min-h-[calc(100svh-var(--nav-h))] lg:grid-cols-12 lg:pl-12">
        <div className="order-2 flex flex-col justify-center px-5 pb-14 pt-10 sm:px-8 lg:order-1 lg:col-span-6 lg:px-0 lg:py-16 lg:pr-12">
          <h1 className="t-display enter-rise max-w-[13ch]" style={{ '--d': '120ms' }}>
            Rénover votre maison, de la toiture aux finitions.
          </h1>
          <p className="t-lead enter-rise mt-7 max-w-[48ch] text-ink/75" style={{ '--d': '220ms' }}>
            Chaudrel Rénovation mène des rénovations complètes et intervient métier par métier : toiture, façade,
            finitions intérieures, aménagement extérieur, piscine. Depuis Schaerbeek, partout en Belgique.
          </p>
          <div data-page-cta className="enter-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ '--d': '300ms' }}>
            <Button to="/devis" size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero' })}>
              Demander un devis
            </Button>
            <Button to="/realisations" variant="soft" size="lg">
              Voir nos réalisations
            </Button>
          </div>
          <ul className="enter-rise mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/12 pt-6" style={{ '--d': '380ms' }}>
            {[BRAND.promises.quote, 'Partout en Belgique', `Entreprise fondée en ${BRAND.founded}`].map((t) => (
              <li key={t} className="t-small flex items-center gap-2.5 text-ink/70">
                <span aria-hidden="true" className="h-px w-4 bg-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative order-1 lg:order-2 lg:col-span-6 lg:-mr-[max(0px,calc((100vw-1320px)/2))]">
          <div className="enter-door relative aspect-[4/5] max-h-[68svh] w-full overflow-hidden bg-sand sm:max-h-none sm:aspect-[16/11] lg:absolute lg:inset-0 lg:aspect-auto">
            <img
              {...imageAttrs(HERO.src, '(min-width: 1024px) 50vw, 100vw')}
              alt={HERO.alt}
              width={HERO.w}
              height={HERO.h}
              fetchpriority="high"
              decoding="sync"
              className="h-full w-full object-cover"
              style={{ objectPosition: '50% 62%' }}
            />
          </div>
          <figcaption className="t-caption absolute bottom-0 right-0 z-10 hidden max-w-[24rem] bg-cream/90 px-5 py-3 text-ink/75 lg:block">
            Réalisation : allée neuve et abords d’une maison en brique.{' '}
            <Link to={`/realisations/${HERO.project}`} className="link-under text-ink">
              Voir le chantier
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 2. Signature ----------
   Papier crème : la position de l'entreprise en une phrase, puis ce qui la
   rend concrète, en trois colonnes à filets. */
const PILLARS = [
  {
    title: 'Plusieurs métiers, un seul chantier',
    text: 'Toiture, façade, intérieur, extérieurs : les métiers se suivent dans le bon ordre, sans que vous ayez à les coordonner.',
  },
  {
    title: 'Un devis que l’on peut lire',
    text: 'Poste par poste, avec ce qui est compris et ce qui ne l’est pas. Gratuit, et sans engagement.',
  },
  {
    title: 'Les responsables en direct',
    text: `Vous échangez avec les responsables de l’entreprise, ${BRAND.team.map((t) => t.name).join(', ').replace(/, ([^,]*)$/, ' et $1')}, de la visite à la livraison.`,
  },
];

function Signature() {
  return (
    <Section tone="paper">
      <Container>
        <Reveal>
          <h2 className="t-h2 max-w-[24ch]">
            Une maison se rénove d’un seul tenant : de la structure à la dernière couche de peinture, chaque métier
            prépare le suivant.
          </h2>
        </Reveal>
        <div className="mt-block grid gap-10 sm:grid-cols-3 sm:gap-8">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="border-t border-ink/20 pt-6">
              <h3 className="t-h4">{p.title}</h3>
              <p className="t-small mt-3 max-w-[38ch] text-ink/75">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ---------- 3. Nos métiers ----------
   Index des six métiers ; survoler une ligne tourne la maquette vers la
   partie qu'il touche. Le lien mène à l'explorateur 3D de /services. */
function Trades() {
  const [active, setActive] = useState(null);
  const cam = CAMERAS[active ? SERVICE_CAMERA[active] : 'maison'];
  const lit = new Set(active ? SERVICE_PARTS[active] : []);

  return (
    <Section>
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)]">
            <Reveal>
              <h2 className="t-h2 max-w-[14ch]">Six métiers, une même maison.</h2>
              <p className="t-body mt-5 max-w-[40ch] text-ink/75">
                Chaque métier touche une partie de la maison. Survolez-les pour la voir sur la maquette, ou explorez-la
                en détail.
              </p>
              <TextLink to="/services" className="mt-6">
                Explorer la maison en 3D
              </TextLink>
            </Reveal>
            <Reveal from="fade" delay={120} className="mt-10 hidden lg:block">
              <House3D live lit={lit} camera={cam} />
            </Reveal>
          </div>
        </div>

        <ul className="border-t border-ink/12 lg:col-span-7" onMouseLeave={() => setActive(null)}>
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 50} className="border-b border-ink/12">
              <Link
                to={`/services/${s.slug}`}
                onMouseEnter={() => setActive(s.slug)}
                onFocus={() => setActive(s.slug)}
                onClick={() => track(EVENTS.SERVICE_VIEW, { service: s.slug, source: 'home_index' })}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 sm:py-8"
              >
                <span>
                  <span
                    className={cn(
                      't-h3 block transition-colors duration-300',
                      active === s.slug ? 'text-gold-light' : 'text-ink'
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="t-small mt-2 block max-w-[46ch] text-ink/65">{s.excerpt}</span>
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-inset ring-ink/15 transition-[background-color,box-shadow] duration-300 group-hover:bg-[color:var(--c-action)] group-hover:ring-transparent">
                  <ArrowGlyph className="text-ink/70 transition-colors group-hover:text-white" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ---------- 4. Nos réalisations ----------
   Mosaïque asymétrique : un grand chantier, deux plus petits ; légendes
   factuelles sous chaque photo. */
function Showcase() {
  const [lead, ...rest] = SHOWCASE;
  return (
    <Section className="pt-0">
      <Container>
        <div className="border-t border-ink/12 pt-section">
          <SectionHead
            title="Des chantiers, pas des promesses."
            intro="Toitures, façades, châssis, abords : des photos de chantiers que nous avons réalisés, décrites pour ce qu’elles montrent."
            aside={<TextLink to="/realisations">Toutes les réalisations</TextLink>}
          />
          <div className="mt-block grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:grid-rows-2">
            <ProjectTile p={lead} className="lg:col-span-7 lg:row-span-2" ratio="aspect-[4/3] lg:aspect-auto lg:h-full" big />
            {rest.map((p) => (
              <ProjectTile key={p.slug} p={p} className="lg:col-span-5" ratio="aspect-[16/10]" />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function ProjectTile({ p, className, ratio, big }) {
  return (
    <Link
      to={`/realisations/${p.slug}`}
      onClick={() => track(EVENTS.PROJECT_VIEW, { project: p.slug, source: 'home' })}
      className={cn('group flex flex-col', className)}
    >
      <Figure
        src={p.cover.src}
        alt={p.cover.alt}
        w={p.cover.w}
        h={p.cover.h}
        position={p.cover.position}
        ratio={ratio}
        sizes={big ? '(min-width: 1024px) 56vw, 100vw' : '(min-width: 1024px) 40vw, 100vw'}
        className="flex flex-1 flex-col [&>div]:flex-1"
        frameClassName="[&>img]:transition-transform [&>img]:duration-700 [&>img]:ease-soft group-hover:[&>img]:scale-[1.03]"
      />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className={cn(big ? 't-h3' : 't-h4')}>{p.title}</h3>
        <span className="t-caption flex-none text-ink/55">{p.type}</span>
      </div>
    </Link>
  );
}

/* ---------- 5. Avant / après ----------
   Seulement avec une paire prise du même point de vue ; sinon, l'emplacement
   identifié (PENDING.showPlaceholders), sinon rien. */
function BeforeAfterBand() {
  const pair = BEFORE_AFTER_PAIRS[0];
  const slot = !pair && <BeforeAfterSlot className="mt-block" />;
  if (!pair && !slot) return null;
  return (
    <Section tone="deep">
      <Container>
        <SectionHead
          title="Avant, après."
          intro={`Le même lieu, photographié du même endroit avant et après nos travaux.${pair ? ' Faites glisser pour comparer.' : ''}`}
          aside={pair && <TextLink to={`/realisations/${pair.project.slug}`}>Voir le chantier</TextLink>}
        />
        {pair ? <BeforeAfter before={pair.before} after={pair.after} className="mt-block" /> : slot}
      </Container>
    </Section>
  );
}

/* ---------- 6. Notre méthode ---------- */
function MethodBand() {
  return (
    <Section tone="paper">
      <Container>
        <SectionHead
          title="Quatre étapes, de la visite à la livraison."
          aside={<TextLink to="/methode">Notre méthode en détail</TextLink>}
        />
        <ol className="mt-block grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {METHOD.map((m, i) => (
            <Reveal as="li" key={m.n} delay={i * 80} className="relative border-t border-ink/25 pt-6">
              <span aria-hidden="true" className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-gold" />
              <span className="t-num block text-[1.75rem] font-light leading-none text-gold-light">{m.n}</span>
              <h3 className="t-h4 mt-3">{m.title}</h3>
              <p className="t-small mt-2 max-w-[32ch] text-ink/75">{m.short}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/* ---------- 7. À propos + zone ----------
   Qui nous sommes (les trois responsables) et où nous intervenons, dans la
   même section : la carte sert le propos, elle n'en fait pas un de plus. */
function AboutBand() {
  return (
    <Section>
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-6">
          <Reveal>
            <h2 className="t-h2 max-w-[19ch]">Une entreprise de Schaerbeek, sur les chantiers de toute la Belgique.</h2>
            <p className="t-body mt-6 max-w-[52ch] text-ink/75">
              Chaudrel Rénovation est installée rue Henri Stacquet, à Schaerbeek, depuis {BRAND.founded}. Entreprise
              familiale, elle suit ses chantiers avec ses responsables : vous savez à qui vous parlez, de la première visite
              à la livraison.
            </p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-3 gap-4">
            {BRAND.team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 80}>
                {m.portrait ? (
                  <Figure src={m.portrait} alt={`Portrait de ${m.name}`} ratio="aspect-[4/5]" sizes="15vw" />
                ) : (
                  <PhotoSlot ratio="aspect-[4/5]" compact subject={`Portrait de ${m.name}`}>
                    <span className="font-display text-[2.2rem] leading-none text-ink/50">{m.name[0]}</span>
                  </PhotoSlot>
                )}
                <p className="t-h4 mt-3">{m.name}</p>
                {m.role && <p className="t-caption text-ink/60">{m.role}</p>}
              </Reveal>
            ))}
          </ul>
          <TextLink to="/a-propos" className="mt-8">
            Qui nous sommes
          </TextLink>
        </div>
        <figure className="lg:col-span-5 lg:col-start-8">
          <BelgiumMap className="mx-auto max-w-[30rem]" />
          <figcaption className="t-small mt-5 text-center text-ink/65">
            Siège à Schaerbeek · chantiers à Bruxelles, en Flandre et en Wallonie.
          </figcaption>
        </figure>
      </Container>
    </Section>
  );
}
