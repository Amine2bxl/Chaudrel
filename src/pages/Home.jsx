import Hero from '@/components/sections/Hero';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
import ServicesBoard from '@/components/sections/ServicesBoard';
import ProcessStairs from '@/components/sections/ProcessStairs';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import BeforeAfter from '@/components/sections/BeforeAfter';
import CTASection from '@/components/sections/CTASection';
import MaterialsPlate from '@/components/sections/MaterialsPlate';
import InteriorBand from '@/components/sections/InteriorBand';
import { Container, Panel, Section, SectionHeading, TextLink } from '@/components/ui';
import { FounderRows, Row } from '@/components/layout/ContactList';
import { HouseIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { imageAttrs, SIZES } from '@/lib/image';
import { PROJECTS } from '@/data/projects';

const featured = PROJECTS.filter((p) => p.featured);
/* Une comparaison n'apparaît que pour une vraie paire, prise du même point de vue. */
const compared = PROJECTS.find((p) => p.beforeAfter);

/**
 * L'accueil répond à quatre questions, dans cet ordre, puis demande le devis :
 *   1. qui sont-ils, que font-ils ?   → la photo, la promesse, quatre faits
 *   2. est-ce que c'est bien fait ?   → les chantiers, les matières, l'avant / après
 *   3. est-ce qu'ils font mon poste ? → les métiers
 *   4. comment ça se passe ?          → les étapes, la zone, les fondateurs
 *   → le devis.
 *
 * Aucune section n'a de fond propre : toutes reposent sur le dégradé continu
 * de la page. Une seule carte, la carte de verre (métiers, étapes, zone,
 * fondateurs, appel final). Un titre par section, sans phrase dessous ; les
 * photos restent nues, en grand, en cadres symétriques.
 */
export default function Home() {
  return (
    <>
      <Hero />

      <ProjectCarousel
        projects={featured}
        title="Des chantiers, pas des promesses."
        link={{ label: 'Toutes les réalisations', to: '/realisations' }}
      />

      <MaterialsPlate />

      {compared && (
        <Section>
          <Container>
            <SectionHeading title="Glissez la porte : avant, après." />
            <BeforeAfter
              className="mt-block"
              before={compared.beforeAfter.before}
              after={compared.beforeAfter.after}
              label={compared.title}
            />
          </Container>
        </Section>
      )}

      <Section>
        <Container>
          <SectionHeading title="Une rénovation complète, ou un seul poste." />
          <ServicesBoard visual className="mt-block" />
        </Container>
      </Section>

      <InteriorBand />

      <Section>
        <Container>
          <SectionHeading title="Quatre étapes, zéro surprise.">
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

      <Founders />

      <CTASection source="home" />
    </>
  );
}

/** Les deux fondateurs : un chantier livré à gauche, leurs lignes directes à droite. */
function Founders() {
  return (
    <Section>
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal from="veil" className="aspect-[4/5] overflow-hidden rounded-lg bg-sand">
          <div className="h-full w-full overflow-hidden">
            <img
              {...imageAttrs('/photos/ba-terrasse-apres.webp', SIZES.half)}
              alt="Extension enduite à grandes baies vitrées aluminium, en cours de chantier"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
              className="parallax h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading title="Deux fondateurs. Un seul interlocuteur." />
          <Reveal delay={100} className="mt-block">
            <Panel>
              <FounderRows source="home_founders" />
              <Row to="/a-propos" icon={HouseIcon} label="Qui sommes-nous" className="mt-2.5" />
            </Panel>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
