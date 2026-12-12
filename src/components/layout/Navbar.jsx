import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BRAND, CTA, MENU, NAV, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { Arrow, Button } from '@/components/ui';
import { Logo } from '@/components/ui/Logo';
import { CloseIcon } from '@/components/ui/Icons';
import { useContactDialog } from '@/lib/contactDialog';
import usePointerGlow from '@/lib/usePointerGlow';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

/** Deux traits, l'un plus court : le bouton du menu. */
function MenuGlyph() {
  return (
    <span aria-hidden="true" className="flex w-[1.375rem] flex-col items-end gap-[0.375rem]">
      <span className="block h-[1.5px] w-full rounded-full bg-current" />
      <span className="block h-[1.5px] w-[0.875rem] rounded-full bg-current" />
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
      <div className="mx-auto flex min-h-full max-w-[35rem] flex-col px-gutter pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="flex h-[4.75rem] flex-none items-center justify-between">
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
                  className="flex min-h-[3.75rem] items-center justify-between gap-4 py-2 font-display text-[2rem] leading-[1.15] tracking-[-0.015em]"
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
          <p className="mt-3 text-center text-[0.8125rem] text-muted">{CTA.note}</p>

          <ul className="mt-6 border-t border-greige text-[0.9375rem]">
            {BRAND.founders.map((f) => (
              <li key={f.tel} className="border-b border-greige">
                <a
                  href={`tel:${f.tel}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'menu' })}
                  className="flex min-h-[3.25rem] items-center gap-3"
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
                className="flex min-h-[3.25rem] items-center gap-3"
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
 * Barre du haut : une capsule de verre nuit, toujours visible, la même sur la
 * photo de l'ouverture comme sur le reste du site. Logo, cinq pages, l'appel
 * (feuille Contact) et le devis gratuit en bronze. Sur téléphone : le logo et
 * le menu plein écran.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { openDialog } = useContactDialog();
  const glow = usePointerGlow();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: 'site-nav' }}>
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-5 py-3 text-[0.9375rem] text-charcoal focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
        >
          Aller au contenu
        </a>

        <div
          {...glow}
          className="glass mx-auto mt-2.5 flex w-[calc(100%-1.25rem)] max-w-[75rem] items-center justify-between gap-6 rounded-full bg-charcoal/75 py-1.5 pl-5 pr-1.5 sm:mt-3.5 lg:py-2 lg:pl-6 lg:pr-2"
        >
          <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="flex-none rounded-full">
            <Logo />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'relative flex h-11 items-center rounded-full px-4 text-[0.875rem] transition-colors duration-hover ease-out hover:bg-ink/[0.07]',
                        isActive ? 'text-ink' : 'text-ink/70 hover:text-ink'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gilt"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openDialog('navbar')}
              aria-label="Nous joindre"
              title="Nous joindre"
              className="press hidden h-11 w-11 place-items-center rounded-full text-ink/75 transition-colors duration-hover ease-out hover:bg-ink/[0.07] hover:text-ink lg:grid"
            >
              <PhoneIcon width={17} height={17} aria-hidden="true" />
            </button>
            <Button
              to={CTA.to}
              size="sm"
              className="hidden lg:inline-flex"
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'navbar' })}
            >
              {CTA.short}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="press grid h-11 w-11 place-items-center rounded-full text-ink transition-colors duration-hover ease-out hover:bg-ink/[0.07] lg:hidden"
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
