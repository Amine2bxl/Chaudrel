import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs, SIZES as IMG_SIZES } from '@/lib/image';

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
  // Bande en creux : un bord visible, donc pas de `.sec`.
  linen: 'bg-linen',
  card: 'bg-card',
  // Moment le plus profond : texte crème, accents dorés.
  charcoal: 'on-dark bg-charcoal',
  // Brun qui monte puis redescend : la lumière d'une lampe dans la nuit.
  dusk: 'sec bg-dusk',
  // Beige très foncé, brun clair : la nuance claire du site (D-050).
  umber: 'bg-umber',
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
 * Titre de section, sans sur-titre. `accent` : la fin du titre passe en
 * bronze. `lead` : une phrase qui explique (D-055). `children` se pose en
 * regard (un lien, un bouton).
 */
export function SectionHeading({ title, accent, as: Tag = 'h2', id, className, titleClassName, lead, children }) {
  return (
    <div className={cn('flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-5', className)}>
      <div>
        <Tag id={id} className={cn('t-h2 max-w-[24ch] text-balance', titleClassName)}>
          {title}
          {accent && (
            <>
              {' '}
              <span className="t-accent">{accent}</span>
            </>
          )}
        </Tag>
        {lead && <p className="t-lead mt-3 max-w-[56ch] text-ink/80">{lead}</p>}
      </div>
      {children && <div className="flex-none">{children}</div>}
    </div>
  );
}

/* ---------- Boutons ----------
   Rectangles arrondis de 10 px (géométrie de la PR 9, comme la barre de
   navigation), libellé en casse normale. Trois hauteurs : 44, 48, 56 px.
   Un seul bouton principal par écran : bronze patiné, libellé blanc chaud
   (D-050). À l'appui, le bouton s'enfonce (scale .97). */
const VARIANTS = {
  // Bronze patiné, libellé blanc ; au survol, le reflet glisse (btn-bronze).
  primary: 'btn-bronze',
  outline: 'border border-ink/25 text-ink hover:border-ink/60 hover:bg-ink/[0.05]',
  // Sur la bande de bronze : crème plein, texte de la page.
  cream: 'bg-ink text-ivory hover:bg-[#fff8ee]',
  creamOutline: 'border border-[#fff8ee]/60 text-[#fff8ee] hover:border-[#fff8ee] hover:bg-[#fff8ee]/10',
  quiet: 'bg-card text-ink border border-greige hover:border-ink/40',
};

const BTN_SIZES = {
  // Barre de navigation : en pixels, comme la barre (60 px, retrait 8 px).
  // D-052 : le devis de la barre, aplati (38 px, 44 avant) ; le téléphone se pose à côté.
  nav: 'h-[38px] px-4 text-[14px]',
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

/**
 * Liste d'étiquettes (D-050, rectangles plats depuis D-052) : ce qu'un métier
 * ou un chantier comprend, en quelques mots chacun.
 */
export function Pills({ items, className, size = 'md' }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            'inline-flex items-center rounded-tag bg-ink/[0.05] text-ink/85 ring-1 ring-inset ring-ink/[0.12]',
            size === 'sm' ? 'h-7 px-2.5 text-[0.8125rem]' : 'h-8 px-3 text-[0.875rem]'
          )}
        >
          {item}
        </li>
      ))}
    </ul>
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
