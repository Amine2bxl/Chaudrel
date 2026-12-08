import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/data/services';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { ArrowIcon } from '@/components/ui';

/**
 * Index des métiers : une liste typographique, et la photo du métier survolé
 * qui change dans un cadre collé à droite. Pas de grille de cartes : on lit
 * les six métiers d'un coup d'œil, la photo vient en appui.
 * Sous 1024 px, chaque ligne porte sa vignette.
 */
export default function TradesIndex({ className }) {
  const [active, setActive] = useState(0);

  return (
    <div className={cn('grid gap-10 lg:grid-cols-12 lg:gap-12', className)}>
      <ol className="border-t border-ink/15 lg:col-span-7">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className="border-b border-ink/15">
            <Link
              to={`/services/${s.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group flex items-center gap-4 py-4 sm:gap-6 sm:py-5 lg:py-6"
            >
              <span className="h-16 w-16 flex-none overflow-hidden rounded-md bg-stone lg:hidden">
                <img
                  {...imageAttrs(s.image, '64px')}
                  alt=""
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="t-num hidden w-8 flex-none text-[14px] text-ink/50 lg:block">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    'block font-display text-[clamp(1.125rem,5.8vw,1.375rem)] font-bold uppercase leading-none [font-stretch:118%] sm:text-[1.75rem] lg:text-[2.125rem]',
                    'transition-[color,transform] duration-300 ease-soft lg:group-hover:translate-x-2',
                    active === i ? 'lg:text-ink' : 'lg:text-ink/45'
                  )}
                >
                  {s.title}
                </span>
                <span className="mt-1.5 block text-[15px] text-ink/70 lg:hidden">{s.excerpt}</span>
              </span>
              <span
                className={cn(
                  'hidden h-11 w-11 flex-none place-items-center rounded-md border sm:grid transition-[background-color,border-color,color,transform] duration-300 ease-soft',
                  active === i ? 'lg:border-ink lg:bg-ink lg:text-paper' : 'border-ink/15',
                  'group-hover:translate-x-0.5'
                )}
              >
                <ArrowIcon size={14} />
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {/* Le cadre : toutes les photos empilées, une seule visible. */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone">
            {SERVICES.map((s, i) => (
              <img
                key={s.slug}
                {...imageAttrs(s.image, '36vw')}
                alt=""
                width="900"
                height="1125"
                loading="lazy"
                decoding="async"
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-soft',
                  active === i ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                )}
              />
            ))}
            <p className="glass absolute inset-x-4 bottom-4 rounded-md px-4 py-3 text-[15px] text-ink">
              {SERVICES[active].excerpt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
