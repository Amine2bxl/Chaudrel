import { useState } from 'react';
import Reveal from '@/lib/reveal';
import { BELGIUM_VIEWBOX, PROVINCES } from '@/data/belgium';
import { cn } from '@/lib/utils';

/**
 * Zone d'intervention : la carte, et les provinces en clair à côté.
 *
 * À l'apparition, les provinces s'allument une à une en partant de Bruxelles
 * (une seule fois, CSS). Survoler ou parcourir au clavier une province de la
 * liste l'allume sur la carte. La carte reste une illustration (`aria-hidden`).
 */
const BY_ID = Object.fromEntries(PROVINCES.map((p) => [p.id, p]));
const HOME = BY_ID.BE10;
/* Rang d'allumage : la distance au siège, de la plus proche à la plus lointaine. */
const ORDER = Object.fromEntries(
  [...PROVINCES]
    .sort((a, b) => Math.hypot(a.cx - HOME.cx, a.cy - HOME.cy) - Math.hypot(b.cx - HOME.cx, b.cy - HOME.cy))
    .map((p, i) => [p.id, i])
);
const LIST = [...PROVINCES].sort((a, b) => ORDER[a.id] - ORDER[b.id]);

export default function BelgiumCoverage({ className }) {
  const [active, setActive] = useState(null);

  return (
    <div className={cn('grid items-center gap-10 md:grid-cols-[1.1fr_1fr] lg:gap-16', className)}>
      <div className="mx-auto w-full max-w-[34rem]">
        <BelgiumSvg active={active} />
      </div>

      <ul className="grid grid-cols-2 gap-x-6 text-[15px]">
        {LIST.map((p) => {
          const on = active === p.id;
          return (
            <li key={p.id} className="border-b border-ink/10">
              <button
                type="button"
                aria-pressed={on}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
                className={cn(
                  'flex min-h-11 w-full items-center gap-3 py-2 text-left transition-colors duration-fast',
                  on || p.id === HOME.id ? 'text-ink' : 'text-ink/70 hover:text-ink'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-2 w-2 flex-none rounded-full transition-colors duration-fast',
                    on ? 'bg-bronze-deep' : p.id === HOME.id ? 'bg-bronze' : 'bg-bronze-light/70'
                  )}
                />
                <span className={cn(p.id === HOME.id && 'font-semibold')}>{p.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function BelgiumSvg({ active }) {
  return (
    <Reveal as="svg" from="fade" viewBox={BELGIUM_VIEWBOX} aria-hidden="true" focusable="false" className="be-map w-full">
      {PROVINCES.map((p) => (
        <path
          key={p.id}
          d={p.d}
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          style={{ '--d': `${ORDER[p.id] * 90 + 150}ms` }}
          className={cn(p.id === HOME.id && 'is-home', active === p.id && 'is-on')}
        />
      ))}
      <g className="be-pin">
        <circle cx={HOME.cx} cy={HOME.cy} r="7" />
        <circle cx={HOME.cx} cy={HOME.cy} r="16" fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </g>
    </Reveal>
  );
}
