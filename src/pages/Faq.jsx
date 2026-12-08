import PageHero from '@/components/sections/PageHero';
import FaqAccordion from '@/components/sections/FaqAccordion';
import ProjectStart from '@/components/sections/ProjectStart';
import { Container, Section } from '@/components/ui';
import { FAQS } from '@/data/faqs';
import { SERVICES } from '@/data/services';

const serviceFaqs = SERVICES.flatMap((s) => (s.faqs?.[0] ? [s.faqs[0]] : []));

export default function Faq() {
  return (
    <>
      <PageHero title="Vos questions." lead="Les réponses aux questions qu’on nous pose le plus souvent. Une autre question ? Appelez-nous." />

      <Section className="pt-0">
        <Container className="grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <h2 className="t-h3 uppercase lg:col-span-4">Avant de commencer</h2>
          <FaqAccordion items={FAQS} className="lg:col-span-8" />
          {serviceFaqs.length > 0 && (
            <>
              <h2 className="t-h3 uppercase lg:col-span-4">Par métier</h2>
              <FaqAccordion items={serviceFaqs} className="lg:col-span-8" />
            </>
          )}
        </Container>
      </Section>

      <ProjectStart source="faq" />
    </>
  );
}
