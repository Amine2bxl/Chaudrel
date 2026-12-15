import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';

/**
 * Carte de métier : même grammaire que la carte de chantier (D-051), la photo
 * seule et le nom dans une bulle de verre posée dessus. Toute la carte est le
 * lien. `small` : bulle réduite (grilles serrées) ; `small="mobile"` : réduite
 * sur téléphone seulement.
 */
export default function ServiceCard({ service, ratio = 'aspect-[4/3]', sizes, small = false, className, labelClassName, headingLevel = 'h3' }) {
  const Heading = headingLevel;

  return (
    <Link
      to={`/services/${service.slug}`}
      className={cn('card-link group relative isolate block overflow-hidden rounded-card bg-linen', ratio, className)}
    >
      <img
        {...imageAttrs(service.image, sizes)}
        alt=""
        width={service.imageW}
        height={service.imageH}
        loading="lazy"
        decoding="async"
        className="card-img absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className={cn('absolute bottom-0 left-0 max-w-full', small ? 'p-2.5 sm:p-4' : 'p-3 sm:p-5')}>
        <Heading
          className={cn(
            'card-label',
            small === true && 'card-label-sm',
            small === 'mobile' && 'max-sm:card-label-sm',
            labelClassName,
          )}
        >
          {service.title}
        </Heading>
      </div>
    </Link>
  );
}
