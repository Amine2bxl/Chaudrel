import Hero from '@/components/sections/Hero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import TradesPanels from '@/components/sections/TradesPanels';
import BeforeAfter from '@/components/sections/BeforeAfter';
import ProjectCard from '@/components/ui/ProjectCard';
import { Container, Section, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { BRAND } from '@/data/site';
import { getProject, PROJECTS } from '@/data/projects';
import { METHOD } from '@/data/method';
import { TESTIMONIALS_VALIDATED } from '@/data/testimonials';
import Testimonials from '@/components/sections/Testimonials';

/**
 * Ordre de référence (demande client du 2026-12-15) : hero, signature,
 * métiers, réalisations, avant / après, méthode, à propos, devis.
 * Les matériaux gardent leur page (/materiaux) ; ils ne sont plus ici.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <WhyChaudrel />
      <Trades />
      <FeaturedProjects />
      <BeforeAfterMoment />
      <MethodMoment />
      <Interlocutor source="home" />
      {TESTIMONIALS_VALIDATED && <Testimonials />}
      <CTASection source="home" />
    </>
  );
}

/* ---------- 2. Signature : quatre faits validés ---------- */

const FACTS = [
  { title: `Depuis ${BRAND.founded}`, text: 'Né à Schaerbeek, sur chantier dans toute la Belgique.' },
  { title: 'Un seul interlocuteur', text: `${BRAND.founders[0].name}, du premier rendez-vous aux clés.` },
  { title: 'Devis poste par poste', text: 'Gratuit, fourniture et pose séparées.' },
  { title: BRAND.promises.responseTime, text: 'À chaque demande de devis.' },
];

function WhyChaudrel() {
  return (
    <Section aria-labelledby="why-title">
      <Container>
        <h2 id="why-title" className="sr-only">
          Pourquoi Chaudrel
        </h2>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 40} className="border-l border-bronze/40 pl-5">
              <h3 className="t-h3">{f.title}</h3>
              <p className="mt-2 max-w-[26ch] text-[0.9375rem] leading-relaxed text-muted">{f.text}</p>
            </Reveal>
          ))}
        </ul>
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

        <div className="mt-block grid gap-x-8 gap-y-12 lg:grid-cols-2">
          <Reveal className="flex">
            <ProjectCard
              project={big}
              ratio="aspect-[4/5] lg:aspect-square"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="w-full"
            />
          </Reveal>
          <div className="grid gap-y-12 lg:grid-rows-2 lg:gap-y-8">
            {right.map(({ project }, i) => (
              <Reveal key={project.slug} delay={(i + 1) * 40} className="flex">
                <ProjectCard
                  project={project}
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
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

/* ---------- 6. Méthode : le moment sombre ---------- */

function MethodMoment() {
  const plans = METHOD[1];
  return (
    <Section tone="dusk">
      <Container>
        <Reveal>
          <SectionHeading title="Quatre étapes," accent="du plan aux clés.">
            <TextLink to="/methode" className="text-ink">
              Notre méthode
            </TextLink>
          </SectionHeading>
        </Reveal>

        <div className="mt-block grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="aspect-[4/3] overflow-hidden rounded-card bg-linen lg:col-span-5 lg:aspect-auto">
            <img
              {...imageAttrs(plans.image, '(min-width: 1024px) 40vw, 100vw')}
              alt={plans.alt}
              width={plans.w}
              height={plans.h}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[40%_50%]"
            />
          </Reveal>

          <ol className="lg:col-span-7">
            {METHOD.map((step, i) => (
              <Reveal
                as="li"
                key={step.n}
                delay={i * 40}
                className="grid grid-cols-[3rem_1fr] gap-x-5 border-t border-ink/12 py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_1fr]"
              >
                <span aria-hidden="true" className="font-display text-[1.75rem] leading-none text-gilt">
                  {step.n}
                </span>
                <div>
                  <h3 className="t-h3">{step.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-[1rem] leading-relaxed text-mist">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
