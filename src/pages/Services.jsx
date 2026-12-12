import PageHero from '@/components/sections/PageHero';
import { PAGE_HEROES } from '@/data/visuals';
import ServicesBoard from '@/components/sections/ServicesBoard';
import CTASection from '@/components/sections/CTASection';
import { Container, Section } from '@/components/ui';

export default function Services() {
  return (
    <>
      <PageHero title="Six métiers, un seul interlocuteur." image={PAGE_HEROES.services.src} />

      <Section tone="cream" className="pt-block">
        <Container>
          <ServicesBoard />
        </Container>
      </Section>

      <CTASection source="services" />
    </>
  );
}