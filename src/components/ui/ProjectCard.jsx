import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';
import { ArrowCircle } from '@/components/ui';

/**
 * Carte de chantier : la photo dans son cadre, le nom en Prata, puis le lieu
 * et le métier en petites capitales (le lieu seulement s'il est confirmé),
 * la flèche dans son cercle. Toute la carte est le lien.
 *
 * `image` remplace la couverture quand la mise en page demande un autre
 * format (une photo paysage du même chantier). `fill` : la photo prend la
 * hauteur que lui laisse la grille, sur grand écran.
 */
export default function ProjectCard({ project, image, sizes, ratio = 'aspect-[4/3]', fill = false, className, headingLevel = 'h3' }) {
  const photo = image ?? project.cover;
  const Heading = headingLevel;
  const meta = [project.location, project.type].filter(Boolean).join(' · ');

  return (
    <Link
      to={`/realisations/${project.slug}`}
      className={cn('card-link group flex flex-col rounded-card', className)}
    >
      <div
        className={cn(
          'relative overflow-hidden rounded-card bg-linen',
          ratio,
          fill && 'lg:aspect-auto lg:min-h-0 lg:flex-1'
        )}
      >
        <img
          {...imageAttrs(photo.src, sizes)}
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Heading className="t-h3">{project.title}</Heading>
          <p className="t-caps mt-2 text-muted">{meta}</p>
        </div>
        <ArrowCircle className="mt-0.5" />
      </div>
    </Link>
  );
}
