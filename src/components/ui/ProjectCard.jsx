import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';

/**
 * Carte de chantier : la photo seule et le nom du chantier dans une bulle de
 * verre posée dessus (D-051 : plus de voile sombre, plus de ligne de métier).
 * Toute la carte est le lien ; au survol la photo avance un peu.
 *
 * `image` remplace la couverture quand la mise en page demande un autre
 * format. `fill` : la photo prend la hauteur que lui laisse la grille, sur
 * grand écran. `small` : bulle réduite, pour deux cartes côte à côte ;
 * `small="mobile"` : réduite sur téléphone seulement.
 */
export default function ProjectCard({ project, image, sizes, ratio = 'aspect-[4/3]', fill = false, small = false, className, headingLevel = 'h3' }) {
  const photo = image ?? project.cover;
  const Heading = headingLevel;

  return (
    <Link
      to={`/realisations/${project.slug}`}
      className={cn('card-link group flex flex-col overflow-hidden rounded-card bg-linen', className)}
    >
      <div className={cn('relative isolate', ratio, fill && 'lg:aspect-auto lg:min-h-0 lg:flex-1')}>
        <img
          {...imageAttrs(photo.src, sizes)}
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
          className="card-img absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className={cn('absolute bottom-0 left-0 max-w-full', small ? 'p-2.5 sm:p-4' : 'p-3 sm:p-5')}>
          <Heading
            className={cn('card-label', small === true && 'card-label-sm', small === 'mobile' && 'max-sm:card-label-sm')}
          >
            {project.title}
          </Heading>
        </div>
      </div>
    </Link>
  );
}
