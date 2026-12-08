import { Container } from '@/components/ui';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * En-tête de page intérieure : le titre en Prata, une phrase, des actions
 * facultatives ; une lueur bronze, comme l'ouverture de l'accueil.
 * Sans photo, la porte bronze du logo se tient à droite, entrouverte.
 * Avec `image` : la photo se tient à droite (en dessous sur mobile).
 */
export default function PageHero({ title, lead, image, imageAlt = '', imagePosition, children }) {
  return (
    <header className="relative isolate overflow-hidden bg-paper pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(900px_600px_at_75%_30%,rgb(var(--c-bronze-rgb)/0.1),transparent_70%)]"
      />
      {!image && (
        <svg
          aria-hidden="true"
          viewBox="0 0 67 165"
          className="door-open-in absolute bottom-0 right-[7%] -z-10 hidden h-[78%] w-auto md:block"
        >
          <defs>
            <linearGradient id="page-door" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#9C7946" stopOpacity="0.5" />
              <stop offset="0.55" stopColor="#B8945F" stopOpacity="0.28" />
              <stop offset="1" stopColor="#A27F4C" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path d="M0 38 L67 0 L67 165 L0 142 Z" fill="url(#page-door)" />
        </svg>
      )}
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
            <div
              className="enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ '--i': 2 }}
            >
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
