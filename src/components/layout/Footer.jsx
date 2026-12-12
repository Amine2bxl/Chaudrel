import { Link } from 'react-router-dom';
import { BRAND, CTA, EMAIL_DISPLAY, MENU } from '@/data/site';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import SocialLinks from '@/components/layout/SocialLinks';
import { MailIcon, PhoneIcon, PinIcon } from '@/components/ui/BrandIcons';

/**
 * Pied de page compact (celui de main), en trois bandes :
 *   1. le logo et la phrase de la marque | les coordonnées en clair
 *      (nom, adresse, téléphone : identiques à la fiche Google) ;
 *   2. le plan du site sur une ligne | les réseaux ;
 *   3. les mentions.
 *
 * Marge basse sur téléphone : la barre d'onglets flottante, sinon elle
 * recouvre la dernière ligne.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const { openDialog } = useContactDialog();
  const { address } = BRAND;
  const link =
    'inline-flex min-h-11 items-center text-ink/75 transition-colors duration-hover ease-out hover:text-ink';

  return (
    <footer className="border-t border-ink/10 bg-charcoal text-ink">
      <div className="mx-auto w-full max-w-page px-gutter pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-14 lg:pb-8 lg:pt-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="flex-none rounded">
              <img src="/logo-cream.svg" alt="" width="1056" height="660" className="h-auto w-[8.25rem]" />
            </Link>
            <p className="t-small max-w-[26ch] text-ink/70">
              Façades, toitures, châssis et rénovations complètes. Depuis Schaerbeek, dans toute la Belgique.
            </p>
          </div>

          <address className="t-small grid gap-x-10 not-italic sm:grid-cols-2">
            {BRAND.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                onClick={() => track(EVENTS.PHONE_CLICK, { source: 'footer' })}
                className={`${link} w-fit gap-2.5 tabular-nums`}
              >
                <PhoneIcon width={15} height={15} aria-hidden="true" className="flex-none text-gilt" />
                <span className="text-ink/55">{p.name}</span>
                <span className="link-line">{p.number}</span>
              </a>
            ))}
            <a href={`mailto:${BRAND.email}`} className={`${link} w-fit gap-2.5`}>
              <MailIcon width={15} height={15} aria-hidden="true" className="flex-none text-gilt" />
              <span className="link-line">{EMAIL_DISPLAY}</span>
            </a>
            <span className="inline-flex min-h-11 items-center gap-2.5 text-ink/75 sm:col-span-2">
              <PinIcon width={15} height={15} aria-hidden="true" className="flex-none text-gilt" />
              {address.street}, {address.postalCode} {address.city}
            </span>
          </address>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Plan du site" className="t-small flex flex-wrap gap-x-6">
            {MENU.map((item) => (
              <Link key={item.to} to={item.to} className={link}>
                <span className="link-line">{item.label}</span>
              </Link>
            ))}
            <Link
              to={CTA.to}
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'footer' })}
              className="inline-flex min-h-11 items-center text-gilt"
            >
              <span className="link-line">{CTA.short}</span>
            </Link>
          </nav>
          <SocialLinks tone="light" source="footer" />
        </div>

        <div className="t-small mt-4 flex flex-col gap-2 text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.legalName} · TVA {BRAND.vat}
          </p>
          <div className="flex flex-wrap gap-x-6">
            <button type="button" onClick={() => openDialog('footer')} className={link}>
              <span className="link-line">Nous joindre</span>
            </button>
            <Link to="/liens" className={link}>
              <span className="link-line">Tous nos liens</span>
            </Link>
            <Link to="/legal/politique-mentions" className={link}>
              <span className="link-line">Mentions légales</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
