import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';

/**
 * Carte de métier (D-056) : la photo nue, puis dessous le nom et une phrase. Toute la carte est le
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
    </Link>
  );
}
