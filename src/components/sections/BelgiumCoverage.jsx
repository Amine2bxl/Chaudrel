import { useState } from 'react';
import Reveal from '@/lib/reveal';
import { BELGIUM_VIEWBOX, PROVINCES } from '@/data/belgium';
import { cn } from '@/lib/utils';

/**
 * Zone d'intervention : la carte et les provinces, à plat sur la nuit.
 *
 * À l'apparition, les provinces s'allument une à une en partant de Bruxelles
 * (une seule fois, CSS) ; le siège reste en bronze. La carte est une
 * illustration (`aria-hidden`) : la liste des provinces porte l'information.
 */
const BY_ID = Object.fromEntries(PROVINCES.map((p) => [p.id, p]));
const BXL = BY_ID.BE10;
/* Rang d'allumage : la distance au siège, de la plus proche à la plus lointaine. */
const ORDER = Object.fromEntries(
  [...PROVINCES]
    .sort((a, b) => Math.hypot(a.cx - BXL.cx, a.cy - BXL.cy) - Math.hypot(b.cx - BXL.cx, b.cy - BXL.cy))
    .map((p, i) => [p.id, i])
);

const REGIONS = [
  { name: 'Bruxelles-Capitale', ids: ['BE10'] },
  { name: 'Flandre', ids: ['BE25', 'BE23', 'BE21', 'BE22', 'BE24'] },
  { name: 'Wallonie', ids: ['BE31', 'BE32', 'BE33', 'BE34', 'BE35'] },
];

/**
 * `compact` (accueil) : titre, une ligne, trois régions en pastilles ;
 * survoler ou parcourir une région allume ses provinces sur la carte.
 */
export default function BelgiumCoverage({ className, compact = false, titleId }) {
  const [region, setRegion] = useState(null);
  const lit = new Set(REGIONS.find((r) => r.name === region)?.ids ?? []);

  const map = (
    <Reveal
      as="svg"
      viewBox={BELGIUM_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      data-region={region || undefined}
      className={cn(
        'be-map mx-auto w-full',
        compact ? 'max-w-[34rem] lg:col-span-7' : 'max-w-[30rem] lg:col-span-6 lg:max-w-none'
      )}
    >
      {PROVINCES.map((p) => (
        <path
          key={p.id}
          d={p.d}
          vectorEffect="non-scaling-stroke"
          style={{ '--d': `${ORDER[p.id] * 110}ms` }}
          className={cn(p.id === 'BE10' && 'is-home', lit.has(p.id) && 'is-lit')}
        />
      ))}
    </Reveal>
  );

  if (compact)
    return (
      <div className={cn('grid items-center gap-8 lg:grid-cols-12 lg:gap-12', className)}>
        <Reveal className="lg:col-span-5">
          <h2 id={titleId} className="t-h2 max-w-[14ch]">
            Toute la Belgique, <span className="t-accent">depuis Schaerbeek.</span>
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Régions">
            {REGIONS.map((r) => (
              <li key={r.name}>
                <button
                  type="button"
                  onPointerEnter={() => setRegion(r.name)}
                  onPointerLeave={() => setRegion(null)}
                  onFocus={() => setRegion(r.name)}
                  onBlur={() => setRegion(null)}
                  onClick={() => setRegion((v) => (v === r.name ? null : r.name))}
                  aria-pressed={region === r.name}
                  className={cn(
                    'press inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[0.9375rem] transition-[background-color,border-color] duration-150 ease-out',
                    region === r.name ? 'border-gilt/60 bg-gilt/[0.12]' : 'border-ink/15 hover:border-ink/30'
                  )}
                >
                  {r.name}
                  <span className="text-[0.75rem] tabular-nums text-muted">
                    {r.ids.length === 1 ? 'siège' : `${r.ids.length} provinces`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
        {map}
      </div>
    );

  return (
    <div className={cn('grid items-center gap-12 lg:grid-cols-12 lg:gap-16', className)}>
      {map}
      <div className="grid gap-8 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1 xl:grid-cols-3">
        {REGIONS.map((r, i) => (
          <Reveal key={r.name} delay={i * 40}>
            <h3 className="t-caps text-bronze-ink">{r.name}</h3>
            <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-ink/80">
              {r.ids.map((id) => (
                <li key={id}>{BY_ID[id].name}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
