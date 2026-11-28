import PageHeader from '@/components/sections/PageHeader';
import { Button, Container, Panel, Section } from '@/components/ui';
import { Row } from '@/components/layout/ContactList';
import { HouseIcon } from '@/components/ui/Icons';
import { NAV, NAV_MORE } from '@/data/site';

/** 404 : la page n'existe pas (ou plus) ; on propose les vraies portes d'entrée. */
export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Cette page n’existe pas, ou plus."
        intro="L’adresse a peut-être changé avec la nouvelle version du site. Voici où trouver ce que vous cherchiez."
        actions={
          <>
            <Button to="/" size="lg" arrow>
              Retour à l’accueil
            </Button>
            <Button to="/devis" variant="soft" size="lg">
              Demander un devis
            </Button>
          </>
        }
      />
      <Section className="pt-block">
        <Container>
          <Panel className="grid gap-2.5 sm:grid-cols-2">
            {[...NAV.slice(1), ...NAV_MORE].map((item) => (
              <Row key={item.to} to={item.to} icon={HouseIcon} label={item.label} compact />
            ))}
          </Panel>
        </Container>
      </Section>
    </>
  );
}
