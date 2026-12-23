import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';

/**
 * Carte de chantier (D-056) : la photo entière, sans rien dessus, et le nom
 * du chantier dessous. Toute la carte est le lien ; au survol la photo
 * avance un peu.
 *
 * `image` remplace la couverture quand la mise en page demande un autre
 * format. `ratio` : format du cadre ; par défaut celui de la photo.
 */
export default function ProjectCard({ project, image, sizes, ratio, className, headingLevel = 'h3' }) {
  const photo = image ?? project.cover;
  const Heading = headingLevel;

  return (
    <Link to={`/realisations/${project.slug}`} className={cn('card-link group block', className)}>
      <span
        className={cn('relative block overflow-hidden rounded-card bg-linen', ratio)}
        style={ratio ? undefined : { aspectRatio: `${photo.w} / ${photo.h}` }}
      >
        <img
          {...imageAttrs(photo.src, sizes)}
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
          className="card-img absolute inset-0 h-full w-full object-cover"
        />
      </span>
      <Heading className="mt-2.5 text-[0.9375rem] font-semibold leading-tight sm:mt-3 sm:text-[1.0625rem]">{project.title}</Heading>
    </Link>
  );
}
