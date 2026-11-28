import { useEffect, useRef, useState } from 'react';
import House3D, { CAMERAS, SERVICE_CAMERA, SERVICE_PARTS } from '@/components/sections/House3D';
import { SERVICES } from '@/data/services';
import { cn } from '@/lib/utils';

const SHORT = {
  'renovation-complete': 'Toute la maison',
  'finitions-interieures': 'Intérieur',
  'amenagement-exterieur': 'Extérieur',
  toiture: 'Toiture',
  facade: 'Façade',
  piscine: 'Piscine',
};
export const serviceShort = (slug) => SHORT[slug] ?? SERVICES.find((s) => s.slug === slug)?.title;

/**
 * La maquette interactive : la maison, ses repères cliquables et le clic
 * direct sur ses parties. `selected` = slug du métier (ou null pour la vue
 * d'ensemble). Les repères sont projetés depuis la scène 3D vers une couche
 * 2D au-dessus d'elle : ils restent nets et toujours visibles.
 *
 * Commande pour le pointeur seulement (aria-hidden) : la liste des métiers
 * voisine reste le contrôle accessible au clavier et aux lecteurs d'écran.
 */
export default function HouseExplorer({ selected, onSelect, pins = true, className, boxClassName }) {
  const wrap = useRef(null);
  const [pos, setPos] = useState({});
  const cam = CAMERAS[selected ? SERVICE_CAMERA[selected] : 'maison'];
  const lit = new Set(selected ? SERVICE_PARTS[selected] : []);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !pins) return undefined;
    const measure = () => {
      const b = el.getBoundingClientRect();
      const next = {};
      el.querySelectorAll('[data-anchor]').forEach((a) => {
        const r = a.getBoundingClientRect();
        const x = Math.round(r.left - b.left);
        const y = Math.round(r.top - b.top);
        // Un repère qui sortirait de la case n'est pas affiché.
        if (x > 12 && y > 12 && x < b.width - 12 && y < b.height - 12) next[a.dataset.anchor] = [x, y];
      });
      setPos(next);
    };
    // Pendant le glissement de la caméra (0,9 s), on suit les repères à
    // chaque image ; ensuite plus rien ne tourne.
    let raf = 0;
    const until = performance.now() + 1100;
    const loop = () => {
      measure();
      if (performance.now() < until) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    ro?.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [selected, pins]);

  return (
    <div ref={wrap} aria-hidden="true" className={cn('relative', className)}>
      <House3D live interactive anchors={pins} lit={lit} camera={cam} onPick={onSelect} className={boxClassName} />
      {pins &&
        SERVICES.map((s) => {
          const p = pos[s.slug];
          const on = selected === s.slug;
          // Vue d'ensemble : tous les repères. Un métier choisi : le sien seul
          // (les autres se chevaucheraient sous d'autres angles).
          if (selected && !on) return null;
          return (
            <button
              key={s.slug}
              type="button"
              tabIndex={-1}
              aria-pressed={on}
              onClick={() => onSelect?.(s.slug, 'pin')}
              className="h3-pin group flex items-center gap-2"
              style={p ? { '--px': `${p[0]}px`, '--py': `${p[1]}px` } : { opacity: 0 }}
            >
              <span className="h3-pin-dot" />
              <span
                className={cn(
                  'pointer-events-none absolute left-[calc(100%-0.25rem)] whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium shadow-soft transition-opacity duration-200',
                  on ? 'bg-[color:var(--c-action)] text-white' : 'bg-bark/85 text-ink/90',
                  on ? 'opacity-100' : 'opacity-0 sm:opacity-100 sm:group-hover:bg-bark'
                )}
              >
                {SHORT[s.slug]}
              </span>
            </button>
          );
        })}
    </div>
  );
}
