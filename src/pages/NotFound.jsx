import PageHero from '@/components/sections/PageHero';
import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="min-h-[70svh]">
      <PageHero title="Page introuvable." lead="Cette adresse n’existe pas, ou plus. Les réalisations et le devis sont à un clic.">
        <Button to="/" variant="dark" size="lg">
          Retour à l’accueil
        </Button>
        <Button to="/realisations" variant="ghost" size="lg">
          Voir les réalisations
        </Button>
      </PageHero>
    </div>
  );
}
