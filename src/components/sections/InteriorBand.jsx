import { INTERIOR } from '@/data/visuals';
import { imageAttrs, SIZES } from '@/lib/image';

/**
 * Une grande image d'intérieur, pleine largeur, qui se fond dans le fond de
 * page en haut comme en bas : une respiration entre deux sections. Image
 * d'ambiance (data/visuals.js), jamais légendée comme un chantier.
 * Tant qu'elle n'existe pas (`src: null`), rien ne s'affiche.
 */
export default function InteriorBand() {
  if (!INTERIOR.src) return null;
  return (
    <div aria-hidden="true" className="photo-band relative h-[70svh] min-h-[420px] overflow-hidden lg:h-[86svh]">
      <img
        {...imageAttrs(INTERIOR.src, SIZES.full)}
        alt=""
        width={INTERIOR.w}
        height={INTERIOR.h}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
