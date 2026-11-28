import { useState } from 'react';
import Reveal from '@/lib/reveal';
import { BELGIUM_VIEWBOX, PROVINCES } from '@/data/belgium';
import { cn } from '@/lib/utils';

/**
 * Zone d'intervention : la Belgique, provinces dessinées depuis les contours
 * Eurostat (NUTS 2021). À l'apparition, elles s'allument une à une en
 * partant de Bruxelles (CSS, une seule fois). Illustration (`aria-hidden`) :
 * les noms des provinces portent l'information.
 */
const BY_ID = Object.fromEntries(PROVINCES.map((p) => [p.id, p]));
const BXL = BY_ID.BE10;
const ORDER = Object.fromEntries(
  [...PROVINCES]
    .sort((a, b) => Math.hypot(a.cx - BXL.cx, a.cy - BXL.cy) - Math.hypot(b.cx - BXL.cx, b.cy - BXL.cy))
    .map((p, i) => [p.id, i])
);

export const REGIONS = [
  { name: 'Bruxelles-Capitale', ids: ['BE10'] },
  { name: 'Flandre', ids: ['BE25', 'BE23', 'BE21', 'BE22', 'BE24'] },
  { name: 'Wallonie', ids: ['BE31', 'BE32', 'BE33', 'BE34', 'BE35'] },
];

export function BelgiumMap({ active, className }) {
  return (
    <Reveal from="fade" className={className}>
      <svg viewBox={BELGIUM_VIEWBOX} aria-hidden="true" focusable="false" className="be-map w-full">
        {PROVINCES.map((p) => (
          <path
            key={p.id}
            d={p.d}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            style={{ '--d': `${ORDER[p.id] * 110}ms` }}
            className={cn(active === p.id && 'is-on')}
          />
        ))}
        <g className="be-pin">
          <circle cx={BXL.cx} cy={BXL.cy} r="8" />
          <circle cx={BXL.cx} cy={BXL.cy} r="17" fill="none" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </Reveal>
  );
}

/** Carte + provinces par région ; survoler un nom allume la province. */
export default function BelgiumCoverage({ className }) {
  const [active, setActive] = useState(null);
  return (
    <div className={cn('grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8', className)}>
      <BelgiumMap active={active} className="mx-auto w-full max-w-[26rem] lg:col-span-6 lg:max-w-none" />
      <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
        {REGIONS.map((r) => (
          <div key={r.name}>
            <h3 className="t-label text-ink/55">{r.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
              {r.ids.map((id) => (
                <li
                  key={id}
                  onMouseEnter={() => setActive(id)}
                  onMouseLeave={() => setActive(null)}
                  className={cn('t-small cursor-default transition-colors duration-fast', active === id ? 'text-gold-light' : 'text-ink/80')}
                >
                  {BY_ID[id].name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
