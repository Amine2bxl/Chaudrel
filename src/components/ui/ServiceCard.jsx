import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';
import { Arrow } from '@/components/ui';

/**
 * Carte de métier (D-055) : la photo, puis dessous le nom, une phrase et
 * l'invitation à entrer. Rien n'est posé sur la photo. Toute la carte est le
 * lien. `ratio` : le format de la photo.
 */
export default function ServiceCard({ service, ratio = 'aspect-[4/3]', sizes, className, headingLevel = 'h3' }) {
  const Heading = headingLevel;

  return (
    <Link to={`/services/${service.slug}`} className={cn('card-link group flex flex-col', className)}>
      <span className={cn('relative block overflow-hidden rounded-card bg-linen', ratio)}>
        <img
          {...imageAttrs(service.image, sizes)}
          alt=""
          width={service.imageW}
          height={service.imageH}
          loading="lazy"
          decoding="async"
          className="card-img absolute inset-0 h-full w-full object-cover"
        />
      </span>
      <Heading className="t-h3 mt-3.5">{service.title}</Heading>
      <p className="mt-1 text-[0.9375rem] leading-snug text-ink/75">{service.excerpt}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-3 text-[0.9375rem] font-medium text-bronze-ink">
        Voir le métier
        <Arrow size={13} className="transition-transform duration-hover ease-out group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
