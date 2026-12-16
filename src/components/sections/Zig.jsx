import { Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * Le trio de texte des fiches (D-054, demande client du 2026-12-16) : un
 * titre, un sous-titre en capitales, un paragraphe — aux mêmes tailles dans
 * l'en-tête et dans chaque rangée, pour que la page se lise d'un seul ton.
 */
export const ZIG = {
  title: 't-h2 max-w-[20ch] text-balance',
  sub: 't-caps text-bronze-ink',
  text: 't-lead max-w-[44ch] text-ink/85',
};

/** Un sous-titre et son paragraphe (plusieurs peuvent suivre un même titre). */
export function ZigPart({ sub, children, className }) {
  return (
    <div className={className}>
      <h3 className={ZIG.sub}>{sub}</h3>
      <p className={cn(ZIG.text, 'mt-2')}>{children}</p>
    </div>
  );
}

/**
 * Photo d'une rangée : son vrai format, ni recadrée ni zoomée, bornée en
 * hauteur ; calée sur le bord extérieur de la page (`end` : à droite).
 * `caption` : « Inspiration » sous une image d'ambiance (D-033, D-051).
 */
export function ZigPhoto({ src, alt = '', w, h, sizes, caption, end = false, priority = false }) {
  return (
    <figure className="halo">
      {/* Pas de `w-fit` ici : la largeur de `.photo-cap` est un pourcentage du parent. */}
      <div
        className={cn('photo-cap relative overflow-hidden rounded-frame bg-linen', end && 'lg:ml-auto')}
        style={{ '--r': (w / h).toFixed(4), '--cap-h': '58svh', '--cap-h-lg': 'min(70svh, 38rem)' }}
      >
        <img
          {...imageAttrs(src, sizes ?? '(min-width: 1320px) 760px, (min-width: 1024px) 58vw, 100vw')}
          alt={alt}
          width={w}
          height={h}
          loading={priority ? undefined : 'lazy'}
          decoding="async"
          fetchpriority={priority ? 'high' : undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      {caption && <figcaption className={cn('t-caps mt-3 text-muted', end && 'lg:text-right')}>{caption}</figcaption>}
    </figure>
  );
}

/**
 * Rangée en zigzag : le texte sur cinq colonnes, l'image sur sept (l'image
 * mène, le texte suit). `flip` : l'image à gauche. Sur téléphone, le texte
 * d'abord, l'image dessous, à toutes les rangées.
 */
export default function Zig({ flip = false, visual, children, labelledBy, className }) {
  return (
    <section aria-labelledby={labelledBy} className={cn('sec py-zig', className)}>
      <Container className="grid items-center gap-x-16 gap-y-7 lg:grid-cols-12">
        <Reveal className={cn('lg:row-start-1', flip ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5')}>
          {children}
        </Reveal>
        {visual && (
          <Reveal
            delay={60}
            className={cn('lg:row-start-1', flip ? 'lg:col-span-7 lg:col-start-1' : 'lg:col-span-7 lg:col-start-6')}
          >
            {visual}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
