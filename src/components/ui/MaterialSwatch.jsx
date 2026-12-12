import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { familyLabel } from '@/data/materials';

/**
 * Un échantillon de la planche : le gros plan de la matière sur sa tuile, la
 * pastille de sa couleur dominante et son nom ; dessous, sa famille en
 * capitales, ou ce que la page y pose (`children`).
 */
export default function MaterialSwatch({
  material: m,
  sizes,
  ratio = 'aspect-square',
  as: Tag = 'li',
  nameAs: Name = 'p',
  className,
  children,
}) {
  return (
    <Tag className={className}>
      <div className={cn('overflow-hidden rounded-card bg-greige shadow-soft', ratio)}>
        <img
          {...imageAttrs(m.photo.src, sizes)}
          alt={m.photo.alt}
          width={m.photo.w}
          height={m.photo.h}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <Name className="mt-4 flex items-center gap-2.5 text-[0.9375rem] font-medium leading-snug">
        <span
          aria-hidden="true"
          className="h-3 w-3 flex-none rounded-full ring-1 ring-inset ring-ink/10"
          style={{ backgroundColor: m.tone }}
        />
        {m.name}
      </Name>
      {children ?? <p className="t-caps mt-1.5 pl-[1.375rem] text-[0.6875rem] text-muted">{familyLabel(m.family)}</p>}
    </Tag>
  );
}
