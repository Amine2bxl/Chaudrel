import { Container } from '@/components/ui';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * En-tête de page intérieure, sur papier : le titre en capitales larges, une
 * phrase, des actions facultatives. Avec `image` : la photo se tient à droite
 * (en dessous sur mobile), comme au premier écran de l'accueil.
 */
export default function PageHero({ title, lead, image, imageAlt = '', imagePosition, children }) {
  return (
    <header className="bg-paper pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      <Container className={cn(image && 'grid items-end gap-10 lg:grid-cols-12 lg:gap-12')}>
        <div className={cn(image && 'lg:col-span-7')}>
          <h1 className="enter t-h1 max-w-[18ch]" style={{ '--i': 0 }}>
            {title}
          </h1>
          {lead && (
            <p className="enter t-lead mt-6 max-w-[38rem] text-ink/75" style={{ '--i': 1 }}>
              {lead}
            </p>
          )}
          {children && (
            <div className="enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style={{ '--i': 2 }}>
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="enter-frame aspect-[4/3] overflow-hidden rounded-xl bg-stone lg:col-span-5 lg:aspect-[5/4]">
            <img
              {...imageAttrs(image, '(min-width: 1024px) 40vw, 100vw')}
              alt={imageAlt}
              width="1200"
              height="960"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              className="h-full w-full object-cover"
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          </div>
        )}
      </Container>
    </header>
  );
}
