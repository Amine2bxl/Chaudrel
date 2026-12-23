import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '@/data/services';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { EVENTS, track } from '@/lib/analytics';
import { Button, TextLink } from '@/components/ui';

/**
 * Nos métiers en menu dépliant (D-055, demande client du 2026-12-23) : un
 * métier ouvert avec sa photo, une phrase et deux boutons dessous ; les huit
 * autres repliés en onglets pleins, sans photo, qui portent leur nom.
 *
 * Grand écran : des colonnes, le nom à 90° (lu de bas en haut), le pointeur
 * ouvre après un court arrêt, pour qu'une traversée n'ouvre pas tout au
 * passage. En dessous : des rangées, le nom à plat. Un seul bouton par
 * métier (`aria-expanded`), les liens n'existent que dans le métier ouvert.
 */
export default function TradesPanels({ className }) {
  const [active, setActive] = useState(0);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const hover = (i) => (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), 110);
  };
  /* Téléphone : le métier ouvert plus haut se replie et la page remonte ; on
     ramène l'onglet choisi sous la barre s'il est passé dessous. */
  const pick = (i) => (e) => {
    const tab = e.currentTarget;
    clearTimeout(timer.current);
    setActive(i);
    timer.current = setTimeout(() => {
      if (tab.getBoundingClientRect().top < 72) tab.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
  };
  const cancel = () => clearTimeout(timer.current);

  return (
    <ul className={cn('trades', className)} style={{ '--n': SERVICES.length }}>
      {SERVICES.map((s, i) => {
        const open = i === active;
        const id = `metier-${s.slug}`;
        return (
          <li key={s.slug} className="trade" data-open={open || undefined}>
            <h3 className="trade-head">
              <button
                type="button"
                id={`${id}-tab`}
                aria-expanded={open}
                aria-controls={id}
                onClick={pick(i)}
                onPointerEnter={hover(i)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && cancel()}
                className="trade-tab"
              >
                <span className="trade-name">{s.title}</span>
                <span aria-hidden="true" className="trade-sign" />
              </button>
            </h3>

            <div id={id} role="region" aria-labelledby={`${id}-tab`} className="trade-body" inert={open ? undefined : ''}>
              <div className="trade-inner">
                <div className="trade-photo">
                  <img
                    {...imageAttrs(s.image, '(min-width: 1024px) 56vw, 100vw')}
                    alt=""
                    width={s.imageW}
                    height={s.imageH}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-4 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
                  <p className="min-w-0 max-w-[30ch] text-balance font-display text-[1.25rem] leading-[1.2] lg:text-[1.5rem]">{s.excerpt}</p>
                  <div className="flex flex-none flex-wrap items-center gap-x-6 gap-y-3">
                    <Button
                      to={`/devis?metier=${s.slug}`}
                      onClick={() => track(EVENTS.QUOTE_CTA, { source: `trades_${s.slug}` })}
                    >
                      Devis gratuit
                    </Button>
                    <TextLink to={`/services/${s.slug}`} className="min-h-11">
                      Voir le métier
                    </TextLink>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
