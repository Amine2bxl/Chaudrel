import { Link, useLocation } from 'react-router-dom';
import { BRAND, EMAIL_DISPLAY, LEGAL_NAV, NAV, NAV_MORE, whatsappUrl } from '@/data/site';
import { SERVICES } from '@/data/services';
import { EVENTS, track } from '@/lib/analytics';
import SocialLinks from '@/components/layout/SocialLinks';
import { Button, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';

/* Pages qui portent déjà leur propre action de contact : pas de clôture. */
const NO_CLOSING = new Set(['/devis', '/contact', '/liens']);

/**
 * Pied de page : la clôture de chaque page (le devis, l'appel, WhatsApp),
 * puis le plan du site, les coordonnées et les mentions.
 *
 * pb mobile = hauteur de la barre d'action fixe, sinon elle recouvre la
 * dernière ligne.
 */
export default function Footer() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();
  const closing = !NO_CLOSING.has(pathname.replace(/\/+$/, '') || '/');
  const link = 'link-line text-ink/70 transition-colors duration-200 hover:text-ink';

  return (
    <footer className="bg-bark">
      {closing && (
        <Container className="pt-section">
          <div data-page-cta className="grid gap-10 border-b border-ink/10 pb-section lg:grid-cols-12 lg:items-end lg:gap-8">
            <Reveal className="lg:col-span-7">
              <h2 className="t-h1 max-w-[14ch]">Parlons de votre projet.</h2>
              <p className="t-lead mt-6 max-w-[46ch] text-ink/75">
                Décrivez-nous ce que vous voulez transformer. Nous revenons vers vous pour en parler et, si le projet
                le demande, venir voir sur place. {BRAND.promises.quote}.
              </p>
            </Reveal>
            <Reveal delay={80} className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Button
                to="/devis"
                size="lg"
                arrow
                onClick={() => track(EVENTS.QUOTE_CTA, { source: `closing_${pathname}` })}
              >
                Demander un devis
              </Button>
              <Button
                href={whatsappUrl()}
                variant="soft"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'closing' })}
              >
                WhatsApp
              </Button>
            </Reveal>
          </div>
        </Container>
      )}

      <Container className="pb-[calc(88px+env(safe-area-inset-bottom))] pt-14 lg:pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="inline-block">
              <img src="/logo-cream.svg" alt="" width="1056" height="660" className="h-auto w-[128px]" />
            </Link>
            <p className="t-small mt-6 max-w-[34ch] text-ink/65">
              Entreprise de rénovation installée à Schaerbeek depuis {BRAND.founded}. Rénovation complète, finitions,
              toiture, façade, extérieurs et piscine, partout en Belgique.
            </p>
            <SocialLinks source="footer" className="mt-6" />
          </div>

          <nav aria-label="Nos métiers" className="lg:col-span-2 lg:col-start-6">
            <h2 className="t-label text-ink/55">Métiers</h2>
            <ul className="t-small mt-4 grid gap-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className={link}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Plan du site" className="lg:col-span-2">
            <h2 className="t-label text-ink/55">Chaudrel</h2>
            <ul className="t-small mt-4 grid gap-2.5">
              {[...NAV.slice(1), ...NAV_MORE].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="t-label text-ink/55">Contact</h2>
            <address className="t-small mt-4 grid gap-2.5 not-italic">
              {BRAND.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'footer', line: p.name })}
                  className={`${link} t-num w-fit`}
                >
                  {p.name} · {p.number}
                </a>
              ))}
              <a
                href={`mailto:${BRAND.email}`}
                onClick={() => track(EVENTS.EMAIL_CLICK, { source: 'footer' })}
                className={`${link} w-fit`}
              >
                {EMAIL_DISPLAY}
              </a>
              <span className="text-ink/70">
                {BRAND.address.street}
                <br />
                {BRAND.address.postalCode} {BRAND.address.city}
              </span>
            </address>
          </div>
        </div>

        <div className="t-caption mt-14 flex flex-col gap-4 border-t border-ink/10 pt-6 text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.legalName} {BRAND.legalForm} · TVA {BRAND.vatDisplay}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/liens" className={link}>
                Tous nos liens
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
