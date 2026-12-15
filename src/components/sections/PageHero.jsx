import { Container } from '@/components/ui';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';
import { DOOR_POINTS, LETTERS_PATH, MONO_VIEWBOX } from '@/components/ui/Logo';

const DOOR_PATH = `M${DOOR_POINTS.map((p) => p.join(' ')).join(' L')} Z`;

/**
 * En-tête de page intérieure, dans la nuit chaude de l'accueil.
 *
 * Avec une photo : le plan de cinéma. Le texte à gauche sur la nuit, la
 * photo à droite qui se fond dans le fond de page par la gauche et par le
 * bas, sans cadre. Sur téléphone, la photo passe au-dessus et se fond par le
 * bas. La photo est une image d'ambiance : `alt` vide, jamais légendée comme
 * un chantier.
 *
 * Sans photo : une lueur bronze et le monogramme en filigrane, à droite.
 *
 * Le titre s'affiche au premier rendu (pas de fondu) : c'est souvent le plus
 * grand élément de l'écran. Même taille de H1 sur toutes les pages
 * intérieures (`t-h1`) ; `compact` ne change que le bas (`block`).
 */
export default function PageHero({ eyebrow, title, lead, image, children, compact = false }) {
  const hasImage = Boolean(image);

  return (
    <header className="sec relative isolate overflow-hidden">
      {hasImage ? (
        <div
          aria-hidden="true"
          className="relative -z-10 aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%] lg:[-webkit-mask-image:linear-gradient(to_right,transparent,#000_55%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_55%)]"
        >
          {/* Fondus par masque, pas par aplat : la photo se perd dans le fond
              de page (grain et lueur compris) sans laisser de bord. */}
          <img
            {...imageAttrs(image.src, '(min-width: 1024px) 64vw, 100vw')}
            alt=""
            width={image.w}
            height={image.h}
            fetchpriority="high"
            className="absolute inset-0 h-full w-full object-cover [-webkit-mask-image:linear-gradient(to_top,transparent,#000_40%)] [mask-image:linear-gradient(to_top,transparent,#000_40%)]"
          />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal/60 to-transparent" />
        </div>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-[radial-gradient(56rem_38rem_at_78%_20%,rgb(var(--c-bronze-rgb)/0.14),transparent_70%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_55%,transparent)] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
          />
          {!compact && (
            // Le monogramme en filigrane : les lettres à peine lisibles, la
            // porte en bronze qui accroche la lueur.
            <svg
              aria-hidden="true"
              viewBox={MONO_VIEWBOX}
              className="absolute -right-[4%] top-1/2 -z-10 hidden w-[min(46rem,52vw)] -translate-y-[42%] md:block"
            >
              <defs>
                <linearGradient id="page-door" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#d2b27e" stopOpacity="0.55" />
                  <stop offset="0.6" stopColor="#b08d57" stopOpacity="0.22" />
                  <stop offset="1" stopColor="#9c7946" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <path d={LETTERS_PATH} fillRule="evenodd" className="fill-ink/[0.045]" />
              <path d={DOOR_PATH} fill="url(#page-door)" />
            </svg>
          )}
        </>
      )}

      <Container
        className={cn(
          hasImage
            ? '-mt-16 pb-section sm:-mt-24 lg:mt-0 lg:flex lg:min-h-[min(48rem,88svh)] lg:flex-col lg:justify-end lg:pt-header'
            : compact
              ? 'pb-block pt-header'
              : 'pb-section pt-header'
        )}
      >
        <div className="max-w-[40rem]">
          {eyebrow && <p className="t-caps text-bronze-ink">{eyebrow}</p>}
          <h1 className={cn('t-h1 max-w-[13ch] text-balance', eyebrow && 'mt-5')}>
            {title}
          </h1>
          {lead && <p className="t-lead mt-6 max-w-[38ch] text-ink/80">{lead}</p>}
          {children && <div className="mt-9">{children}</div>}
        </div>
      </Container>
    </header>
  );
}
