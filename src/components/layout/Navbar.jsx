import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { BRAND, NAV } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { useContactDialog } from '@/lib/contactDialog';
import { EASE } from '@/lib/motion';
import { Button } from '@/components/ui';
import { Logo } from '@/components/ui/Logo';

/** Deux traits qui deviennent une croix. */
function MenuIcon({ open }) {
  const bar = 'block h-px w-5 bg-current transition-transform duration-300 ease-soft';
  return (
    <span aria-hidden="true" className="relative flex h-5 w-5 flex-col items-center justify-center gap-[5px]">
      <span className={cn(bar, open && 'translate-y-[3px] rotate-45')} />
      <span className={cn(bar, open && '-translate-y-[3px] -rotate-45')} />
    </span>
  );
}

/**
 * Une seule barre pour tout le site, calée sur la grille de la page : logo,
 * liens au centre exact (grille 1fr / auto / 1fr), actions à droite.
 * Sur la photo d'ouverture, elle est transparente et crème ; dès qu'on défile,
 * un voile crème se pose et tout passe à l'encre (CSS `animation-timeline`,
 * aucun script au défilement). Tout suit `currentColor`. `onPhoto` = la page
 * ouvre sur une photo ; sinon voile et encre d'emblée.
 * La page courante porte un trait doré ; le survol trace un trait fin.
 */
export default function Navbar({ onPhoto = true }) {
  const [open, setOpen] = useState(false);
  const { openDialog } = useContactDialog();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  // Menu ouvert : la page derrière ne défile plus, Échap le referme.
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        data-open={open || undefined}
        className={cn('site-header fixed inset-x-0 top-0 z-50', onPhoto && 'on-photo')}
      >
        <div aria-hidden="true" className="nav-veil absolute inset-0 -z-10" />

        <a
          href="#main"
          className="sr-only text-[14px] font-medium focus:not-sr-only focus:absolute focus:left-5 focus:top-3 focus:z-50 focus:rounded focus:bg-cream focus:px-4 focus:py-2.5 focus:text-ink"
        >
          Aller au contenu
        </a>

        {/* Le nom de transition vit sur la rangée, pas sur <header> : il fait de
          son porteur une « backdrop root », et le flou du voile ne verrait plus
          la page derrière. */}
        <div
          className="mx-auto grid h-16 max-w-page grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-8 lg:h-[76px] lg:grid-cols-[1fr_auto_1fr] lg:px-12"
          style={{ viewTransitionName: 'site-nav' }}
        >
          <Link to="/" aria-label="Chaudrel - accueil" className="justify-self-start">
            <Logo tone="current" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'group relative block py-2 text-[14px] font-medium tracking-[0.01em] transition-opacity duration-200',
                        isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute inset-x-0 bottom-0 h-px origin-left transition-transform duration-300 ease-soft',
                            isActive ? 'scale-x-100 bg-gold' : 'scale-x-0 bg-current group-hover:scale-x-100',
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center justify-self-end lg:flex">
            {/* Une seule action de contact : l'icône ouvre la fenêtre qui porte
              tous les canaux (appel, WhatsApp, e-mail, adresse). */}
            <button
              type="button"
              onClick={() => openDialog('navbar')}
              aria-label="Nous joindre"
              title="Nous joindre"
              className="grid h-10 w-10 place-items-center rounded opacity-75 transition-[background-color,opacity,transform] duration-200 hover:bg-gold/15 hover:opacity-100 active:scale-[0.96]"
            >
              <PhoneIcon width={16} height={16} aria-hidden="true" />
            </button>
            <span aria-hidden="true" className="mx-4 h-5 w-px bg-current opacity-20" />
            <Button
              to="/devis"
              variant="outlineGold"
              size="sm"
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'navbar' })}
            >
              Demander un devis
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex h-11 items-center gap-3 rounded px-2 text-[14px] font-medium tracking-[0.01em] transition-[background-color,transform] duration-200 hover:bg-gold/15 active:scale-[0.96] lg:hidden"
          >
            {open ? 'Fermer' : 'Menu'}
            <MenuIcon open={open} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="nav-sheet fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto text-ink lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.18, ease: EASE } }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <nav aria-label="Navigation mobile" className="flex min-h-full flex-col px-5 pb-8 pt-4 sm:px-8">
              <motion.ul
                className="divide-y divide-ink/10 border-b border-ink/10"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
              >
                {NAV.map((item) => (
                  <motion.li
                    key={item.to}
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between gap-4 py-4 font-display text-[2rem] leading-tight tracking-[-0.015em] transition-colors duration-200',
                          isActive ? 'text-ink' : 'text-ink/70 active:text-ink',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />}
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                className="mt-auto flex flex-col gap-3 pt-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.2 }}
              >
                <Button to="/devis" size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'menu' })}>
                  Demander un devis gratuit
                </Button>
                <Button variant="outline" size="lg" onClick={() => openDialog('menu')}>
                  Nous joindre
                </Button>
                <a
                  href={`tel:${BRAND.phones[0].tel}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'menu' })}
                  className="t-small mt-3 self-center tabular-nums text-ink/70 transition-colors duration-200 hover:text-ink"
                >
                  {BRAND.phones[0].name} · {BRAND.phones[0].number}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
