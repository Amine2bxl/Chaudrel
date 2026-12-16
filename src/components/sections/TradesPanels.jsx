import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/data/services';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * Nos métiers en panneaux photo, repris de la PR 9 (demande client du
 * 2026-12-15) : un panneau ouvert, les autres repliés en bandes étroites
 * qui portent leur nom. Survol ou focus clavier : le panneau s'ouvre ; clic :
 * la page du métier. Au toucher, le premier appui ouvre, le second entre.
 * Colonnes sur grand écran, bandes empilées en dessous (demande client du
 * 2026-12-16, D-054 : la section reprend la verticale sur téléphone ; 46 px
 * par bande repliée au moins, la cible tactile). Structure inspirée de
 * « Hover Expand » (smoothui.dev, via 21st.dev), réécrite en CSS : seul
 * `flex-grow` s'anime.
 */
export default function TradesPanels({ className }) {
  const [active, setActive] = useState(0);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <>
      <ul className={cn('flex h-[44rem] flex-col gap-1.5 sm:h-[48rem] lg:h-[34rem] lg:flex-row lg:gap-2', className)}>
        {SERVICES.map((s, i) => {
          const open = i === active;
          return (
            <li
              key={s.slug}
              className="relative min-h-0 min-w-0 overflow-hidden rounded-card bg-linen transition-[flex-grow] duration-700 ease-out motion-reduce:transition-none"
              style={{ flexGrow: open ? 6 : 1, flexBasis: 0 }}
            >
              <Link
                to={`/services/${s.slug}`}
                onMouseEnter={() => canHover && setActive(i)}
                // Clavier seulement : au toucher, le focus précède le clic et
                // ouvrirait le panneau avant que le premier appui soit lu.
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(i)}
                onClick={(e) => {
                  if (!canHover && !open) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                className="group absolute inset-0 block text-ink"
              >
                <img
                  {...imageAttrs(s.image, '(min-width: 1320px) 800px, (min-width: 1024px) 60vw, 100vw')}
                  alt=""
                  width={s.imageW}
                  height={s.imageH}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Replié : voile plein, pour que le nom reste lisible sur une photo claire. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-0 bg-charcoal/55 transition-opacity duration-500',
                    open ? 'opacity-0' : 'opacity-100',
                  )}
                />

                {/* Replié : le nom seul (vertical en colonnes, à plat en bandes). */}
                <span
                  aria-hidden={open}
                  className={cn(
                    'absolute whitespace-nowrap text-[0.875rem] font-medium tracking-[0.005em] transition-opacity duration-300',
                    'left-5 top-1/2 -translate-y-1/2',
                    'lg:bottom-6 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:[writing-mode:vertical-rl]',
                    open ? 'opacity-0' : 'opacity-100 delay-200',
                  )}
                >
                  {s.title}
                </span>

                {/* Ouvert : le nom en grand, rien d'autre. */}
                <span
                  aria-hidden={!open}
                  className={cn(
                    'absolute bottom-4 left-4 max-w-[calc(100%-2rem)] transition-[opacity,transform] duration-500 ease-out sm:bottom-6 sm:left-6 sm:max-w-[calc(100%-3rem)]',
                    open ? 'translate-y-0 opacity-100 delay-200' : 'pointer-events-none translate-y-2 opacity-0',
                  )}
                >
                  <span className="card-label whitespace-nowrap px-3.5 py-2 font-display text-[1.125rem] tracking-[-0.01em] sm:px-4 sm:py-2.5 sm:text-[1.375rem]">{s.title}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
