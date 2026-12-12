import PageHero from '@/components/sections/PageHero';
import { Button, Container, Section } from '@/components/ui';

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Erreur 404" title="Cette page n’existe pas." />
      <Section className="pt-0">
        {/* Deux issues, pas trois. La troisième - « Devis gratuit » - est déjà
            dans la barre de navigation et dans la barre d'action mobile : la
            répéter ici mettait trois portes de même taille devant quelqu'un qui
            cherchait autre chose. */}
        <Container className="flex flex-wrap gap-3">
          <Button to="/" arrow>
            Retour à l’accueil
          </Button>
          <Button to="/realisations" variant="outline">
            Voir les réalisations
          </Button>
        </Container>
      </Section>
    </>
  );
}
