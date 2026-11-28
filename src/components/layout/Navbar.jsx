import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { BRAND, NAV, NAV_MORE, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { useContactDialog } from '@/lib/contactDialog';
import { Button, Container } from '@/components/ui';
import { Logo } from '@/components/ui/Logo';

/** Deux traits qui deviennent une croix. */
function MenuIcon({ open }) {
  const bar = 'block h-px w-6 bg-ink transition-transform duration-300 ease-soft';
  return (
    <span className="relative flex h-6 w-6 flex-col items-center justify-center gap-[6px]" aria-hidden="true">
      <span className={cn(bar, open && 'translate-y-[3.5px] rotate-45')} />
      <span className={cn(bar, open && '-translate-y-[3.5px] -rotate-45')} />
    </span>
  );
}

/**
 * Barre de navigation : nuit pleine, cinq entrées et le devis. Au défilement,
 * elle laisse voir la page derrière elle. La page courante est soulignée d'un
 * trait bronze. Sur mobile, un menu plein écran descend sous la barre.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openDialog } = useContactDialog();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
        className={cn('site-nav fixed inset-x-0 top-0 z-50', (scrolled || open) && 'is-scrolled')}
        style={{ viewTransitionName: 'site-nav' }}
      >
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-5 py-3 text-[14px] text-cream focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
        >
          Aller au contenu
        </a>
        <Container className="flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link to="/" aria-label="Chaudrel Rénovation, accueil" className="flex-none rounded-md">
            <Logo />
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Navigation principale">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'nav-link rounded-md px-3 py-3 text-[14.5px] transition-colors duration-200 xl:px-3.5',
                    isActive ? 'text-ink' : 'text-ink/70 hover:text-ink'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => openDialog('navbar')}
              aria-label="Nous joindre : téléphone, WhatsApp, e-mail"
              title="Nous joindre"
              className="hidden h-10 w-10 place-items-center rounded-full text-ink/75 transition-[background-color,color,transform] duration-200 hover:bg-ink/10 hover:text-ink active:scale-[0.94] sm:grid"
            >
              <PhoneIcon width={17} height={17} aria-hidden="true" />
            </button>
            <Button
              to="/devis"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'navbar' })}
            >
              Demander un devis
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="grid h-11 w-11 place-items-center rounded-full transition-[background-color,transform] duration-200 hover:bg-ink/10 active:scale-[0.94] lg:hidden"
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </Container>
      </header>

      <div
        id="mobile-menu"
        data-open={open}
        className="menu-panel fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 overflow-y-auto bg-cream lg:hidden"
      >
        <Container as="nav" aria-label="Navigation mobile" className="flex min-h-full flex-col pb-10 pt-4">
          <ul className="divide-y divide-ink/10 border-b border-ink/10">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  tabIndex={open ? undefined : -1}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between py-4 font-display text-[1.9rem] leading-tight tracking-[-0.015em]',
                      isActive ? 'text-ink' : 'text-ink/70'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && <span aria-hidden="true" className="h-px w-8 bg-gold" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {NAV_MORE.map((item) => (
              <li key={item.to}>
                <Link to={item.to} tabIndex={open ? undefined : -1} className="t-small text-ink/75 link-under">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-3 pt-10">
            <Button
              to="/devis"
              size="lg"
              arrow
              tabIndex={open ? undefined : -1}
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'menu' })}
            >
              Demander un devis
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button
                href={`tel:${BRAND.phones[0].tel}`}
                variant="soft"
                size="lg"
                tabIndex={open ? undefined : -1}
                onClick={() => track(EVENTS.PHONE_CLICK, { source: 'menu' })}
              >
                Appeler
              </Button>
              <Button
                href={whatsappUrl()}
                variant="soft"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? undefined : -1}
                onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'menu' })}
              >
                WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
