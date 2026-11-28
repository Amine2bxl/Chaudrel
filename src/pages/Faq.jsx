import PageHeader from '@/components/sections/PageHeader';
import FaqAccordion from '@/components/sections/FaqAccordion';
import { Container, Section } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { FAQ_GROUPS } from '@/data/faqs';

/** /faq - les vraies questions des propriétaires, par thème, dans l'accordéon de verre de la PR #7. */
export default function Faq() {
  return (
    <>
      <PageHeader
        title="Vos questions, nos réponses."
        intro="Le devis, le déroulement du chantier, ce que fait Chaudrel et où : les réponses aux questions qu’on nous pose le plus souvent."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Questions fréquentes' }]}
      />
      <Section className="pt-block">
        <Container className="space-y-14 lg:space-y-20">
          {FAQ_GROUPS.map((g) => (
            <div key={g.id} id={g.id} className="grid scroll-mt-28 gap-8 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-4">
                <h2 className="t-h2 max-w-[14ch] text-balance lg:sticky lg:top-28">{g.title}</h2>
              </Reveal>
              <FaqAccordion items={g.items} className="lg:col-span-8" />
            </div>
          ))}
        </Container>
      </Section>
    </>
  );
}
