import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/** Routes où la barre ferait doublon avec le contenu de la page. */
const HIDDEN_ON = new Set(['/devis', '/liens', '/contact']);

/**
 * Barre d'action mobile : deux gestes à portée de pouce. Elle apparaît après
 * un début de défilement et s'efface dès qu'une action de la page (marquée
 * `data-page-cta`) est à l'écran, pour ne jamais proposer deux fois la même
 * chose.
 */
export default function MobileBar() {
  const { pathname } = useLocation();
  const { openDialog } = useContactDialog();
  const [hidden, setHidden] = useState(true);
  const off = HIDDEN_ON.has(pathname.replace(/\/+$/, '') || '/');

  useEffect(() => {
    if (off) return undefined;
    const visible = new Set();
    const sync = () => setHidden(visible.size > 0 || window.scrollY < 320);
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) visible.add(entry.target);
                else visible.delete(entry.target);
              }
              sync();
            },
            { rootMargin: '0px 0px -96px 0px', threshold: 0.2 }
          );
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll('[data-page-cta]').forEach((t) => observer?.observe(t));
      sync();
    });
    window.addEventListener('scroll', sync, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('scroll', sync);
    };
  }, [pathname, off]);

  if (off) return null;

  return (
    <div
      inert={hidden ? '' : undefined}
      aria-hidden={hidden}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 px-3 lg:hidden',
        'transition-[transform,opacity] duration-slow ease-soft',
        hidden ? 'pointer-events-none translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
      )}
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 0.75rem)' }}
    >
      <div className="flex gap-1.5 rounded-full bg-shell p-1.5 shadow-lift ring-1 ring-inset ring-ink/10">
        <Link
          to="/devis"
          onClick={() => track(EVENTS.QUOTE_CTA, { source: 'mobile_bar' })}
          className="btn-solid flex min-h-[50px] flex-[1.3] items-center justify-center rounded-full text-[15px] font-medium transition-transform duration-200 active:scale-[0.97]"
        >
          Demander un devis
        </Link>
        <button
          type="button"
          onClick={() => openDialog('mobile_bar')}
          className="btn-soft flex min-h-[50px] flex-1 items-center justify-center rounded-full text-[15px] font-medium transition-[transform,background-color] duration-200 active:scale-[0.97]"
        >
          Nous joindre
        </button>
      </div>
    </div>
  );
}
