import { useId, useState } from 'react';
import { imageAttrs, SIZES } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { PhotoSlot } from '@/components/ui';
import { PROJECTS } from '@/data/projects';
import { cn } from '@/lib/utils';

/**
 * Comparateur avant / après : l'après glisse sur l'avant. Commande native
 * (`input type=range`) : clavier, toucher et lecteurs d'écran sans code en
 * plus. N'accepte qu'une paire prise du même point de vue (projects.js).
 */
export default function BeforeAfter({ before, after, ratio = 'aspect-[3/2]', className }) {
  const [v, setV] = useState(50);
  const [used, setUsed] = useState(false);
  const id = useId();
  return (
    <figure className={className}>
      <div className={cn('frame relative select-none', ratio)} style={{ '--ba': `${v}%` }}>
        <img {...imageAttrs(before.src, SIZES.half)} alt={before.alt} width={before.w} height={before.h} loading="lazy" className="absolute inset-0" />
        <img
          {...imageAttrs(after.src, SIZES.half)}
          alt={after.alt}
          width={after.w}
          height={after.h}
          loading="lazy"
          className="ba-after absolute inset-0"
        />
        <span aria-hidden="true" className="ba-handle pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white/90">
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bark/80 text-white shadow-lift ring-1 ring-white/50">
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M5 1 1 5l4 4M13 1l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
        <span className="t-label absolute left-3 top-3 rounded-full bg-bark/75 px-2.5 py-1 text-white">Avant</span>
        <span className="t-label absolute right-3 top-3 rounded-full bg-bark/75 px-2.5 py-1 text-white">Après</span>
        <label htmlFor={id} className="sr-only">
          Comparer avant et après : part de la photo « après » affichée
        </label>
        <input
          id={id}
          type="range"
          min="0"
          max="100"
          value={v}
          onChange={(e) => {
            setV(Number(e.target.value));
            if (!used) {
              setUsed(true);
              track(EVENTS.BEFORE_AFTER_USE);
            }
          }}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </figure>
  );
}

/** Les paires valides de toutes les réalisations. */
export const BEFORE_AFTER_PAIRS = PROJECTS.filter((p) => p.beforeAfter).map((p) => ({ project: p, ...p.beforeAfter }));

/** Emplacement d'une paire à venir : même cadre, deux dessins identifiés. */
export function BeforeAfterSlot({ className }) {
  return (
    <div className={cn('grid gap-4 sm:grid-cols-2', className)}>
      <PhotoSlot ratio="aspect-[3/2]" subject="Avant : la pièce ou la façade telle qu’elle était, cadrée depuis un repère fixe" />
      <PhotoSlot ratio="aspect-[3/2]" subject="Après : le même lieu, même angle, même focale, une fois le chantier livré" />
    </div>
  );
}
