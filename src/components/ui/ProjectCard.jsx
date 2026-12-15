import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';

/**
 * Carte de chantier : la photo seule, le nom et le métier posés dessus, en
 * bas, sur un voile léger (D-050 : plus de flèche ni de ligne de texte sous
 * la photo). Toute la carte est le lien ; au survol la photo avance un peu.
 *
 * `image` remplace la couverture quand la mise en page demande un autre
 * format. `fill` : la photo prend la hauteur que lui laisse la grille, sur
 * grand écran. `small` : titre réduit, pour deux cartes côte à côte ;
 * `small="mobile"` : réduit sur téléphone seulement.
 */
export default function ProjectCard({ project, image, sizes, ratio = 'aspect-[4/3]', fill = false, small = false, className, headingLevel = 'h3' }) {
  const photo = image ?? project.cover;
  const Heading = headingLevel;
  const meta = [project.location, project.type].filter(Boolean).join(' · ');
  const mobile = small === 'mobile';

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
        <div aria-hidden="true" className={cn('veil-bottom absolute inset-x-0 bottom-0 -z-10', small === true ? 'h-full' : mobile ? 'h-full sm:h-3/5' : 'h-3/5')} />
        <div className={cn('absolute inset-x-0 bottom-0', small ? 'p-3.5 sm:p-5' : 'p-5 sm:p-6')}>
          <Heading className={cn('text-ink', small ? 't-h4 sm:t-h3' : 't-h3')}>{project.title}</Heading>
          {meta && <p className={cn('t-caps mt-1.5 text-ink/70', mobile && 'hidden sm:block')}>{meta}</p>}
        </div>
      </div>
    </Link>
  );
}
