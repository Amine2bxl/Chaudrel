import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * Bande de photos au vrai format (D-053) : une rangée, toutes à la même
 * hauteur, aucune recadrée ni zoomée. `maxH` (rem) borne la hauteur : la
 * bande ne s'élargit pas au-delà de « somme des formats × maxH ». `lead` :
 * sur téléphone et tablette, la première photo prend sa rangée ;
 * `lead="always"` : à toutes les tailles (les suivantes se partagent la
 * rangée d'en dessous).
 */
export default function PhotoStrip({ photos, maxH = 20, lead = false, sizes, className }) {
  const sum = photos.reduce((t, p) => t + p.w / p.h, 0);

  return (
    <ul
      className={cn('strip', lead === 'always' ? 'strip-head' : lead && 'strip-lead', className)}
      style={{ maxWidth: `calc(${sum.toFixed(3)} * ${maxH}rem + ${photos.length - 1}rem)` }}
    >
      {photos.map((p) => (
        <li key={p.src} style={{ '--r': (p.w / p.h).toFixed(4) }} className="overflow-hidden rounded-card bg-linen">
          <img
            {...imageAttrs(p.src, sizes)}
            alt={p.alt}
            width={p.w}
            height={p.h}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </li>
      ))}
    </ul>
  );
}
