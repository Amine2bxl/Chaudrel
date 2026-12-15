import { useState } from 'react';
import Reveal from '@/lib/reveal';
import { BELGIUM_VIEWBOX, PROVINCES } from '@/data/belgium';
import { cn } from '@/lib/utils';

/**
 * Zone d'intervention (accueil) : le titre, Bruxelles et les dix provinces
 * une à une (D-052, comme la PR 9, plus de regroupement par région), et la
 * carte. Survoler, parcourir au clavier ou toucher une entrée allume sa
 * province ; le siège reste en bronze, marqué d'un point.
 *
 * À l'apparition, les provinces s'allument une à une en partant de Bruxelles
 * (une seule fois, CSS). La carte est une illustration (`aria-hidden`) : la
 * liste porte l'information.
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

export default function BelgiumCoverage({ className, titleId }) {
  const [active, setActive] = useState(null);

  return (
    <div className={cn('grid items-center gap-8 lg:grid-cols-12 lg:gap-12', className)}>
      <Reveal className="lg:col-span-5">
        <h2 id={titleId} className="t-h2 max-w-[14ch]">
          Toute la Belgique, <span className="t-accent">depuis Schaerbeek.</span>
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Provinces">
          {LIST.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onPointerEnter={() => setActive(p.id)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((v) => (v === p.id ? null : p.id))}
                aria-pressed={active === p.id}
                className="press chip"
              >
                {p.name}
                {p.id === HOME.id && <span>siège</span>}
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal
        as="svg"
        viewBox={BELGIUM_VIEWBOX}
        aria-hidden="true"
        focusable="false"
        className="be-map mx-auto w-full max-w-[34rem] lg:col-span-7"
      >
        {PROVINCES.map((p) => (
          <path
            key={p.id}
            d={p.d}
            vectorEffect="non-scaling-stroke"
            style={{ '--d': `${ORDER[p.id] * 110}ms` }}
            className={cn(p.id === HOME.id && 'is-home', active === p.id && 'is-lit')}
          />
        ))}
        <g className="be-pin">
          <circle cx={HOME.cx} cy={HOME.cy} r="7" />
          <circle cx={HOME.cx} cy={HOME.cy} r="17" fill="none" vectorEffect="non-scaling-stroke" />
        </g>
      </Reveal>
    </div>
  );
}
