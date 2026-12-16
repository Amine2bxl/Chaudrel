import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BRAND, CTA, MENU, NAV, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { Arrow, Button } from '@/components/ui';
import { Logo } from '@/components/ui/Logo';
import {
  CloseIcon,
  FacadeIcon,
  HouseIcon,
  KeyIcon,
  PersonIcon,
  QuestionIcon,
  TapeIcon,
  TrowelIcon,
} from '@/components/ui/Icons';
import { useContactDialog } from '@/lib/contactDialog';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

/* Une icône par page du menu (D-054). */
const MENU_ICONS = {
  '/': HouseIcon,
  '/services': TrowelIcon,
  '/realisations': FacadeIcon,
  '/a-propos': PersonIcon,
  '/#methode': KeyIcon,
  '/materiaux': TapeIcon,
  '/faq': QuestionIcon,
};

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
      {/* Même place que la barre : le logo et la croix ne bougent pas à
          l'ouverture, la croix prend la place du bouton menu. */}
      <div className={BAR_FRAME}>
        <div className={cn(BAR_INNER, 'border-transparent')}>
          <Link to="/" onClick={onClose} aria-label="Chaudrel Rénovation, accueil" className="flex-none rounded">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="press grid h-11 w-11 place-items-center rounded-btn text-ink"
            aria-label="Fermer le menu"
          >
            <CloseIcon size={22} />
          </button>
        </div>
      </div>

      <div className="mx-auto flex min-h-[calc(100%-var(--nav-top)-var(--nav-h))] max-w-[35rem] flex-col px-gutter pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        {/* D-054 : chaque page sur sa propre rangée claire, icône et nom ;
            les pages pour préparer le projet en tuiles, sous leur intertitre. */}
        <nav aria-label="Pages" className="mt-4">
          <ul className="grid gap-2">
            {NAV.map((item, i) => {
              const Icon = MENU_ICONS[item.to];
              return (
                <li key={item.to} className="menu-item" style={{ '--i': i }}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) => cn('menu-row', isActive && 'is-on')}
                  >
                    {({ isActive }) => (
                      <>
                        <span className="menu-icon">
                          <Icon size={20} />
                        </span>
                        <span className="flex-1">{item.label}</span>
                        {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-gilt" />}
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
          <p className="menu-item t-caps mt-7 text-mist" style={{ '--i': NAV.length }}>
            Pour préparer votre projet
          </p>
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {MENU.slice(NAV.length).map((item, i) => {
              const Icon = MENU_ICONS[item.to];
              return (
                <li key={item.to} className="menu-item" style={{ '--i': NAV.length + 1 + i }}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) => cn('menu-tile', isActive && !item.to.includes('#') && 'is-on')}
                  >
                    <Icon size={22} className="text-gilt" />
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="menu-item mt-auto pt-8" style={{ '--i': MENU.length + 1 }}>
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
          <p className="mt-3 text-center text-[max(12px,0.8125rem)] text-muted">{CTA.note}</p>

          <ul className="mt-5 flex flex-wrap justify-center gap-2 text-[0.9375rem]">
            {BRAND.founders.map((f) => (
              <li key={f.tel}>
                <a
                  href={`tel:${f.tel}`}
                  aria-label={`Appeler ${f.name} au ${f.number}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'menu' })}
                  className="press chip h-11"
                >
                  <PhoneIcon width={15} height={15} aria-hidden="true" className="flex-none text-bronze-ink" />
                  Appeler {f.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'menu' })}
                className="press chip h-11"
              >
                <WhatsappIcon width={15} height={15} aria-hidden="true" className="flex-none text-bronze-ink" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </dialog>
  );
}

/* Cadre de la barre : le même que celui du contenu, moins le retrait
   intérieur de la barre. Le logo tombe ainsi sur le bord gauche du contenu. */
const BAR_FRAME =
  'mx-auto w-full max-w-page px-[max(8px,calc(var(--gutter)-var(--nav-inset)))] pt-[var(--nav-top)]';
const BAR_INNER =
  'flex h-nav-h items-center justify-between gap-4 rounded-nav border pl-[var(--nav-inset)] pr-[var(--nav-pad)] lg:grid lg:grid-cols-[1fr_auto_1fr]';

const LINK =
  'relative flex h-10 items-center rounded-btn px-4 text-[1rem] transition-colors duration-hover ease-out hover:bg-ink/[0.06] hover:text-ink';

/**
 * Barre du haut, d'après la PR 9 : un rectangle arrondi de 60 px, aligné sur
 * le cadre du contenu. Logo officiel à gauche, les liens au centre exact,
 * le devis gratuit à droite. En haut de page, la barre n'est qu'un filet ;
 * dès que la page défile, le verre fumé la détache du contenu.
 * Sous 1024 px : logo, devis, menu plein écran (la barre d'onglets du bas
 * porte le reste).
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { open: contactOpen, openDialog } = useContactDialog();

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    // Un seul seuil : React ignore les mises à jour identiques, rien ne
    // se rend pendant le défilement.
    const sync = () => setScrolled(window.scrollY > 8);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: 'site-nav' }}>
        <a
          href="#main"
          className="sr-only rounded-btn bg-ink px-5 py-3 text-[0.9375rem] text-ivory focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
        >
          Aller au contenu
        </a>

        <div className={BAR_FRAME}>
          <div data-scrolled={scrolled} className={cn(BAR_INNER, 'nav-bar')}>
            <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="flex-none justify-self-start rounded">
              <Logo />
            </Link>

            <nav aria-label="Navigation principale" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) => cn(LINK, isActive ? 'text-ink' : 'text-ink/70')}
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive && (
                            <span aria-hidden="true" className="absolute inset-x-4 bottom-1.5 h-px bg-bronze-deep" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => openDialog('navbar')}
                    aria-haspopup="dialog"
                    aria-expanded={contactOpen}
                    className={cn(LINK, 'text-ink/70')}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-1.5 justify-self-end">
              <a
                href={`tel:${BRAND.founders[0].tel}`}
                aria-label={`Appeler ${BRAND.founders[0].name} au ${BRAND.founders[0].number}`}
                onClick={() => track(EVENTS.PHONE_CLICK, { source: 'navbar' })}
                className="press grid size-[38px] place-items-center rounded-btn text-gilt ring-1 ring-inset ring-ink/[0.16] transition-[background-color,box-shadow] duration-hover ease-out hover:bg-ink/[0.06] hover:ring-ink/30"
              >
                <PhoneIcon width={16} height={16} aria-hidden="true" />
              </a>
              <Button
                to={CTA.to}
                size="nav"
                onClick={() => track(EVENTS.QUOTE_CTA, { source: 'navbar' })}
              >
                <span>
                  Devis<span className="hidden sm:inline"> gratuit</span>
                </span>
              </Button>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                className="press grid h-11 w-11 place-items-center rounded-btn text-ink transition-colors duration-hover ease-out hover:bg-ink/[0.06] lg:hidden"
                aria-label="Ouvrir le menu"
              >
                <MenuGlyph />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MenuScreen open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
