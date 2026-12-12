import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BRAND, CTA, MENU, NAV, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { Arrow, Button } from '@/components/ui';
import { Logo } from '@/components/ui/Logo';
import { CloseIcon } from '@/components/ui/Icons';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

/** Deux traits, l'un plus court : le bouton du menu. */
function MenuGlyph() {
  return (
    <span aria-hidden="true" className="flex w-[22px] flex-col items-end gap-[6px]">
      <span className="block h-[1.5px] w-full rounded-full bg-current" />
      <span className="block h-[1.5px] w-[14px] rounded-full bg-current" />
    </span>
  );
}

/**
 * Menu plein écran du téléphone : un <dialog> natif. Le navigateur gère le
 * piège du focus, Échap et le retour du focus au bouton ; le fond ne défile
 * plus (index.css, html:has(dialog[open])).
 */
function MenuScreen({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, [onClose]);

  return (
    <dialog ref={ref} className="menu-screen overflow-y-auto text-ink" aria-label="Menu">
      <div className="mx-auto flex min-h-full max-w-[560px] flex-col px-gutter pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="flex h-[76px] flex-none items-center justify-between">
          <Link to="/" onClick={onClose} aria-label="Chaudrel Rénovation, accueil" className="rounded">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="press -mr-2.5 grid h-11 w-11 place-items-center rounded-full text-ink"
            aria-label="Fermer le menu"
          >
            <CloseIcon size={22} />
          </button>
        </div>

        <nav aria-label="Pages" className="mt-4">
          <ul className="border-t border-greige">
            {MENU.map((item, i) => (
              <li key={item.to} className="menu-item border-b border-greige" style={{ '--i': i }}>
                <NavLink
                  to={item.to}
                  onClick={onClose}
                  className="flex min-h-[60px] items-center justify-between gap-4 py-2 font-display text-[32px] leading-[1.15] tracking-[-0.015em]"
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-bronze-deep" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-item mt-auto pt-10" style={{ '--i': MENU.length }}>
          <Button
            to={CTA.to}
            size="lg"
            className="w-full"
            onClick={() => {
              onClose();
              track(EVENTS.QUOTE_CTA, { source: 'menu' });
            }}
          >
            {CTA.label}
            <Arrow size={15} />
          </Button>
          <p className="mt-3 text-center text-[13px] text-muted">{CTA.note}</p>

          <ul className="mt-6 border-t border-greige text-[15px]">
            {BRAND.founders.map((f) => (
              <li key={f.tel} className="border-b border-greige">
                <a
                  href={`tel:${f.tel}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'menu' })}
                  className="flex min-h-[52px] items-center gap-3"
                >
                  <PhoneIcon width={16} height={16} aria-hidden="true" className="flex-none text-bronze-ink" />
                  <span className="font-medium">Appeler {f.name}</span>
                  <span className="ml-auto tabular-nums text-muted">{f.number}</span>
                </a>
              </li>
            ))}
            <li className="border-b border-greige">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'menu' })}
                className="flex min-h-[52px] items-center gap-3"
              >
                <WhatsappIcon width={16} height={16} aria-hidden="true" className="flex-none text-bronze-ink" />
                <span className="font-medium">WhatsApp</span>
                <Arrow size={13} className="ml-auto text-muted" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </dialog>
  );
}

/**
 * Barre du haut. Logo à gauche, quatre pages, une pastille au contour pour
 * l'appel principal. En haut de page, aucune barre : les liens posent sur
 * l'ivoire. Dès qu'on défile, ivoire à 88 %, flou léger, filet d'un pixel ;
 * la hauteur ne change jamais.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className="site-nav fixed inset-x-0 top-0 z-50"
        data-scrolled={scrolled}
        style={{ viewTransitionName: 'site-nav' }}
      >
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-5 py-3 text-[15px] text-ivory focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
        >
          Aller au contenu
        </a>

        <div className="mx-auto flex h-[76px] w-full max-w-page items-center justify-between gap-6 px-gutter">
          <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="flex-none rounded">
            <Logo />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'nav-link text-[14px] transition-colors duration-hover ease-out',
                        isActive ? 'text-ink' : 'text-ink/75 hover:text-ink'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              to={CTA.to}
              variant="outline"
              size="sm"
              className="hidden lg:inline-flex"
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'navbar' })}
            >
              {CTA.label}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="press -mr-2.5 grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <MenuGlyph />
            </button>
          </div>
        </div>
      </header>

      <MenuScreen open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
