import { Link } from 'react-router-dom';
import { Container, Panel } from '@/components/ui';
import { Monogram } from '@/components/ui/Logo';
import Reveal from '@/lib/reveal';
import { Chip } from '@/components/layout/ContactList';
import { HouseIcon, PersonIcon, QuoteDocIcon, RoofIcon } from '@/components/ui/Icons';
import { BRAND } from '@/data/site';

/**
 * Les quatre faits, sur la carte de verre du site : le monogramme, puis un
 * fait par pastille. Faits vérifiables uniquement (docs/VERIFICATION.md),
 * aucun compteur inventé. Chaque fait mène à la page qui le détaille.
 */
export default function FactsBand() {
  const years = new Date().getFullYear() - BRAND.founded;
  // Faits confirmés seulement : plus de délai de réponse ni de second prénom (D1, D2).
  const facts = [
    { icon: HouseIcon, title: `Depuis ${BRAND.founded}`, text: `${years} ans de chantiers en Belgique`, to: '/a-propos' },
    { icon: RoofIcon, title: 'Six métiers', text: 'De la toiture aux finitions', to: '/services' },
    { icon: PersonIcon, title: 'Un seul interlocuteur', text: `${BRAND.team[0].name}, du devis aux clés`, to: '/contact' },
    { icon: QuoteDocIcon, title: 'Devis gratuit', text: 'Visite et devis détaillé, sans engagement', to: '/devis' },
  ];

  return (
    <section aria-label="Chaudrel en quatre faits" className="relative isolate pt-section">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(45%_60%_at_50%_60%,rgb(var(--c-gold-rgb)/0.14),transparent)]"
      />
      <Container>
        <Reveal>
          <Panel className="flex flex-col items-center gap-8 lg:flex-row lg:gap-10">
            {/* `ink` : à la racine sombre, l'encre est la couleur claire du texte. */}
            <Monogram className="h-12 w-auto flex-none" />
            {/* Chaque fait mène à la page qui le prouve. Deux colonnes dès le téléphone. */}
            <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-x-6">
              {facts.map((f) => (
                <li key={f.title}>
                  <Link
                    to={f.to}
                    className="group -m-2 flex flex-col items-start gap-2.5 rounded-lg p-2 transition-colors duration-200 hover:bg-ink/[0.04] sm:flex-row sm:gap-3.5"
                  >
                    <Chip icon={f.icon} accent />
                    <span className="min-w-0">
                      <span className="block text-[15px] font-medium leading-snug text-ink">{f.title}</span>
                      <span className="t-small mt-0.5 block text-ink/70">{f.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        </Reveal>
      </Container>
    </section>
  );
}
