import { Link } from 'react-router-dom';
import { Arrow, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { ZIG } from '@/components/sections/Zig';

/**
 * En-tête des fiches (chantier, métier) : un lien de retour, le titre, une
 * ligne de faits en capitales, puis ce que la page pose sous le titre
 * (`children`) ; la photo d'ouverture à côté sur grand écran, sous le texte
 * sur téléphone (comme les rangées en zigzag). D-054 : titre et sous-titre aux tailles du trio des
 * rangées en zigzag (`ZIG`), la première rangée de la fiche.
 *
 * La photo n'entre pas en fondu : c'est le plus grand élément de la page, elle
 * s'affiche dès le premier rendu. Elle garde son format ; sa hauteur est
 * bornée (64 % de l'écran au plus sur ordinateur, 50 % sur téléphone).
 */
export default function DetailHeader({ back, title, facts, image, sizes = '(min-width: 1320px) 760px, (min-width: 1024px) 58vw, 100vw', children }) {
  return (
    <header className="sec pb-zig pt-header">
      <Container>
        <div className="grid gap-x-16 gap-y-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <div className="lg:col-span-5">
            <Link
              to={back.to}
              className="tap group inline-flex items-center gap-2 text-[0.875rem] font-medium text-muted transition-colors duration-hover ease-out hover:text-ink"
            >
              <Arrow size={13} className="rotate-180 transition-transform duration-hover ease-out group-hover:-translate-x-0.5" />
              {back.label}
            </Link>
            <h1 className={`${ZIG.title} mt-5 lg:mt-7`}>{title}</h1>
            {facts && (
              <Reveal as="p" delay={40} className={`${ZIG.sub} mt-3`}>
                {facts}
              </Reveal>
            )}
          </div>

          <div className="halo order-last lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-end">
            {/* D-053 : la photo garde son vrai format (ni recadrée ni zoomée),
                bornée en hauteur ; calée à droite sur grand écran. */}
            <div
              className="photo-cap relative overflow-hidden rounded-frame bg-linen lg:ml-auto"
              style={{ '--r': image.w / image.h, '--cap-h-lg': 'min(70svh, 38rem)' }}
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

          <div className="lg:col-span-5 lg:row-start-2 lg:self-start">{children}</div>
        </div>
      </Container>
    </header>
  );
}
