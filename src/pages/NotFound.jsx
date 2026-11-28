import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { ArrowGlyph, Button, Container, Section } from '@/components/ui';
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
          <ul className="grid border-t border-ink/12 sm:grid-cols-2 lg:grid-cols-4">
            {[...NAV.slice(1), ...NAV_MORE].map((item) => (
              <li key={item.to} className="border-b border-ink/12">
                <Link to={item.to} className="group flex items-center justify-between gap-4 py-5 pr-6">
                  <span className="t-h4 transition-colors group-hover:text-gold-light">{item.label}</span>
                  <ArrowGlyph className="text-ink/40 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
