import { Link } from 'react-router-dom';
import { BRAND, CTA, EMAIL_DISPLAY, LEGAL_PAGES, MENU } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import SocialLinks from '@/components/layout/SocialLinks';
import { MailIcon, PhoneIcon, PinIcon } from '@/components/ui/BrandIcons';

/**
 * Pied de page court (D-050) : logo, deux contacts en pastilles et l'adresse ;
 * le plan du site en deux colonnes sur téléphone ; les mentions. Marge basse
 * sur téléphone : la barre d'onglets flottante.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const { address } = BRAND;
  const link = 'inline-flex min-h-9 items-center text-ink/70 transition-colors duration-hover ease-out hover:text-ink';
  const pill =
    'press inline-flex h-9 items-center gap-2 rounded-tag border border-ink/15 px-3.5 text-[0.875rem] text-ink/85 transition-colors duration-hover ease-out hover:border-ink/35';

  return (
    <footer className="border-t border-ink/[0.08] bg-charcoal text-ink">
      <div className="mx-auto w-full max-w-page px-gutter pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-10 lg:pb-8 lg:pt-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="w-fit flex-none rounded">
            <img src="/logo-cream.svg" alt="" width="1056" height="660" className="h-auto w-[6.5rem] lg:w-[7.5rem]" />
          </Link>

          <address className="flex flex-wrap items-center gap-2 not-italic">
            {BRAND.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                onClick={() => track(EVENTS.PHONE_CLICK, { source: 'footer' })}
                className={`${pill} tabular-nums`}
              >
                <PhoneIcon width={14} height={14} aria-hidden="true" className="flex-none text-gilt" />
                {p.number}
              </a>
            ))}
            <a href={`mailto:${BRAND.email}`} className={pill}>
              <MailIcon width={14} height={14} aria-hidden="true" className="flex-none text-gilt" />
              {EMAIL_DISPLAY}
            </a>
            <span className="inline-flex items-center gap-2 px-1 text-[0.875rem] text-ink/60">
              <PinIcon width={14} height={14} aria-hidden="true" className="flex-none text-gilt" />
              {address.street}, {address.postalCode} {address.city}
            </span>
          </address>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-ink/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Plan du site" className="grid grid-cols-2 gap-x-6 text-[0.875rem] sm:flex sm:flex-wrap">
            {MENU.map((item) => (
              <Link key={item.to} to={item.to} className={link}>
                <span className="link-line">{item.label}</span>
              </Link>
            ))}
            <Link
              to={CTA.to}
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'footer' })}
              className="inline-flex min-h-9 items-center text-gilt"
            >
              <span className="link-line">{CTA.short}</span>
            </Link>
          </nav>
          <SocialLinks tone="light" source="footer" />
        </div>

        <div className="mt-3 flex flex-col gap-1 text-[0.8125rem] text-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.legalName} · TVA {BRAND.vat}
          </p>
          <div className="flex flex-wrap gap-x-5">
            <Link to="/liens" className={link}>
              <span className="link-line">Tous nos liens</span>
            </Link>
            {LEGAL_PAGES.map((l) => (
              <Link key={l.to} to={l.to} className={link}>
                <span className="link-line">{l.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
