import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs, SIZES as IMG_SIZES } from '@/lib/image';
import Reveal from '@/lib/reveal';
import { PENDING } from '@/data/site';

/* ============================================================
   Primitives - tout le site est composé de ces briques.
   ============================================================ */

export function Container({ className, children, as: Tag = 'div', ...rest }) {
  return (
    <Tag className={cn('mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12', className)} {...rest}>
      {children}
    </Tag>
  );
}

/* Trois champs : la nuit (fond de page), le papier crème, la nuit profonde. */
const TONES = {
  night: '',
  paper: 'on-light bg-cream text-ink',
  deep: 'bg-bark text-ink',
};

export function Section({ id, tone = 'night', className, children, as: Tag = 'section', ...rest }) {
  return (
    <Tag id={id} className={cn('py-section', TONES[tone], className)} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * En-tête de section : le titre à gauche, une phrase d'appui (facultative)
 * et un lien en regard. Pas de sur-titre : le titre porte la section.
 */
export function SectionHead({ title, intro, aside, as: H = 'h2', id, className }) {
  return (
    <div className={cn('grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8', className)}>
      <Reveal className="lg:col-span-7">
        <H id={id} className="t-h2 max-w-[20ch]">
          {title}
        </H>
      </Reveal>
      {(intro || aside) && (
        <Reveal delay={80} className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9">
          {intro && <p className="t-body text-ink/75">{intro}</p>}
          {aside}
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Boutons ----------
   À plat (D-018), en pilule. Le devis porte le bronze sombre plein ; le reste
   un voile ou un trait. Au clic, le bouton s'enfonce (scale 0.97). */

const VARIANTS = {
  solid: 'btn-solid',
  soft: 'btn-soft',
  line: 'btn-line',
};

const SIZES = {
  sm: 'h-10 px-5 text-[14px]',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-[15px]',
};

export function ArrowGlyph({ className }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
      className={cn('flex-none', className)}
    >
      <path d="M1.5 7h11M8.5 3l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({ to, href, variant = 'solid', size = 'md', arrow = false, className, children, ...rest }) {
  const classes = cn(
    'group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium tracking-[-0.005em]',
    'transition-[background-color,box-shadow,transform] duration-200 ease-soft active:scale-[0.97]',
    'disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className
  );
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowGlyph className="-mr-1 transition-transform duration-300 ease-soft group-hover/btn:translate-x-0.5" />
      )}
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

/** Lien texte : soulignement qui se déploie, flèche qui avance au survol. */
export function TextLink({ to, href, className, children, ...rest }) {
  const classes = cn(
    'group inline-flex items-center gap-2 text-[15px] font-medium text-ink transition-colors duration-200',
    className
  );
  const inner = (
    <>
      <span className="link-line pb-0.5">{children}</span>
      <ArrowGlyph className="text-gold-light transition-transform duration-300 ease-soft group-hover:translate-x-1" />
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} {...rest}>
        {inner}
      </Link>
    );
  return (
    <a href={href} className={classes} {...rest}>
      {inner}
    </a>
  );
}

/**
 * Photo dans son cadre : ratio fixe, point focal (`position`), légende
 * factuelle facultative. Dimensions déclarées : la place est réservée avant
 * l'arrivée de l'image.
 */
export function Figure({
  src,
  alt,
  w = 1200,
  h = 900,
  ratio = 'aspect-[4/3]',
  sizes = IMG_SIZES.half,
  position,
  priority = false,
  reveal = true,
  caption,
  className,
  frameClassName,
}) {
  const img = (
    <img
      {...imageAttrs(src, sizes)}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      style={position ? { objectPosition: position } : undefined}
    />
  );
  const frame = reveal ? (
    <Reveal from="veil" className={cn('frame', ratio, frameClassName)}>
      {img}
    </Reveal>
  ) : (
    <div className={cn('frame', ratio, frameClassName)}>{img}</div>
  );
  return (
    <figure className={className}>
      {frame}
      {caption && <figcaption className="t-caption mt-3 text-ink/60">{caption}</figcaption>}
    </figure>
  );
}

/**
 * Emplacement d'une photo à venir (D-028) : un dessin au trait identifié,
 * jamais confondu avec une photo. Disparaît quand PENDING.showPlaceholders
 * passe à false. Le visuel attendu est décrit dans docs/ASSET_INVENTORY.md.
 */
export function PhotoSlot({ subject, ratio = 'aspect-[4/3]', compact = false, className, children }) {
  if (!PENDING.showPlaceholders) return null;
  return (
    <figure className={className}>
      <div className={cn('slot grid place-items-center', ratio)} role="img" aria-label={`Photo à venir : ${subject}`}>
        <div className={cn('flex max-w-[22rem] flex-col items-center text-center', compact ? 'gap-2 px-2' : 'gap-4 px-6')}>
          {children ?? <SlotDrawing />}
          <span className="t-label text-ink/60">Photo à venir</span>
          {!compact && <span className="t-caption text-ink/55">{subject}</span>}
        </div>
      </div>
    </figure>
  );
}

/** Pignon au trait, la porte du logo entrouverte. */
function SlotDrawing() {
  return (
    <svg width="96" height="72" viewBox="0 0 96 72" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M8 70h80M16 70V32L48 8l32 24v38" strokeLinejoin="round" />
      <path d="M42 70V50l9-4v24" className="text-gold" stroke="currentColor" />
      <path d="M24 40h10v9H24zM62 40h10v9H62z" />
    </svg>
  );
}

/** Filet horizontal qui se dessine à l'apparition. */
export function Rule({ className, delay = 0 }) {
  return <Reveal from="line" delay={delay} className={cn('h-px w-full bg-ink/15', className)} />;
}

/** Fil d'Ariane : visible et lisible, en plus du JSON-LD. */
export function Breadcrumbs({ items, className }) {
  return (
    <nav aria-label="Fil d’Ariane" className={className}>
      <ol className="t-caption flex flex-wrap items-center gap-x-2 gap-y-1 text-ink/60">
        {items.map((it, i) => (
          <li key={it.to ?? it.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.to && i < items.length - 1 ? (
              <Link to={it.to} className="link-under hover:text-ink">
                {it.label}
              </Link>
            ) : (
              <span aria-current={i === items.length - 1 ? 'page' : undefined} className="text-ink/80">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* shortcut: anciennes primitives gardées le temps de recomposer les pages
   (lots 2 à 7) ; à supprimer quand plus aucune page ne les importe. */
export function Panel({ pad = 'p-5 sm:p-8', className, children, as: Tag = 'div', radius, ...rest }) {
  return (
    <Tag className={cn('rounded-lg bg-shell ring-1 ring-inset ring-ink/10', pad, className)} {...rest}>
      {children}
    </Tag>
  );
}
export function SectionHeading({ title, className, children }) {
  return <SectionHead title={title} aside={children} className={className} />;
}
export function Media({ src, alt, ratio, className, priority, sizes, width, height }) {
  return <Figure src={src} alt={alt} ratio={ratio} className={className} priority={priority} sizes={sizes} w={width} h={height} />;
}
export function Label({ children, className }) {
  return <span className={cn('t-label text-ink/65', className)}>{children}</span>;
}
