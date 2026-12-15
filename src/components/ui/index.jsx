import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs, SIZES as IMG_SIZES } from '@/lib/image';
import Reveal from '@/lib/reveal';

/* ============================================================
   Primitives - tout le site est composé de ces briques.
   ============================================================ */

export function Container({ className, children, as: Tag = 'div', ...rest }) {
  return (
    <Tag className={cn('mx-auto w-full max-w-page px-gutter', className)} {...rest}>
      {children}
    </Tag>
  );
}

/* `sec` : fond sans bord visible (la page, ou la nuit qui part et revient au
   fond de page) - deux sections voisines partagent un seul espace. */
const TONES = {
  ivory: 'sec',
  linen: 'bg-linen',
  card: 'bg-card',
  // Moment sombre : texte ivoire, accents dorés.
  charcoal: 'on-dark bg-charcoal',
  walnut: 'on-dark bg-walnut',
  // Brun qui monte puis redescend : la lumière d'une lampe dans la nuit.
  dusk: 'sec bg-dusk',
};

export function Section({ id, tone = 'ivory', className, children, as: Tag = 'section', ...rest }) {
  return (
    <Tag id={id} className={cn('py-section', TONES[tone], className)} {...rest}>
      {children}
    </Tag>
  );
}

/** Petites capitales espacées : lieux, catégories, repères. */
export function Caps({ children, className, as: Tag = 'span' }) {
  return <Tag className={cn('t-caps text-muted', className)}>{children}</Tag>;
}

/**
 * Titre de section : le titre seul, au plus huit mots. Pas de sur-titre.
 * `accent` : la fin du titre passe en bronze. `children` se pose en regard
 * (un lien), jamais un paragraphe.
 */
export function SectionHeading({ title, accent, as: Tag = 'h2', className, titleClassName, children }) {
  return (
    <div className={cn('flex flex-col gap-5 md:flex-row md:items-end md:justify-between', className)}>
      <Tag className={cn('t-h2 max-w-[20ch]', titleClassName)}>
        {title}
        {accent && (
          <>
            {' '}
            <span className="t-accent">{accent}</span>
          </>
        )}
      </Tag>
      {children && <div className="flex-none">{children}</div>}
    </div>
  );
}

/* ---------- Boutons ----------
   Rectangles arrondis de 10 px (géométrie de la PR 9, comme la barre de
   navigation), libellé en casse normale. Trois hauteurs : 44, 48, 56 px.
   Un seul bouton principal par écran : le bronze de la porte, libellé
   charbon. À l'appui, le bouton s'enfonce (scale .97). */
const VARIANTS = {
  // Le bronze brossé de la porte ; au survol, le reflet glisse (btn-bronze).
  primary: 'btn-bronze text-charcoal shadow-soft',
  outline: 'border border-ink/25 text-ink hover:border-ink/60 hover:bg-ink/[0.05]',
  quiet: 'bg-card text-ink border border-greige hover:border-ink/40',
  light: 'bg-ink text-charcoal hover:bg-gilt',
  outlineLight: 'border border-ink/30 text-ink hover:border-ink/70 hover:bg-ink/[0.06]',
};

const BTN_SIZES = {
  // Barre de navigation : en pixels, comme la barre (60 px, retrait 8 px).
  nav: 'h-[44px] px-[18px] text-[14px]',
  sm: 'h-11 px-5 text-[0.9375rem]',
  md: 'h-12 px-6 text-[0.9375rem]',
  lg: 'h-14 px-7 text-[1rem]',
};

/* Libellé long (« Parler de votre projet d'aménagement extérieur ») : il
   passe à la ligne au lieu de déborder, la pastille grandit en hauteur. */
const BTN_WRAP_SIZES = {
  sm: 'min-h-11 py-2.5 px-5 text-[0.9375rem]',
  md: 'min-h-12 py-3 px-6 text-[0.9375rem]',
  lg: 'min-h-14 py-3.5 px-7 text-[1rem]',
};

export function Button({ to, href, variant = 'primary', size = 'md', className, children, icon, arrow = false, wrap = false, ...rest }) {
  const classes = cn(
    'press group/btn inline-flex select-none items-center gap-3 rounded-btn font-medium',
    wrap ? 'max-w-full justify-between text-left leading-snug' : 'justify-center whitespace-nowrap',
    'transition-[background-color,border-color,color,transform] duration-hover ease-out',
    VARIANTS[variant],
    wrap ? BTN_WRAP_SIZES[size] : BTN_SIZES[size],
    className
  );
  const content = (
    <>
      {icon}
      {children}
      {arrow && (
        <Arrow size={15} className="flex-none transition-transform duration-hover ease-out group-hover/btn:translate-x-0.5" />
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

/** Flèche, trait 1,5. */
export function Arrow({ size = 14, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/** Flèche dans un cercle de 36 px, en contour : marque une carte cliquable. */
export function ArrowCircle({ className, tone = 'ink' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'card-arrow grid h-9 w-9 flex-none place-items-center rounded-full border',
        tone === 'ink' ? 'border-ink/25 text-ink' : 'border-ink/40 text-ink',
        className
      )}
    >
      <Arrow size={14} />
    </span>
  );
}

/** Lien texte : le trait se dessine au survol, la flèche dit qu'il mène ailleurs. */
export function TextLink({ to, href, className, children, ...rest }) {
  const classes = cn(
    'press tap group inline-flex items-center gap-2 text-[0.9375rem] font-medium',
    className
  );
  const content = (
    <>
      <span className="link-line pb-0.5">{children}</span>
      <Arrow size={13} className="transition-transform duration-hover ease-out group-hover:translate-x-0.5" />
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}

/**
 * Photo dans un cadre arrondi. Largeur et hauteur toujours renseignées,
 * chargement différé sauf pour l'image d'ouverture (`priority`).
 */
export function Photo({
  src,
  alt,
  width,
  height,
  ratio,
  sizes = IMG_SIZES.half,
  priority = false,
  className,
  imgClassName,
  rounded = 'rounded-card',
  style,
}) {
  return (
    <div className={cn('relative overflow-hidden bg-linen', rounded, ratio, className)} style={style}>
      <img
        {...imageAttrs(src, sizes)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : undefined}
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </div>
  );
}

/**
 * En-tête de page intérieure : le titre seul (D-013), un H1 par page.
 * `children` : ce qui se pose sous le titre (filtres, une ligne).
 * Pages d'index : le bas vaut `block`, la liste suit ses filtres de près.
 */
export function PageHeader({ title, accent, children, className }) {
  return (
    <header className={cn('sec pb-block pt-header', className)}>
      <Container>
        <Reveal as="h1" className="t-h1 max-w-[18ch]">
          {title}
          {accent && (
            <>
              {' '}
              <span className="t-accent">{accent}</span>
            </>
          )}
        </Reveal>
        {children}
      </Container>
    </header>
  );
}

/** Filet de 1 px greige. */
export function Rule({ className }) {
  return <hr className={cn('h-px border-0 bg-greige', className)} />;
}

/* ---------- Équivalents temporaires ----------
   Gardés le temps que chaque page passe à la refonte ; à retirer au lot 6. */
export function Panel({ className, children, as: Tag = 'div', pad = 'p-5 sm:p-8', radius = 'rounded-card', ...rest }) {
  return (
    <Tag className={cn('border border-greige/80 bg-card shadow-soft', pad, radius, className)} {...rest}>
      {children}
    </Tag>
  );
}

export function Media({ src, alt, ratio = 'aspect-[4/5]', className, priority, sizes, width = 1200, height = 900 }) {
  return (
    <Photo src={src} alt={alt} ratio={ratio} className={className} priority={priority} sizes={sizes} width={width} height={height} />
  );
}

export function Label({ children, className }) {
  return <Caps className={className}>{children}</Caps>;
}
