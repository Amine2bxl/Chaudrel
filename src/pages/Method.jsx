import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import FaqAccordion from '@/components/sections/FaqAccordion';
import { Container, Section, TextLink } from '@/components/ui';
import MethodSteps from '@/components/sections/MethodSteps';
import Reveal from '@/lib/reveal';
import { faqsById } from '@/data/faqs';

export default function Method() {
  return (
    <>
      <PageHero
        title="Notre méthode"
        lead="Quatre étapes, du premier rendez-vous à la remise des clés. À chacune, vous savez ce que vous recevez."
        cta="method"
      />

      <Section>
        <Container>
          <MethodSteps headingLevel="h2" />
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2 className="t-h2">Trois questions</h2>
            <TextLink to="/faq" className="mt-6">
              Toutes les questions
            </TextLink>
          </Reveal>
          <Reveal delay={40} className="lg:col-span-8">
            <FaqAccordion items={faqsById('deroulement', 'duree', 'habiter')} />
          </Reveal>
        </Container>
      </Section>

      <CTASection source="method" />
    </>
  );
}
