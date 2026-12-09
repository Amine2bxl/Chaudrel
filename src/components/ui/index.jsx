import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs, SIZES as IMG_SIZES } from '@/lib/image';
import Reveal from '@/lib/reveal';

/* ============================================================
   Primitives - tout le site est composé de ces briques.
   ============================================================ */

export function Container({ className, children, as: Tag = 'div' }) {
  return <Tag className={cn('mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12', className)}>{children}</Tag>;
}

/* Sept fonds, tous pris à la palette de tokens.css. Sombres : la page
   (espresso), la pierre (en creux), la bande profonde et la nuit. Clairs :
   crème, beige, blanc. `on-dark` bascule les rôles : dans une bande, `bg-ink`
   est la nuit et `text-paper` le crème. Les tons clairs rebranchent papier,
   encre et or : un composant s'écrit une fois, en rôles, et vaut partout. */
const TONES = {
  paper: 'bg-paper text-ink',
  stone: 'bg-stone text-ink',
  ink: 'on-dark bg-ink text-paper',
  night: 'on-dark bg-night text-paper',
  cream: 'on-light bg-paper text-ink',
  beige: 'on-light on-beige bg-paper text-ink',
  white: 'on-light on-white bg-paper text-ink',
};

export function Section({ id, tone = 'paper', className, children, ...rest }) {
  return (
    <section id={id} className={cn('py-section', TONES[tone], className)} {...rest}>
      {children}
    </section>
  );
}

/**
 * Bande sombre posée sur une photo d'ambiance (`alt` vide : décor). C'est là
 * que le verre a quelque chose à montrer.
 */
export function PhotoSection({ id, src, className, children }) {
  return (
    <section id={id} className={cn('on-dark relative isolate overflow-hidden bg-night py-section text-paper', className)}>
      <img
        {...imageAttrs(src, IMG_SIZES.full)}
        alt=""
        width="1920"
        height="1280"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-night/85 via-night/55 to-night/85" />
      {children}
    </section>
  );
}

/**
 * Tête de section : le titre (Prata, point final), une phrase
 * facultative dessous, une action facultative en regard. Jamais de sur-titre.
 */
export function SectionHead({ title, lead, children, className, as: Tag = 'h2', dark = false }) {
  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-[44rem]">
        <Tag className="t-h2">{title}</Tag>
        {lead && <p className={cn('t-lead mt-5 max-w-[50ch]', dark ? 'text-paper/70' : 'text-ink/70')}>{lead}</p>}
      </div>
      {children && <div className="flex-none">{children}</div>}
    </div>
  );
}

/* ---------- Boutons ----------
   Une recette : rectangle aux coins adoucis (10 px), libellé Albert Sans
   600. L'or CTA (`.cta`, libellé blanc 4,9:1) est réservé aux actions ;
   `dark` est la surface surélevée de la page. Survol : un pixel plus haut,
   or plus profond ; pression : 0,97. */

const VARIANTS = {
  primary: 'cta',
  dark: 'bg-card text-ink shadow-soft ring-1 ring-inset ring-ink/10 hover:ring-ink/25 hover:shadow-lift',
  ghost: 'border border-ink/20 text-ink hover:border-ink/50 hover:bg-ink/[0.04]',
  light: 'bg-paper text-ink shadow-soft hover:bg-white',
  ghostLight: 'border border-paper/25 text-paper hover:border-paper/60 hover:bg-paper/[0.07]',
};

const SIZES = {
  sm: 'h-11 px-4 text-[14px] gap-2',
  md: 'h-12 px-5 text-[15px] gap-2.5',
  lg: 'h-14 px-6 text-[15px] gap-3',
};

export function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  block = false,
  className,
  children,
  type = 'button',
  ...rest
}) {
  const classes = cn(
    'group/btn inline-flex select-none items-center justify-center whitespace-nowrap rounded-sm font-semibold tracking-[-0.005em]',
    'transition-[background-color,box-shadow,transform,border-color,color] duration-200 ease-soft',
    'hover:-translate-y-px active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    block && 'w-full',
    className
  );

  const content = (
    <>
      {Icon && <Icon width={18} height={18} aria-hidden="true" className="-ml-0.5 flex-none" />}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    // eslint-disable-next-line react/button-has-type
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}

/** Lien texte : un soulignement qui se dessine au survol. */
export function TextLink({ to, href, className, children, ...rest }) {
  const classes = cn(
    'group tap inline-flex items-center gap-2 text-[15px] font-semibold',
    className
  );
  const inner = (
    <>
      <span className="link-line pb-0.5">{children}</span>
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {inner}
    </a>
  );
}

/**
 * Photo au cadre contrôlé : rayon 20 px, fond pierre pendant le chargement,
 * `srcset` quand des variantes existent. `reveal` : volet qui se lève une
 * fois à l'apparition. `zoom` : léger zoom au survol du parent `.group`.
 */
export function Photo({
  src,
  alt,
  className,
  imgClassName,
  sizes = IMG_SIZES.half,
  width = 1200,
  height = 900,
  priority = false,
  reveal = false,
  zoom = false,
  position,
  delay = 0,
}) {
  const img = (
    <img
      {...imageAttrs(src, sizes)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      style={position ? { objectPosition: position } : undefined}
      className={cn(
        'h-full w-full object-cover',
        zoom && 'transition-transform duration-700 ease-soft group-hover:scale-[1.03]',
        imgClassName
      )}
    />
  );
  const shell = cn('overflow-hidden rounded-lg bg-stone', className);
  if (!reveal) return <div className={shell}>{img}</div>;
  return (
    <Reveal from="veil" delay={delay} className={shell}>
      {img}
    </Reveal>
  );
}
