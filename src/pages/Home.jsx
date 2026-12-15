import Hero from '@/components/sections/Hero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import TradesPanels from '@/components/sections/TradesPanels';
import BeforeAfter from '@/components/sections/BeforeAfter';
import WallLayers from '@/components/sections/WallLayers';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import MethodSteps from '@/components/sections/MethodSteps';
import FaqAccordion from '@/components/sections/FaqAccordion';
import ProjectCard from '@/components/ui/ProjectCard';
import { Container, Section, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { BRAND } from '@/data/site';
import { getProject, PROJECTS } from '@/data/projects';
import { faqsById } from '@/data/faqs';
import { TESTIMONIALS_VALIDATED } from '@/data/testimonials';
import Testimonials from '@/components/sections/Testimonials';
import { CalendarIcon, ClockIcon, PersonIcon, QuoteIcon } from '@/components/ui/BrandIcons';

/**
 * Ordre de référence (demandes client du 2026-12-15) : hero, signature,
 * métiers, réalisations, avant / après, matériaux (le mur éclaté), méthode,
 * zone d'intervention (la Belgique), Matteo, devis.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <WhyChaudrel />
      <Trades />
      <FeaturedProjects />
      <BeforeAfterMoment />
      <WallLayers />
      <MethodMoment />
      <Coverage />
      <Interlocutor source="home" />
      {TESTIMONIALS_VALIDATED && <Testimonials />}
      <CTASection source="home" />
    </>
  );
}

/* ---------- 2. Pourquoi nous : quatre badges, un fait chacun ---------- */

const FACTS = [
  { icon: CalendarIcon, title: `Depuis ${BRAND.founded}` },
  { icon: PersonIcon, title: 'Un seul interlocuteur' },
  { icon: QuoteIcon, title: 'Devis poste par poste' },
  { icon: ClockIcon, title: BRAND.promises.responseTime },
];

/* D-051 : quatre badges de même taille, une icône et quelques mots, rien à lire de plus. */
function WhyChaudrel() {
  return (
    <Section aria-labelledby="why-title" className="!pt-8 sm:!pt-12">
      <Container>
        <h2 id="why-title" className="sr-only">
          Pourquoi Chaudrel
        </h2>
        <Reveal as="ul" className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {FACTS.map(({ icon: Icon, title }) => (
            <li
              key={title}
              className="flex min-h-[8.5rem] flex-col justify-between gap-5 rounded-card bg-umber/60 p-4 ring-1 ring-inset ring-ink/[0.07] sm:p-6 lg:min-h-0 lg:flex-row lg:items-center lg:justify-start lg:gap-4 lg:px-5 lg:py-6"
            >
              <span className="grid size-11 place-items-center rounded-full bg-gilt/[0.1] text-gilt ring-1 ring-inset ring-gilt/25 sm:size-12">
                <Icon className="size-5" />
              </span>
              <h3 className="text-balance font-display text-[1.0625rem] leading-tight text-ink sm:text-[1.375rem]">{title}</h3>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/* ---------- 3. Nos métiers : neuf panneaux photo (repris de la PR 9) ---------- */

function Trades() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading title="Du sol au toit," accent="jusqu’au jardin.">
            <TextLink to="/services">Tous les métiers</TextLink>
          </SectionHeading>
        </Reveal>
        <Reveal className="mt-block">
          <TradesPanels />
        </Reveal>
      </Container>
    </Section>
  );
}

/* ---------- 4. Réalisations : un grand, deux moyens ---------- */

function FeaturedProjects() {
  const big = getProject('abords-et-garages');
  const right = [
    { project: getProject('facades-enduites') },
    { project: getProject('toitures-et-volumes') },
  ];

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading title="Des chantiers," accent="pas des promesses.">
            <TextLink to="/realisations">Toutes les réalisations</TextLink>
          </SectionHeading>
        </Reveal>

        <div className="mt-block grid gap-4 lg:grid-cols-2 lg:gap-6">
          <Reveal className="flex">
            <ProjectCard
              project={big}
              ratio="aspect-[4/3] lg:aspect-square"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="w-full"
            />
          </Reveal>
          {/* Téléphone : les deux autres côte à côte, pas l'un sous l'autre. */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:grid-rows-2 lg:gap-6">
            {right.map(({ project }, i) => (
              <Reveal key={project.slug} delay={(i + 1) * 40} className="flex">
                <ProjectCard
                  project={project}
                  fill
                  small
                  ratio="aspect-[4/5] sm:aspect-[4/3]"
                  sizes="(min-width: 1024px) 46vw, 50vw"
                  className="w-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- 5. Avant / après ----------
   Seulement avec deux photos prises du même point de vue (`beforeAfter` dans
   projects.js). Aucune paire ne l'est aujourd'hui : la section reste absente. */

function BeforeAfterMoment() {
  const project = PROJECTS.find((p) => p.beforeAfter);
  if (!project) return null;
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading title="Avant," accent="après.">
            <TextLink to={`/realisations/${project.slug}`}>{project.title}</TextLink>
          </SectionHeading>
        </Reveal>
        <BeforeAfter
          before={project.beforeAfter.before}
          after={project.beforeAfter.after}
          label={project.title}
          ratio="aspect-[3/2]"
          className="mt-block"
        />
      </Container>
    </Section>
  );
}

/* ---------- 6. Méthode : la page /methode reprise telle quelle (D-052) ---------- */

function MethodMoment() {
  return (
    <Section tone="umber" id="methode" aria-labelledby="method-title">
      <Container>
        <Reveal>
          <SectionHeading title="Quatre étapes," accent="du plan aux clés." id="method-title" />
        </Reveal>
        <MethodSteps className="mt-block grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5" />

        <div className="mt-section grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h3 className="t-h3">Trois questions</h3>
            <TextLink to="/faq" className="mt-4">
              Toutes les questions
            </TextLink>
          </Reveal>
          <Reveal delay={40} className="lg:col-span-8">
            <FaqAccordion items={faqsById('deroulement', 'duree', 'habiter')} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- 7. Zone d'intervention : la carte de Belgique ---------- */

function Coverage() {
  return (
    <Section aria-labelledby="coverage-title">
      <Container>
        <BelgiumCoverage titleId="coverage-title" />
      </Container>
    </Section>
  );
}
