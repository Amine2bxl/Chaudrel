import { Link } from 'react-router-dom';
import { BRAND, CTA, EMAIL_DISPLAY, MENU, whatsappUrl } from '@/data/site';
import { SERVICES } from '@/data/services';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import SocialLinks from '@/components/layout/SocialLinks';
import { Logo } from '@/components/ui/Logo';

function Column({ title, children, className }) {
  return (
    <div className={className}>
      <h2 className="t-caps text-mist">{title}</h2>
      <ul className="mt-3 text-[15px]">{children}</ul>
    </div>
  );
}

/** Lien de pied de page : 44 px de haut pour le doigt, le trait sous le texte seul. */
function FootLink({ to, href, children, className, ...rest }) {
  const cls = `inline-flex min-h-11 items-center text-ivory/80 transition-colors duration-hover ease-out hover:text-ivory ${className ?? ''}`;
  const inner = <span className="link-line">{children}</span>;
  return to ? (
    <Link to={to} className={cls} {...rest}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  );
}

/**
 * Pied de page, l'un des deux moments sombres du site. Quatre colonnes :
 * l'entreprise, les métiers, les pages, les contacts. Les mentions en
 * dessous. Sur téléphone, le bas laisse la place à la barre d'onglets.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const { openDialog } = useContactDialog();
  const { address } = BRAND;

  return (
    <footer className="on-dark bg-charcoal text-ivory">
      <div className="mx-auto w-full max-w-page px-gutter pb-[calc(var(--tabbar-space)+1.5rem)] pt-16 lg:pb-10 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="inline-block rounded">
              <Logo tone="ivory" />
            </Link>
            <address className="mt-6 space-y-1 text-[15px] not-italic text-ivory/80">
              <p>{address.street}</p>
              <p>
                {address.postalCode} {address.city}
              </p>
              <p className="pt-3 tabular-nums text-mist">TVA {BRAND.vat}</p>
            </address>
            <p className="mt-6 max-w-[30ch] text-[15px] text-mist">Depuis {BRAND.founded}, dans toute la Belgique.</p>
          </div>

          <Column title="Savoir-faire">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <FootLink to={`/services/${s.slug}`}>{s.title}</FootLink>
              </li>
            ))}
          </Column>

          <Column title="Explorer">
            {MENU.map((item) => (
              <li key={item.to}>
                <FootLink to={item.to}>{item.label}</FootLink>
              </li>
            ))}
            <li>
              <FootLink to={CTA.to} className="!text-gilt">
                {CTA.label}
              </FootLink>
            </li>
          </Column>

          <Column title="Contact" className="col-span-2 lg:col-span-1">
            {BRAND.founders.map((f) => (
              <li key={f.tel}>
                <FootLink
                  href={`tel:${f.tel}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'footer' })}
                  className="tabular-nums"
                >
                  <span className="text-mist">{f.name}</span> {f.number}
                </FootLink>
              </li>
            ))}
            <li>
              <FootLink href={`mailto:${BRAND.email}`} onClick={() => track(EVENTS.EMAIL_CLICK, { source: 'footer' })}>
                {EMAIL_DISPLAY}
              </FootLink>
            </li>
            <li>
              <FootLink
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'footer' })}
              >
                WhatsApp
              </FootLink>
            </li>
            <li className="pt-4">
              <SocialLinks tone="light" source="footer" />
            </li>
          </Column>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-ivory/10 pt-4 text-[14px] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <button
                type="button"
                onClick={() => openDialog('footer')}
                className="inline-flex min-h-11 items-center text-mist transition-colors duration-hover ease-out hover:text-ivory"
              >
                <span className="link-line">Nous joindre</span>
              </button>
            </li>
            <li>
              <FootLink to="/liens" className="!text-mist hover:!text-ivory">
                Tous nos liens
              </FootLink>
            </li>
            <li>
              <FootLink to="/legal/politique-mentions" className="!text-mist hover:!text-ivory">
                Mentions légales
              </FootLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
