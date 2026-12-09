import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/data/services';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * Les métiers en panneaux photo : un panneau ouvert, les autres repliés en
 * bandes étroites qui portent leur nom. Survol ou focus clavier : le panneau
 * s'ouvre ; clic : la page du métier. Au toucher, le premier appui ouvre, le
 * second entre. Colonnes sur grand écran, bandes empilées en dessous.
 * Structure inspirée de « Hover Expand » (smoothui.dev, via 21st.dev),
 * réécrite en CSS : seul `flex-grow` s'anime.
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
    <ul className={cn('flex h-[38rem] flex-col gap-2 lg:h-[34rem] lg:flex-row', className)}>
      {SERVICES.map((s, i) => {
        const open = i === active;
        return (
          <li
            key={s.slug}
            className="relative min-h-0 min-w-0 overflow-hidden rounded-lg bg-stone transition-[flex-grow] duration-700 ease-soft motion-reduce:transition-none"
            style={{ flexGrow: open ? 6 : 1, flexBasis: 0 }}
          >
            <Link
              to={`/services/${s.slug}`}
              onMouseEnter={() => canHover && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={(e) => {
                if (!canHover && !open) {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              className="on-dark group absolute inset-0 block text-paper"
            >
              <img
                {...imageAttrs(s.image, '(min-width: 1024px) 50vw, 100vw')}
                alt=""
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-night/10" />
              {/* Replié : voile plein, pour que le nom reste lisible sur une photo claire. */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 bg-night/45 transition-opacity duration-500',
                  open ? 'opacity-0' : 'opacity-100'
                )}
              />

              {/* Replié : le nom seul (vertical en colonnes, à plat en bandes). */}
              <span
                aria-hidden={open}
                className={cn(
                  'absolute whitespace-nowrap text-[15px] font-medium transition-opacity duration-300',
                  'left-5 top-1/2 -translate-y-1/2',
                  'lg:bottom-6 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:[writing-mode:vertical-rl]',
                  open ? 'opacity-0' : 'opacity-100 delay-200'
                )}
              >
                {s.title}
              </span>

              {/* Ouvert : le nom en grand et une phrase. */}
              <span
                aria-hidden={!open}
                className={cn(
                  'absolute inset-x-5 bottom-5 transition-[opacity,transform] duration-500 ease-soft sm:inset-x-7 sm:bottom-7',
                  open ? 'translate-y-0 opacity-100 delay-200' : 'pointer-events-none translate-y-2 opacity-0'
                )}
              >
                <span className="block font-display text-[1.75rem] leading-[1.1] sm:text-[2.25rem]">{s.title}</span>
                <span className="mt-2 block max-w-[34ch] text-[15px] text-paper/80">{s.excerpt}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
