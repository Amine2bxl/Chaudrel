import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { Button } from '@/components/ui';
import { BRAND, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/** Routes où la barre ferait doublon avec le contenu de la page. */
const HIDDEN_ON = new Set(['/devis', '/liens']);

/**
 * Dock mobile : les trois gestes qui comptent, à portée de pouce.
 * Devis (large, bronze), appeler Matteo, WhatsApp.
 *
 * Il s'efface sur le premier écran (le hero porte ses boutons) et dès qu'un
 * bloc d'action de la page est visible : les blocs se déclarent avec
 * `data-page-cta`, aucune liste à tenir ici.
 */
export default function MobileBar() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (HIDDEN_ON.has(pathname)) return undefined;

    const visible = new Set();
    const sync = () => setHidden(visible.size > 0 || window.scrollY < 240);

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
            { rootMargin: '0px 0px -96px 0px', threshold: 0.2 },
          );

    // Le DOM de la route vient d'être remplacé : on attend la peinture.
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
  }, [pathname]);

  if (HIDDEN_ON.has(pathname)) return null;

  const [main] = BRAND.phones;
  const tab = hidden ? -1 : undefined;
  const side = { width: 52, height: 52, flex: 'none' };

  return (
    <div
      aria-hidden={hidden}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 px-2.5 lg:hidden',
        'transition-[transform,opacity] duration-slow ease-soft motion-reduce:transition-none',
        hidden ? 'pointer-events-none translate-y-6 opacity-0' : 'translate-y-0 opacity-100',
      )}
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 0.625rem)' }}
    >
      <div className="glass mx-auto flex max-w-md items-center gap-1 rounded-md bg-night/60 p-1.5">
        <Button
          to="/devis"
          tabIndex={tab}
          onClick={() => track(EVENTS.QUOTE_CTA, { source: 'mobile_bar' })}
          sx={{ flex: 1, height: 52 }}
        >
          Estimer mon projet
        </Button>
        <IconButton
          href={`tel:${main.tel}`}
          tabIndex={tab}
          aria-label={`Appeler ${main.name}`}
          onClick={() => track(EVENTS.PHONE_CLICK, { source: 'mobile_bar' })}
          sx={side}
        >
          <PhoneIcon width={20} height={20} aria-hidden="true" />
        </IconButton>
        <IconButton
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tab}
          aria-label="WhatsApp"
          onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'mobile_bar' })}
          sx={side}
        >
          <WhatsappIcon width={20} height={20} aria-hidden="true" />
        </IconButton>
      </div>
    </div>
  );
}
