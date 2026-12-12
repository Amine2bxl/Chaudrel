import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';
import { ArrowCircle } from '@/components/ui';

/**
 * Carte de métier : l'image du métier dans son cadre, le nom en Prata, sa
 * ligne, la flèche dans son cercle. Toute la carte est le lien. Même
 * grammaire que la carte de chantier, sans les capitales de lieu.
 */
export default function ServiceCard({ service, ratio = 'aspect-[4/3]', sizes, className, headingLevel = 'h3' }) {
  const Heading = headingLevel;

  return (
    <Link to={`/services/${service.slug}`} className={cn('card-link group flex flex-col rounded-card', className)}>
      <div className={cn('relative overflow-hidden rounded-card bg-linen', ratio)}>
        <img
          {...imageAttrs(service.image, sizes)}
          alt=""
          width={service.imageW}
          height={service.imageH}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Heading className="t-h3">{service.title}</Heading>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{service.excerpt}</p>
        </div>
        <ArrowCircle className="mt-0.5" />
      </div>
    </Link>
  );
}
