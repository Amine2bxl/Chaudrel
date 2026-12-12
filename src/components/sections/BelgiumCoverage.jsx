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

export default function BelgiumCoverage({ className }) {
  return (
    <div className={cn('grid items-center gap-12 lg:grid-cols-12 lg:gap-16', className)}>
      <Reveal as="svg" viewBox={BELGIUM_VIEWBOX} aria-hidden="true" focusable="false" className="be-map mx-auto w-full max-w-[30rem] lg:col-span-6 lg:max-w-none">
        {PROVINCES.map((p) => (
          <path
            key={p.id}
            d={p.d}
            vectorEffect="non-scaling-stroke"
            style={{ '--d': `${ORDER[p.id] * 110}ms` }}
            className={cn(p.id === 'BE10' && 'is-home')}
          />
        ))}
      </Reveal>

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
