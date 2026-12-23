import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { consent, setConsent } from '@/lib/analytics';

/**
 * Bandeau cookies (D-053) : discret, une ligne et deux boutons, en bas à
 * gauche sur ordinateur, au-dessus de la barre d'onglets sur téléphone. Il
 * n'apparaît qu'une fois que l'on commence à descendre dans la page, et plus
 * jamais une fois le choix fait. Le texte dit la vérité : le site ne dépose
 * aucun cookie publicitaire ni pisteur ; « Accepter » n'autorise qu'une mesure
 * d'audience future (voir `track`).
 */
export default function CookieNotice() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    const onScroll = () => {
      // Accueil : après le hero épinglé, dont il couvrirait la carte et l'accès direct.
      const from = document.querySelector('.door-hero') ? window.innerHeight * 1.15 : 240;
      if (window.scrollY < from) return;
      window.removeEventListener('scroll', onScroll);
      show();
    };
    if (!consent()) window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('consent:reset', show);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('consent:reset', show);
    };
  }, []);

  if (!open) return null;

  const choose = (value) => {
    setConsent(value);
    setLeaving(true);
    window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, 200);
  };

  return (
    <section aria-label="Cookies" className="cookie-note" data-leaving={leaving || undefined}>
      <p className="text-[0.875rem] leading-snug text-ink/85">
        Aucun cookie publicitaire ni pisteur.{' '}
        <Link to="/cookies" className="link-line whitespace-nowrap text-ink">
          En savoir plus
        </Link>
      </p>
      <div className="flex flex-none gap-2">
        <button
          type="button"
          onClick={() => choose('refused')}
          className="press h-8 rounded-tag px-3 text-[0.8125rem] font-medium text-ink/80 ring-1 ring-inset ring-ink/[0.16] transition-colors duration-hover ease-out hover:text-ink"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="press h-8 rounded-tag bg-gilt/[0.14] px-3 text-[0.8125rem] font-medium text-gilt ring-1 ring-inset ring-gilt/50 transition-colors duration-hover ease-out hover:bg-gilt/[0.22]"
        >
          Accepter
        </button>
      </div>
    </section>
  );
}
