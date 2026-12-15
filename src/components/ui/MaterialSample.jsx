import { useRef, useState } from 'react';
import GEO from '@/data/materials-3d.json';
import { cn } from '@/lib/utils';

const url = (id, rest) => `/photos/mat3d/${id}${rest ? '-rest' : ''}.webp`;

/**
 * Un échantillon modélisé dans Blender (`scripts/blender/materials.py`), posé
 * sur sa tuile de studio. Au repos : une seule image légère. Au premier
 * survol (ou appui), la bande de toutes les vues se charge ; la position du
 * pointeur sur la tuile choisit alors la vue, l'échantillon tourne sous la
 * main. Au toucher : glisser le doigt dessus. Rien ne bouge seul.
 */
export default function MaterialSample({ material: m, className }) {
  const strip = useRef(null);
  const [state, setState] = useState('rest'); // rest | loading | ready

  const show = (f) => {
    if (strip.current) strip.current.style.transform = `translateX(${(-100 * f) / GEO.frames}%)`;
  };
  const load = () => state === 'rest' && setState('loading');
  const scrub = (e) => {
    if (e.pointerType !== 'mouse' && !e.buttons) return;
    const r = e.currentTarget.getBoundingClientRect();
    show(Math.min(GEO.frames - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * (GEO.frames - 1)))));
  };

  return (
    <div
      role="img"
      aria-label={`${m.name}, échantillon en volume`}
      onPointerEnter={load}
      onPointerDown={load}
      onPointerMove={scrub}
      onPointerLeave={(e) => e.pointerType === 'mouse' && show(GEO.rest)}
      className={cn('mat-tile relative aspect-square touch-pan-y overflow-hidden rounded-card', className)}
    >
      <img
        src={url(m.id, true)}
        alt=""
        width={GEO.size}
        height={GEO.size}
        loading="lazy"
        decoding="async"
        draggable="false"
        className={cn('absolute inset-0 h-full w-full', state === 'ready' && 'invisible')}
      />
      {state !== 'rest' && (
        <div className="absolute inset-0">
          <img
            ref={strip}
            src={url(m.id)}
            alt=""
            draggable="false"
            onLoad={() => setState('ready')}
            style={{ width: `${GEO.frames * 100}%`, transform: `translateX(${(-100 * GEO.rest) / GEO.frames}%)` }}
            className={cn('absolute inset-y-0 left-0 h-full max-w-none', state !== 'ready' && 'invisible')}
          />
        </div>
      )}
    </div>
  );
}
