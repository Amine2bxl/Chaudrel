import PageHeader from '@/components/sections/PageHeader';
import FaqList from '@/components/sections/FaqList';
import { Container, Section } from '@/components/ui';
import { FAQ_GROUPS } from '@/data/faqs';

/** /faq - les vraies questions des propriétaires, par thème. */
export default function Faq() {
  return (
    <>
      <PageHeader
        title="Questions fréquentes."
        intro="Le devis, le déroulement du chantier, ce que fait Chaudrel et où : les réponses aux questions qu’on nous pose le plus souvent."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Questions fréquentes' }]}
      />
      <Section className="pt-block">
        <Container className="space-y-16">
          {FAQ_GROUPS.map((g) => (
            <div key={g.id} id={g.id} className="grid gap-8 lg:grid-cols-12 lg:gap-8">
              <h2 className="t-h2 lg:col-span-4">{g.title}</h2>
              <FaqList items={g.items} className="lg:col-span-8" />
            </div>
          ))}
        </Container>
      </Section>
    </>
  );
}
