import { Container } from '@/components/ui';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';

/**
 * En-tête de toutes les pages intérieures (hors fiches) : un titre court et
 * explicite, une phrase, puis le contenu. Pas de sur-titre, pas de décor :
 * la page commence au premier écran.
 *
 * `children` : ce qui sert à parcourir la page (filtres, sommaire, boutons),
 * posé sous la phrase. `image` : une photo d'ambiance à droite sur grand
 * écran, sous le texte sur téléphone ; `alt` vide, jamais légendée comme un
 * chantier.
 *
 * Le titre s'affiche au premier rendu (pas de fondu) : c'est souvent le plus
 * grand élément de l'écran.
 */
export default function PageHero({ title, lead, image, children }) {
  return (
    <header className="sec pb-block pt-header">
      <Container className={cn(image && 'grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16')}>
        <div className={cn(image && 'lg:col-span-5')}>
          <h1 className="t-h1 max-w-[18ch] text-balance">{title}</h1>
          {lead && <p className="t-lead mt-4 max-w-[46ch] text-muted">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-frame bg-linen lg:col-span-7 lg:aspect-[2/1]">
            <img
              {...imageAttrs(image.src, '(min-width: 1024px) 54vw, 100vw')}
              alt=""
              width={image.w}
              height={image.h}
              fetchpriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        )}
      </Container>
    </header>
  );
}
