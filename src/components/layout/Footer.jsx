import { Link } from 'react-router-dom';
import { BRAND } from '@/data/site';
import SocialLinks from '@/components/layout/SocialLinks';
import { Logo } from '@/components/ui/Logo';

/**
 * Pied de page en une ligne : la marque, les mentions, les réseaux. Les
 * coordonnées vivent dans l'appel final (`ProjectStart`), juste au-dessus,
 * et dans la fenêtre de contact. `data-page-cta` : le dock mobile s'efface
 * ici au lieu de couvrir la ligne.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const link = 'link-line transition-colors duration-200 hover:text-paper';

  return (
    <footer data-page-cta className="on-dark border-t border-paper/10 bg-night text-paper">
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center gap-x-6 gap-y-1 px-5 py-3 sm:px-8 lg:px-12">
        <Link to="/" aria-label="Chaudrel Rénovation - accueil" className="py-1.5 text-paper">
          <Logo tone="cream" />
        </Link>
        <SocialLinks source="footer" className="order-2 -mr-2.5 ml-auto lg:order-3" />
        <div className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-paper/60 lg:order-2 lg:w-auto">
          <span>
            © {year} {BRAND.legalName} · TVA {BRAND.vat}
          </span>
          <Link to="/legal/politique-mentions" className={`${link} py-2`}>
            Mentions légales
          </Link>
          <Link to="/liens" className={`${link} py-2`}>
            Tous nos liens
          </Link>
        </div>
      </div>
    </footer>
  );
}
