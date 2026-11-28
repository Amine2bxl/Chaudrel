import { useState } from 'react';
import Hero from '@/components/sections/Hero';
import FactsBand from '@/components/sections/FactsBand';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
import ProcessStairs from '@/components/sections/ProcessStairs';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import BeforeAfter, { BEFORE_AFTER_PAIRS } from '@/components/sections/BeforeAfter';
import Testimonials from '@/components/sections/Testimonials';
import House3D, { CAMERAS, SERVICE_CAMERA, SERVICE_PARTS } from '@/components/sections/House3D';
import { Container, Panel, Section, SectionHeading, TextLink } from '@/components/ui';
import { imageAttrs, SIZES } from '@/lib/image';
import { Chip, FounderRows, Row } from '@/components/layout/ContactList';
import { HouseIcon, KeyIcon, PersonIcon, QuoteDocIcon, SERVICE_ICONS } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { PROJECTS } from '@/data/projects';
import { SERVICES } from '@/data/services';
import { cn } from '@/lib/utils';

const featured = PROJECTS.filter((p) => p.featured);

/**
 * L'accueil, dans l'identité de la PR #7 (D-030) : la porte du logo qui
 * s'ouvre, les faits sur leur plaque de verre, puis une seule matière pour
 * tout le corps, la carte de verre. La structure vient de la refonte :
 *   1. qui sont-ils ?            → la porte, la promesse, quatre faits
 *   2. est-ce bien fait ?        → les chantiers (et l'avant / après s'il existe)
 *   3. font-ils mon métier ?     → les six métiers sur la maquette
 *   4. comment travaillent-ils ? → la façon de faire, les quatre étapes
 *   5. qui et où ?               → les responsables, la zone
 *   → le devis (bandeau du pied de page).
 */
export default function Home() {
  const pair = BEFORE_AFTER_PAIRS[0];
  return (
    <>
      <Hero />
      <FactsBand />

      <ProjectCarousel
        projects={featured}
        title="Des chantiers, pas des promesses."
        link={{ label: 'Toutes les réalisations', to: '/realisations' }}
      />

      {/* Une comparaison n'apparaît que pour une vraie paire, prise du même point de vue. */}
      {pair && (
        <Section>
          <Container>
            <SectionHeading title="Glissez la porte : avant, après." />
            <BeforeAfter className="mt-block" before={pair.before} after={pair.after} />
          </Container>
        </Section>
      )}

      <Trades />
      <Testimonials />
      <Approach />

      <Section>
        <Container>
          <SectionHeading title="Quatre étapes, de la visite à la livraison.">
            <TextLink to="/methode" className="flex-none">
              Notre méthode
            </TextLink>
          </SectionHeading>
          <ProcessStairs className="mt-block" />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="De Schaerbeek à toute la Belgique." />
          <BelgiumCoverage className="mt-block" />
        </Container>
      </Section>

      <Team />
    </>
  );
}

/**
 * Les six métiers sur la maquette : la carte de verre de « Chaque chantier,
 * sur la maquette » (PR #7). Survoler ou parcourir un métier tourne la
 * maison vers la partie qu'il touche ; la rangée mène à sa page.
 */
function Trades() {
  const [active, setActive] = useState(null);
  const cam = CAMERAS[active ? SERVICE_CAMERA[active] : 'maison'];
  const lit = new Set(active ? SERVICE_PARTS[active] : []);

  return (
    <Section className="relative isolate">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(40%_50%_at_66%_60%,rgb(var(--c-gold-rgb)/0.22),transparent),radial-gradient(26%_40%_at_24%_58%,rgb(var(--c-gold-light-rgb)/0.1),transparent)]"
      />
      <Container>
        <SectionHeading title="Six métiers, une même maison.">
          <TextLink to="/services" className="flex-none">
            Explorer la maison en 3D
          </TextLink>
        </SectionHeading>
        <Reveal className="mt-block">
          <Panel pad="p-3 sm:p-4" className="grid gap-4 lg:grid-cols-12">
            <House3D live lit={lit} camera={cam} className="lg:col-span-7 lg:[--h3-ratio:auto]" />
            <ul className="grid content-start gap-2 p-1 sm:p-2 lg:col-span-5" onMouseLeave={() => setActive(null)}>
              {SERVICES.map((s) => (
                <li key={s.slug} onMouseEnter={() => setActive(s.slug)} onFocus={() => setActive(s.slug)}>
                  <Row
                    to={`/services/${s.slug}`}
                    icon={SERVICE_ICONS[s.slug] || HouseIcon}
                    label={s.title}
                    hint={s.excerpt}
                    onClick={() => track(EVENTS.SERVICE_VIEW, { service: s.slug, source: 'home_house' })}
                    className={cn(active === s.slug && '!border-gold/60 !bg-gold/[0.12]')}
                  />
                </li>
              ))}
            </ul>
          </Panel>
        </Reveal>
      </Container>
    </Section>
  );
}

/* Ce qui distingue la façon de travailler : des pratiques, pas des promesses. */
const PILLARS = [
  {
    icon: HouseIcon,
    title: 'Plusieurs métiers, un seul chantier',
    text: 'Toiture, façade, intérieur, extérieurs : les métiers se suivent dans le bon ordre, coordonnés par la même entreprise.',
  },
  {
    icon: QuoteDocIcon,
    title: 'Un devis que l’on peut lire',
    text: 'Poste par poste, avec ce qui est compris et ce qui ne l’est pas. Gratuit, et sans engagement.',
  },
  {
    icon: PersonIcon,
    title: 'Les responsables en direct',
    text: 'Vous échangez avec les responsables de l’entreprise, de la visite à la livraison.',
  },
];

function Approach() {
  return (
    <Section>
      <Container>
        <SectionHeading title="Une maison se rénove comme un tout." />
        <Reveal className="mt-block">
          <Panel className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {PILLARS.map((p) => (
              <div key={p.title} className="flex items-start gap-4">
                <Chip icon={p.icon} accent />
                <div>
                  <h3 className="font-display text-[1.35rem] leading-tight text-ink">{p.title}</h3>
                  <p className="t-small mt-2 text-ink/70">{p.text}</p>
                </div>
              </div>
            ))}
          </Panel>
        </Reveal>
      </Container>
    </Section>
  );
}

/**
 * Les responsables, comme les « fondateurs » de la PR #7 : un chantier livré
 * à gauche, les lignes directes à droite. Prénoms seulement (D-027) ; leurs
 * portraits à venir sont sur la page À propos.
 */
function Team() {
  return (
    <Section>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal from="veil" className="aspect-[4/5] overflow-hidden rounded-[28px] bg-sand lg:col-span-5">
          <div className="h-full w-full overflow-hidden">
            <img
              {...imageAttrs('/photos/maison-brique.webp', SIZES.half)}
              alt="Grande maison en brique, allée neuve en asphalte et garages"
              width="1000"
              height="1333"
              loading="lazy"
              decoding="async"
              className="parallax h-full w-full object-cover"
            />
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          <SectionHeading title="Une entreprise familiale, joignable en direct." />
          <Reveal delay={100} className="mt-block">
            <Panel>
              <FounderRows source="home_team" />
              <Row
                to="/a-propos"
                icon={KeyIcon}
                label="Qui sommes-nous"
                hint={BRAND.team.map((m) => m.name).join(', ')}
                className="mt-2.5"
              />
            </Panel>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
