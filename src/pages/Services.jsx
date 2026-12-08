import PageHero from '@/components/sections/PageHero';
import TradesIndex from '@/components/sections/TradesIndex';
import ProjectStart from '@/components/sections/ProjectStart';
import { Container, Section } from '@/components/ui';

export default function Services() {
  return (
    <>
      <PageHero
        title="Nos métiers."
        lead="Six métiers, un seul interlocuteur. Une rénovation complète, ou un seul poste : nous coordonnons tous les corps de métier."
      />
      <Section className="pt-0">
        <Container>
          <TradesIndex />
        </Container>
      </Section>
      <ProjectStart source="services" />
    </>
  );
}
