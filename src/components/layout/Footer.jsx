import { Link } from 'react-router-dom';
import { BRAND, EMAIL_DISPLAY, NAV } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import SocialLinks from '@/components/layout/SocialLinks';

/**
 * Pied de page nuit, compact : la marque et ses coordonnées à gauche, le plan
 * du site et les réseaux à droite, les mentions en bas. pb mobile = hauteur
 * du dock, sinon il recouvre la dernière ligne.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const { address } = BRAND;
  const link = 'link-line text-paper/75 transition-colors duration-200 hover:text-paper';

  return (
    <footer className="on-dark border-t border-paper/10 bg-night text-paper">
      <div className="mx-auto w-full max-w-page px-5 pb-[calc(84px+1.5rem)] pt-14 sm:px-8 lg:px-12 lg:pb-10 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Link to="/" aria-label="Chaudrel Rénovation - accueil" className="inline-block">
              <img src="/logo-cream.svg" alt="" width="1056" height="660" className="h-auto w-[148px]" />
            </Link>
            <address className="mt-8 grid gap-2.5 text-[15px] not-italic">
              {BRAND.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'footer' })}
                  className={`${link} w-fit tabular-nums`}
                >
                  <span className="text-paper/55">{p.name}</span> {p.number}
                </a>
              ))}
              <a href={`mailto:${BRAND.email}`} onClick={() => track(EVENTS.EMAIL_CLICK, { source: 'footer' })} className={`${link} w-fit`}>
                {EMAIL_DISPLAY}
              </a>
              <span className="text-paper/70">
                {address.street}, {address.postalCode} {address.city}
              </span>
            </address>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:justify-between lg:justify-end lg:gap-20">
            <nav aria-label="Plan du site">
              <ul className="grid gap-2.5 text-[15px]">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/devis" className="link-line font-semibold text-bronze-light">
                    Devis gratuit
                  </Link>
                </li>
              </ul>
            </nav>
            <SocialLinks tone="light" source="footer" />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/10 pt-6 text-[14px] text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.legalName} · TVA {BRAND.vat}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/liens" className={link}>
              Tous nos liens
            </Link>
            <Link to="/legal/politique-mentions" className={link}>
              Mentions légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
