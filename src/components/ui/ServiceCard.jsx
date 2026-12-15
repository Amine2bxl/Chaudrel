import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs } from '@/lib/image';

/**
 * Carte de métier : même grammaire que la carte de chantier (D-050), l'image
 * seule, le nom et une ligne courte posés dessus. Toute la carte est le lien.
 * `small` : titre seul (grilles serrées) ; `small="mobile"` : titre seul sur
 * téléphone, la ligne revient dès 640 px.
 */
export default function ServiceCard({ service, ratio = 'aspect-[4/3]', sizes, small = false, className, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  const mobile = small === 'mobile';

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
      <div aria-hidden="true" className={cn('veil-bottom absolute inset-x-0 bottom-0 -z-10', small === true ? 'h-full' : mobile ? 'h-full sm:h-3/5' : 'h-3/5')} />
      <div className={cn('absolute inset-x-0 bottom-0', small ? 'p-3.5 sm:p-5' : 'p-5 sm:p-6')}>
        <Heading className={cn('text-ink', small ? 't-h4 sm:t-h3' : 't-h3')}>{service.title}</Heading>
        {small !== true && service.excerpt && (
          <p className={cn('mt-1 max-w-[34ch] text-[0.9375rem] leading-snug text-ink/75', mobile && 'hidden sm:block')}>
            {service.excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}
