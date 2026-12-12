import { Link } from 'react-router-dom';
import { Arrow, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';

/**
 * En-tête des fiches (chantier, métier) : un lien de retour, le titre, une
 * ligne de faits en capitales, puis ce que la page pose sous le titre
 * (`children`) ; la photo d'ouverture à côté sur grand écran, en dessous du
 * titre sur téléphone.
 *
 * La photo n'entre pas en fondu : c'est le plus grand élément de la page, elle
 * s'affiche dès le premier rendu. En hauteur, elle remplit sa colonne
 * jusqu'à 78 % de l'écran ; en largeur, plus courte que le texte, elle se
 * cale sur le bas de celui-ci.
 */
export default function DetailHeader({ back, title, facts, image, sizes = '(min-width: 1024px) 54vw, 100vw', children }) {
  const portrait = image.h > image.w;

  return (
    <header className="pb-section pt-[calc(5.5rem+clamp(1.5rem,0.5rem+3vw,3.5rem))]">
      <Container>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <div className="lg:col-span-5">
            <Link
              to={back.to}
              className="tap group inline-flex items-center gap-2 text-[0.875rem] font-medium text-muted transition-colors duration-hover ease-out hover:text-ink"
            >
              <Arrow size={13} className="rotate-180 transition-transform duration-hover ease-out group-hover:-translate-x-0.5" />
              {back.label}
            </Link>
            <Reveal as="h1" className="t-h1 mt-8 max-w-[14ch] lg:mt-12">
              {title}
            </Reveal>
            {facts && (
              <Reveal as="p" delay={40} className="t-caps mt-5 text-bronze-ink">
                {facts}
              </Reveal>
            )}
          </div>

          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-end">
            <div
              className={cn(
                'relative overflow-hidden rounded-frame bg-linen',
                portrait ? 'aspect-[4/5] lg:aspect-auto lg:h-[min(78svh,56rem)]' : 'aspect-[4/3] lg:aspect-[5/4]'
              )}
            >
              <img
                {...imageAttrs(image.src, sizes)}
                alt={image.alt}
                width={image.w}
                height={image.h}
                fetchpriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:row-start-2 lg:self-end">{children}</div>
        </div>
      </Container>
    </header>
  );
}
