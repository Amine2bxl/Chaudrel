import { Container } from '@/components/ui';
import { PAGE_HEROES } from '@/data/visuals';
import { imageAttrs, SIZES } from '@/lib/image';

/**
 * En-tête de page intérieure : une photo pleine largeur, le titre seul au
 * centre, en Prata. Comme l'accueil, le bas de la photo se fond dans le fond
 * beige : la page continue au lieu de commencer sous un bandeau.
 *
 * `image` : chantier réel (pages chantier, métier) ou ambiance de la page
 * (data/visuals.js). Décorative : le titre porte le sens, `alt` reste vide.
 */
export default function PageHero({ title, image = PAGE_HEROES.autre.src }) {
  return (
    <header
      className="on-dark relative isolate flex h-[58svh] min-h-[400px] items-end overflow-hidden text-cream lg:h-[62svh] lg:max-h-[680px]"
      style={{ '--dissolve': '12vh' }}
    >
      <div aria-hidden="true" className="photo-dissolve absolute inset-0 -z-10">
        <img
          {...imageAttrs(image, SIZES.full)}
          alt=""
          width="1920"
          height="1080"
          fetchpriority="high"
          decoding="async"
          className="photo-in photo-warm h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bark/60 via-bark/35 to-bark/50" />
      </div>

      <Container className="pb-[calc(12vh+1.5rem)] text-center">
        <h1 className="rise-in t-h1 mx-auto max-w-[22ch] text-balance">{title}</h1>
      </Container>
    </header>
  );
}
