import Hero from '@/components/sections/Hero';
import CTASection from '@/components/sections/CTASection';
import WhoWeAre from '@/components/sections/WhoWeAre';
import MessageBand from '@/components/sections/MessageBand';
import Promises from '@/components/sections/Promises';
import TradesPanels from '@/components/sections/TradesPanels';
import BeforeAfter from '@/components/sections/BeforeAfter';
import WallLayers from '@/components/sections/WallLayers';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import MethodSteps from '@/components/sections/MethodSteps';
import FaqAccordion from '@/components/sections/FaqAccordion';
import { Button, Container, Section, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { CTA } from '@/data/site';
import { PROJECTS } from '@/data/projects';
import { faqsById } from '@/data/faqs';
import { TESTIMONIALS_VALIDATED } from '@/data/testimonials';
import Testimonials from '@/components/sections/Testimonials';

/**
 * Ordre de la page (D-055, demande client du 2026-12-23 : convertir avant de
 * montrer) : hero (ce que nous faisons, en chiffres), qui nous sommes, les
 * métiers, le message en grand, nos promesses, la méthode, le mur, la zone,
 * les questions, l'appel final. Chaque section porte son bouton. Les vrais
 * chantiers vivent sur /realisations, relié depuis le hero et la méthode.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <Trades />
      <MessageBand source="home_band" />
      <Promises />
      <BeforeAfterMoment />
      <MethodMoment />
      <WallLayers />
      <Coverage />
      <Questions />
      {TESTIMONIALS_VALIDATED && <Testimonials />}
      <CTASection source="home" />
    </>
  );
}

/* ---------- 3. Nos métiers : le menu dépliant ---------- */

function Trades() {
  return (
    <Section className="seam">
      <Container>
        <Reveal>
          <SectionHeading
            title="Du sol au toit,"
            accent="jusqu’au jardin."
            lead="Neuf métiers, une seule entreprise à appeler. Ouvrez le vôtre et demandez votre devis."
          >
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
          <SectionHeading
            title="Quatre étapes,"
            accent="du plan aux clés."
            id="method-title"
            lead="Vous savez à tout moment où en est votre projet et ce que vous recevez."
          />
        </Reveal>
        <MethodSteps className="mt-block grid gap-x-4 gap-y-6 sm:gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6" />
        <Reveal className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button to={CTA.to} size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'home_method' })}>
            Commencer par la visite gratuite
          </Button>
          <TextLink to="/realisations">Voir nos chantiers</TextLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ---------- 7. Zone d'intervention : la carte de Belgique ---------- */

function Coverage() {
  return (
    <Section id="zone" aria-labelledby="coverage-title" className="seam">
      <Container>
        <BelgiumCoverage titleId="coverage-title" />
      </Container>
    </Section>
  );
}

/* ---------- 8. Les questions qui retiennent d'appeler ---------- */

function Questions() {
  return (
    <Section aria-labelledby="faq-title">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2 id="faq-title" className="t-h2">
            Avant de <span className="t-accent">nous appeler.</span>
          </h2>
          <TextLink to="/faq" className="mt-5">
            Toutes les questions
          </TextLink>
        </Reveal>
        <Reveal delay={40} className="lg:col-span-8">
          <FaqAccordion items={faqsById('devis-gratuit', 'duree', 'habiter', 'materiaux')} />
        </Reveal>
      </Container>
    </Section>
  );
}
