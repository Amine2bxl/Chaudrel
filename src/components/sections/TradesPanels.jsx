import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/data/services';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import ServiceCard from '@/components/ui/ServiceCard';

/**
 * Nos métiers en panneaux photo, repris de la PR 9 (demande client du
 * 2026-12-15) : un panneau ouvert, les autres repliés en bandes étroites
 * qui portent leur nom. Survol ou focus clavier : le panneau s'ouvre ; clic :
 * la page du métier. Au toucher, le premier appui ouvre, le second entre.
 * Colonnes sur grand écran, structure inspirée de « Hover Expand »
 * (smoothui.dev, via 21st.dev), réécrite en CSS : seul `flex-grow` s'anime.
 * En dessous (D-050) : une rangée de tuiles photo qui défile, deux et demie
 * visibles, au lieu de neuf bandes empilées.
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
      <ul
        className={cn(
          '-mx-gutter flex snap-x snap-mandatory scroll-px-gutter gap-3 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] lg:hidden',
          className,
        )}
      >
        {SERVICES.map((s) => (
          <li key={s.slug} className="w-[42%] flex-none snap-start sm:w-[30%]">
            <ServiceCard service={s} small ratio="aspect-[3/4]" sizes="(min-width: 640px) 30vw, 42vw" />
          </li>
        ))}
      </ul>
      <ul className={cn('hidden h-[34rem] gap-2 lg:flex', className)}>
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
                  {...imageAttrs(s.image, '(min-width: 1024px) 50vw, 100vw')}
                  alt=""
                  width={s.imageW}
                  height={s.imageH}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span aria-hidden="true" className="veil-bottom absolute inset-0" />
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
                    'absolute whitespace-nowrap text-[0.9375rem] font-medium transition-opacity duration-300',
                    'left-5 top-1/2 -translate-y-1/2',
                    'lg:bottom-6 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:[writing-mode:vertical-rl]',
                    open ? 'opacity-0' : 'opacity-100 delay-200',
                  )}
                >
                  {s.title}
                </span>

                {/* Ouvert : le nom en grand et une phrase. */}
                <span
                  aria-hidden={!open}
                  className={cn(
                    'absolute inset-x-5 bottom-5 transition-[opacity,transform] duration-500 ease-out sm:inset-x-7 sm:bottom-7 lg:inset-x-8 lg:bottom-8',
                    open ? 'translate-y-0 opacity-100 delay-200' : 'pointer-events-none translate-y-2 opacity-0',
                  )}
                >
                  <span className="block font-display text-[1.75rem] leading-[1.1] tracking-[-0.01em] sm:text-[2.25rem] lg:text-[2.625rem]">
                    {s.title}
                  </span>
                  <span className="mt-2 block max-w-[34ch] text-[0.9375rem] text-ink/80">{s.excerpt}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
