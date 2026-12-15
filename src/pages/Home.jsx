import Hero from '@/components/sections/Hero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import TradesPanels from '@/components/sections/TradesPanels';
import BeforeAfter from '@/components/sections/BeforeAfter';
import WallLayers from '@/components/sections/WallLayers';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import ProjectCard from '@/components/ui/ProjectCard';
import { Container, Section, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { BRAND } from '@/data/site';
import { getProject, PROJECTS } from '@/data/projects';
import { METHOD } from '@/data/method';
import { TESTIMONIALS_VALIDATED } from '@/data/testimonials';
import Testimonials from '@/components/sections/Testimonials';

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

/* ---------- 2. Signature : quatre faits validés ---------- */

const FACTS = [
  { title: `Depuis ${BRAND.founded}`, text: 'Né à Schaerbeek.' },
  { title: 'Un seul interlocuteur', text: `${BRAND.founders[0].name}, du plan aux clés.` },
  { title: 'Devis détaillé', text: 'Poste par poste, gratuit.' },
  { title: BRAND.promises.responseTime, text: 'À chaque demande.' },
];

/* Une bande terre, quatre faits : pas de filets, pas de colonnes à lire. */
function WhyChaudrel() {
  return (
    <Section aria-labelledby="why-title">
      <Container>
        <h2 id="why-title" className="sr-only">
          Pourquoi Chaudrel
        </h2>
        <Reveal
          as="ul"
          className="grid grid-cols-2 gap-x-5 gap-y-6 rounded-frame bg-umber/70 px-5 py-6 ring-1 ring-inset ring-ink/[0.06] sm:px-8 sm:py-8 lg:grid-cols-4 lg:gap-x-10"
        >
          {FACTS.map((f) => (
            <li key={f.title}>
              <h3 className="t-h4 text-ink">{f.title}</h3>
              <p className="mt-1 text-[0.875rem] leading-snug text-muted">{f.text}</p>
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

/* ---------- 6. Méthode : quatre cartes sur la bande terre ---------- */

function MethodMoment() {
  return (
    <Section tone="umber" aria-labelledby="method-title">
      <Container>
        <Reveal>
          <SectionHeading title="Quatre étapes," accent="du plan aux clés." id="method-title">
            <TextLink to="/methode">Notre méthode</TextLink>
          </SectionHeading>
        </Reveal>

        {/* Téléphone : une rangée qui défile, une carte et demie visible. */}
        <ol className="-mx-gutter mt-block flex snap-x snap-mandatory scroll-px-gutter gap-3 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {METHOD.map((step, i) => (
            <Reveal
              as="li"
              key={step.n}
              delay={i * 40}
              className="flex w-[64%] flex-none snap-start flex-col rounded-card bg-ivory/45 p-5 ring-1 ring-inset ring-ink/[0.06] sm:w-auto sm:p-6"
            >
              <span aria-hidden="true" className="font-display text-[2.25rem] leading-none text-gilt/90">
                {step.n}
              </span>
              <h3 className="t-h4 mt-8 text-ink">{step.title}</h3>
              <p className="mt-1 text-[0.875rem] leading-snug text-muted">{step.short}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/* ---------- 7. Zone d'intervention : la carte de Belgique ---------- */

function Coverage() {
  return (
    <Section aria-labelledby="coverage-title">
      <Container>
        <BelgiumCoverage compact titleId="coverage-title" />
      </Container>
    </Section>
  );
}
