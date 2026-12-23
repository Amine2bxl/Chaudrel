import { useState } from 'react';
import { Button } from '@/components/ui';
import { BRAND, CTA } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import Reveal from '@/lib/reveal';
import { BELGIUM_VIEWBOX, PROVINCES } from '@/data/belgium';
import { cn } from '@/lib/utils';

/**
 * Zone d'intervention (accueil) : le titre, Bruxelles et les dix provinces
 * une à une en légende (D-052, D-053), et la carte, tramée de points fins
 * (D-053 : plus d'aplats « dessin »). Survoler, parcourir au clavier ou
 * toucher une ligne allume sa province ; le siège reste en bronze, marqué
 * d'un point.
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
        <p className="t-lead mt-4 max-w-[44ch] text-ink/85">{BRAND.zoneSentence}</p>
        {/* D-053 : une légende en deux colonnes plutôt qu'un nuage de
            pastilles. Chaque ligne allume sa province. */}
        <ul className="mt-7 hidden grid-cols-2 gap-x-6 sm:grid border-t border-ink/[0.1]" aria-label="Provinces">
          {LIST.map((p) => (
            <li key={p.id} className="border-b border-ink/[0.1]">
              <button
                type="button"
                onPointerEnter={() => setActive(p.id)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((v) => (v === p.id ? null : p.id))}
                aria-pressed={active === p.id}
                className="group flex min-h-11 w-full items-center gap-2.5 py-2 text-left text-[0.875rem] leading-tight text-ink/80 transition-colors duration-hover ease-out hover:text-ink aria-pressed:text-gilt sm:text-[0.9375rem]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-2 flex-none rounded-[2px] transition-colors duration-hover ease-out',
                    p.id === HOME.id ? 'bg-bronze' : 'bg-ink/20 group-hover:bg-gilt/60 group-aria-pressed:bg-gilt'
                  )}
                />
                <span className="min-w-0 flex-1">{p.name}</span>
                {p.id === HOME.id && <span className="t-caps flex-none text-[11px] text-gilt">Siège</span>}
              </button>
            </li>
          ))}
        </ul>
        <Button to={CTA.to} arrow className="mt-7" onClick={() => track(EVENTS.QUOTE_CTA, { source: 'home_zone' })}>
          {CTA.label}
        </Button>
      </Reveal>

      <Reveal
        as="svg"
        viewBox={BELGIUM_VIEWBOX}
        aria-hidden="true"
        focusable="false"
        className="be-map mx-auto w-full max-w-[34rem] lg:col-span-7"
      >
        <defs>
          <pattern id="be-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="2.4" />
          </pattern>
        </defs>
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
