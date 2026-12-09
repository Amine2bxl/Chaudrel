import PageHero from '@/components/sections/PageHero';
import TradesPanels from '@/components/sections/TradesPanels';
import ProjectStart from '@/components/sections/ProjectStart';
import { Container, Section } from '@/components/ui';

export default function Services() {
  return (
    <>
      <PageHero
        title="Nos métiers."
        lead="Une rénovation complète, ou un seul poste. Un seul interlocuteur."
      />
      <Section tone="cream">
        <Container>
          <TradesPanels />
        </Container>
      </Section>
      <ProjectStart source="services" />
    </>
  );
}
