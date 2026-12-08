import { Link } from 'react-router-dom';
import { categoryLabel } from '@/data/projects';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { ArrowIcon } from '@/components/ui';

/**
 * Grille de réalisations : la photo de couverture, le titre posé dessus en
 * verre, rien dessous. Une, deux puis trois colonnes.
 */
export default function ProjectGrid({ projects, className }) {
  // Une seule réalisation : une large bande plutôt qu'une carte isolée dans une grille vide.
  const solo = projects.length === 1;
  return (
    <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5', className)}>
      {projects.map((p) => (
        <li key={p.slug} className={cn(solo && 'sm:col-span-2 lg:col-span-3')}>
          <Link
            to={`/realisations/${p.slug}`}
            className={cn(
              'group relative block aspect-[4/5] overflow-hidden rounded-lg bg-stone transition-transform duration-300 ease-soft hover:-translate-y-0.5',
              solo && 'sm:aspect-[21/9]'
            )}
          >
            <img
              {...imageAttrs(p.cover.src, '(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw')}
              alt={p.cover.alt}
              width={p.cover.w}
              height={p.cover.h}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/75 to-transparent" />
            <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 text-paper">
              <span>
                <span className="block text-[13px] font-semibold text-paper/80">{categoryLabel(p.categories[0])}</span>
                <span className="mt-1 block font-display text-[1.375rem] font-bold uppercase leading-none [font-stretch:115%]">
                  {p.title}
                </span>
              </span>
              <span className="glass-dark grid h-10 w-10 flex-none place-items-center rounded-sm transition-transform duration-300 ease-soft group-hover:translate-x-0.5">
                <ArrowIcon size={13} />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
