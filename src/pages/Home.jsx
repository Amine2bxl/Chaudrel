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
import { getProject, PROJECTS } from '@/data/projects';
import { faqsById } from '@/data/faqs';
import { TESTIMONIALS_VALIDATED } from '@/data/testimonials';
import Testimonials from '@/components/sections/Testimonials';

/**
 * Ordre de référence (demandes client du 2026-12-15) : hero (ses quatre
 * faits dans la carte finale, D-053), métiers, réalisations, avant / après, matériaux (le mur éclaté), méthode,
 * zone d'intervention (la Belgique), Matteo, devis.
 */
export default function Home() {
  return (
    <>
      <Hero />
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

/* ---------- 3. Nos métiers : neuf panneaux photo (repris de la PR 9) ---------- */

function Trades() {
  return (
    <Section className="seam">
      <Container>
        <SectionHeading title="Du sol au toit," accent="jusqu’au jardin.">
          <TextLink to="/services">Tous les métiers</TextLink>
        </SectionHeading>
        <div className="mt-block">
          <TradesPanels />
        </div>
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
    <Section className="seam">
      <Container>
        <SectionHeading title="Des chantiers," accent="pas des promesses.">
          <TextLink to="/realisations">Toutes les réalisations</TextLink>
        </SectionHeading>

        <div className="mt-block grid gap-4 lg:grid-cols-2 lg:gap-6">
          <div className="flex">
            <ProjectCard
              project={big}
              ratio="aspect-[4/3] lg:aspect-square"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="w-full"
            />
          </div>
          {/* Téléphone : les deux autres côte à côte, pas l'un sous l'autre. */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:grid-rows-2 lg:gap-6">
            {right.map(({ project }) => (
              <div key={project.slug} className="flex">
                <ProjectCard
                  project={project}
                  fill
                  small
                  ratio="aspect-[4/5] sm:aspect-[4/3]"
                  sizes="(min-width: 1024px) 46vw, 50vw"
                  className="w-full"
                />
              </div>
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
        <SectionHeading title="Avant," accent="après.">
          <TextLink to={`/realisations/${project.slug}`}>{project.title}</TextLink>
        </SectionHeading>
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
        <SectionHeading title="Quatre étapes," accent="du plan aux clés." id="method-title" />
        {/* Seul moment de l'accueil qui entre au défilement (avec le mur et la carte). */}
        <Reveal className="mt-block">
          <MethodSteps className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5" />
        </Reveal>

        <div className="mt-section grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h3 className="t-h3">Trois questions</h3>
            <TextLink to="/faq" className="mt-4">
              Toutes les questions
            </TextLink>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqsById('deroulement', 'duree', 'habiter')} />
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- 7. Zone d'intervention : la carte de Belgique ---------- */

function Coverage() {
  return (
    <Section aria-labelledby="coverage-title" className="seam">
      <Container>
        <BelgiumCoverage titleId="coverage-title" />
      </Container>
    </Section>
  );
}
