import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { BRAND, NAV, whatsappUrl } from '@/data/site';
import SocialLinks from '@/components/layout/SocialLinks';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { useContactDialog } from '@/lib/contactDialog';
import { EASE, SPRING } from '@/lib/motion';
import { Button } from '@/components/ui';
import { Logo } from '@/components/ui/Logo';

/** Deux traits qui deviennent une croix. */
function MenuIcon({ open }) {
  const bar = 'block h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-300 ease-soft';
  return (
    <span className="relative flex h-6 w-6 flex-col items-center justify-center gap-[5px]">
      <span className={cn(bar, open && 'translate-y-[3.25px] rotate-45')} />
      <span className={cn(bar, open && '-translate-y-[3.25px] -rotate-45')} />
    </span>
  );
}

/**
 * Îlot de navigation : une barre de verre papier qui flotte au-dessus de tout,
 * la même sur chaque page. Le logo, cinq liens, et une seule action forte :
 * le devis. Le téléphone ouvre la fenêtre qui porte tous les canaux.
 * Sous 1024 px : logo, devis, menu plein écran.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const { openDialog } = useContactDialog();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  // Menu ouvert : la page derrière ne défile plus ; Échap le ferme.
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (to) => pathname.startsWith(to);
  const pill = hovered ?? NAV.find((n) => isActive(n.to))?.to;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: 'site-nav' }}>
        <a
          href="#main"
          className="sr-only rounded-md bg-ink px-5 py-3 text-[14px] font-semibold text-paper focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70]"
        >
          Aller au contenu
        </a>

        <div
          className="glass mx-auto mt-2.5 flex h-[60px] w-[calc(100%-1.25rem)] max-w-[1296px] items-center justify-between gap-4 rounded-md bg-night/60 pl-4 pr-2 sm:mt-3 sm:pl-5"
        >
          <Link to="/" aria-label="Chaudrel Rénovation - accueil" className="tap flex-none rounded-sm">
            <Logo tone="ink" />
          </Link>

          <nav
            className="hidden items-center lg:flex"
            aria-label="Navigation principale"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onMouseEnter={() => setHovered(item.to)}
                onFocus={() => setHovered(item.to)}
                onBlur={() => setHovered(null)}
                className={({ isActive: active }) =>
                  cn(
                    'relative isolate rounded-md px-3.5 py-2.5 text-[14px] font-medium transition-colors duration-200 xl:px-4',
                    active ? 'text-ink' : 'text-ink/70 hover:text-ink',
                  )
                }
              >
                {pill === item.to && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={SPRING}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-md bg-ink/[0.06]"
                  />
                )}
                {item.label}
                {isActive(item.to) && (
                  <span aria-hidden="true" className="absolute inset-x-3.5 bottom-1 h-px bg-bronze-deep xl:inset-x-4" />
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openDialog('navbar')}
              aria-label="Nous joindre"
              title="Nous joindre"
              className="hidden h-11 w-11 place-items-center rounded-md text-ink/75 transition-[background-color,color,transform] duration-200 hover:bg-ink/[0.06] hover:text-ink active:scale-[0.94] sm:grid"
            >
              <PhoneIcon width={18} height={18} aria-hidden="true" />
            </button>
            <Button
              to="/devis"
              size="sm"
              className="px-3.5 sm:px-4"
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'navbar' })}
            >
              <span>
                Devis<span className="hidden sm:inline"> gratuit</span>
              </span>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="grid h-11 w-11 place-items-center rounded-md transition-[background-color,transform] duration-200 hover:bg-ink/[0.06] active:scale-[0.94] lg:hidden"
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 bg-night/55 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE } }}
            transition={{ duration: 0.28, ease: EASE }}
          />
        )}
        {open && (
          <motion.div
            key="menu"
            id="mobile-menu"
            className="fixed inset-x-2.5 bottom-2.5 top-[82px] z-40 overflow-y-auto rounded-lg bg-paper shadow-lift ring-1 ring-ink/[0.06] lg:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -6,
              transition: { duration: 0.16, ease: EASE },
            }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <nav aria-label="Navigation mobile" className="flex min-h-full flex-col p-5 sm:p-7">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{
                  show: {
                    transition: { staggerChildren: 0.04, delayChildren: 0.04 },
                  },
                }}
              >
                {NAV.map((item) => (
                  <motion.li
                    key={item.to}
                    className="border-b border-ink/10"
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive: active }) =>
                        cn(
                          'flex items-center justify-between gap-4 py-4 font-display text-[1.625rem] leading-[1.1]',
                          active ? 'text-ink' : 'text-ink/70',
                        )
                      }
                    >
                      {({ isActive: active }) => (
                        <>
                          {item.label}
                          {active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-bronze" />}
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-auto grid gap-2.5 pt-10">
                <Button to="/devis" size="lg" block onClick={() => track(EVENTS.QUOTE_CTA, { source: 'menu' })}>
                  Estimer mon projet
                </Button>
                <div className="grid grid-cols-2 gap-2.5">
                  <Button
                    href={`tel:${BRAND.phones[0].tel}`}
                    variant="ghost"
                    size="lg"
                    icon={PhoneIcon}
                    onClick={() => track(EVENTS.PHONE_CLICK, { source: 'menu' })}
                  >
                    {BRAND.phones[0].name}
                  </Button>
                  <Button
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="lg"
                    icon={WhatsappIcon}
                    onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'menu' })}
                  >
                    WhatsApp
                  </Button>
                </div>
                <SocialLinks source="menu" className="mt-2 gap-x-6 border-t border-ink/10 pt-2" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
