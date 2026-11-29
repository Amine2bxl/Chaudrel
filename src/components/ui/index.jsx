import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { imageAttrs, SIZES as IMG_SIZES } from '@/lib/image';
import { PENDING } from '@/data/site';
import Reveal from '@/lib/reveal';
import usePointerGlow from '@/lib/usePointerGlow';

/* ============================================================
   Primitives - tout le site est composé de ces briques.
   ============================================================ */

export function Container({ className, children, as: Tag = 'div' }) {
  return <Tag className={cn('mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12', className)}>{children}</Tag>;
}

const TONES = {
  // Transparent : la matière de la page (lumières, grain) passe sous les sections.
  cream: 'text-ink',
  white: 'bg-shell text-ink', // « white » historique : coquille, jamais blanc pur
  shell: 'bg-shell text-ink',
  sand: 'bg-sand text-ink',
  // `on-dark` déclenche la compensation typographique du texte clair.
  bark: 'bg-bark text-cream on-dark',
  // Tons des pages de la refonte, ramenés à l'identité de la PR #7 : une
  // seule nuit chaude, ce sont les cartes de verre qui rythment la page.
  paper: 'text-ink',
  deep: 'text-ink',
};

export function Section({ id, tone = 'cream', className, children, as: Tag = 'section', ...rest }) {
  return (
    <Tag id={id} className={cn('py-section', TONES[tone], className)} {...rest}>
      {children}
    </Tag>
  );
}

/** Filet horizontal qui se dessine à l'apparition. */
export function Rule({ tone = 'dark', className, delay = 0 }) {
  return (
    <Reveal
      from="line"
      delay={delay}
      className={cn('h-px w-full', tone === 'light' ? 'bg-cream/20' : 'bg-ink/15', className)}
    />
  );
}

export function Label({ children, tone = 'dark', className }) {
  return (
    <span className={cn('t-label', tone === 'light' ? 'text-cream/65' : 'text-ink/65', className)}>{children}</span>
  );
}

/**
 * En-tête de section : le titre seul. Pas de phrase dessous, pas de sur-titre :
 * la section se lit à son titre et à ce qu'elle montre. `children` se pose en
 * regard (un lien, une commande), jamais un paragraphe.
 */
export function SectionHeading({ title, tone = 'dark', className, children }) {
  return (
    <div className={cn('flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between', className)}>
      <Reveal>
        {/* La largeur se pose sur le titre : `ch` se calcule sur sa police. */}
        <h2 className={cn('t-h2 max-w-[18ch] text-balance', tone === 'light' ? 'text-cream' : 'text-ink')}>{title}</h2>
      </Reveal>
      {children}
    </div>
  );
}

/* ---------- Boutons ----------
   Commandes en pilule, libellé en casse normale. L'action de la marque - le
   devis - porte le bronze de la porte du logo, libellé en noir chaud (5,0:1).
   Au clic, le bouton s'enfonce légèrement (scale 0.97) : la pression se
   voit sans attendre la page suivante. */

const VARIANTS = {
  // Libellé en `bark` : foncé dans tous les contextes (5,6:1 sur le bronze).
  solid: 'btn-solid',
  solidLight: 'bg-cream text-ink shadow-soft hover:bg-shell hover:shadow-lift',
  outline: 'btn-soft',
  outlineLight: 'btn-soft',
  soft: 'btn-soft',
  line: 'btn-soft',
};

const SIZES = {
  sm: 'h-10 px-5 text-[14px]',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-[15px]',
};

/* Pastille de flèche logée dans la pilule : elle donne la direction et
   glisse au survol. Décorative - le libellé dit déjà où l'on va. */
const ARROW_TONE = {
  solid: 'bg-white/15 text-white',
  solidLight: 'bg-ink/[0.08] text-ink',
  outline: 'bg-white/10 text-white',
  outlineLight: 'bg-white/10 text-white',
  soft: 'bg-white/10 text-white',
  line: 'bg-white/10 text-white',
};

function ArrowChip({ variant }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        '-mr-3 ml-1 grid h-8 w-8 flex-none place-items-center rounded-full',
        'transition-transform duration-300 ease-soft group-hover/btn:translate-x-0.5',
        ARROW_TONE[variant]
      )}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M1.5 6h9M7 2.5 10.5 6 7 9.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Button({ to, href, variant = 'solid', size = 'md', arrow = false, className, children, ...rest }) {
  const classes = cn(
    'group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium tracking-[-0.005em]',
    'transition-[background-color,box-shadow,transform,border-color] duration-200 ease-soft',
    'active:scale-[0.97]',
    VARIANTS[variant],
    SIZES[size],
    className
  );

  const content = (
    <>
      {children}
      {arrow && <ArrowChip variant={variant} />}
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
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

/** Lien texte avec soulignement qui se déploie au survol. La flèche est
    toujours là : un lien discreet doit quand même dire qu'il mène quelque
    part, et elle se décale au survol. */
export function TextLink({ to, href, className, children, tone = 'dark', ...rest }) {
  const classes = cn(
    'link-line tap group t-label inline-flex items-center gap-1.5 pb-1',
    tone === 'light' ? 'text-cream' : 'text-ink',
    className
  );

  const arrow = (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="flex-none transition-transform duration-fast ease-soft group-hover:translate-x-0.5"
    >
      <path d="M1 5.5h9M6.5 2 10 5.5 6.5 9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
        {arrow}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
      {arrow}
    </a>
  );
}

/** Image au ratio contrôlé, révélée par un volet au scroll. */
export function Media({
  src,
  alt,
  ratio = 'aspect-[4/5]',
  className,
  imgClassName,
  priority = false,
  reveal = true,
  revealFrom = 'veil',
  sizes = IMG_SIZES.half,
  width = 1200,
  height = 900,
}) {
  const img = (
    <img
      {...imageAttrs(src, sizes)}
      alt={alt}
      // Dimensions déclarées : le navigateur réserve la place avant que la
      // photo arrive. Sans elles, le texte qui suit saute au chargement.
      // Le cadre impose déjà son rapport ; ces valeurs ne servent qu'au calcul.
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      className={cn('h-full w-full object-cover', imgClassName)}
    />
  );

  const shell = cn('overflow-hidden rounded-lg bg-sand', ratio, className);

  if (!reveal) return <div className={shell}>{img}</div>;

  return (
    <Reveal from={revealFrom ?? 'veil'} className={shell}>
      {img}
    </Reveal>
  );
}

/**
 * Surface d'un bloc, choisie par sa fonction (LOT 2) :
 * - `smoke` (défaut) : verre fumé, vrai flou, pour le panneau qui porte la
 *   section. Un ou deux par page, pas plus : c'est la matière la plus chère.
 * - `mineral` : surface secondaire mate, sans flou ni reflet.
 * - `photo` : verre clair posé sur une image.
 * `selected` passe la surface en état bronze. `interactive` allume l'arête
 * en bronze sous le pointeur (seulement sur ce qui se clique).
 * `pad` et `radius` se remplacent en entier (pas de fusion de classes ici).
 */
const SURFACES = { smoke: 'glass-light', mineral: 'surface-mineral', photo: 'glass-dark' };

export function Panel({
  variant = 'smoke',
  selected = false,
  interactive = false,
  pad = 'p-5 sm:p-8',
  radius = 'rounded-[28px]',
  className,
  children,
  as: Tag = 'div',
  ...rest
}) {
  const glow = usePointerGlow();
  return (
    <Tag
      {...(variant === 'mineral' ? {} : glow)}
      className={cn(
        SURFACES[variant],
        interactive && 'glass-interactive',
        selected && 'is-selected',
        pad,
        radius,
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Repli - un intitulé, un chevron qui pivote, du contenu qui se déploie.
 *
 * Motif repris du `StreakCard` de 21st.dev, réécrit dans notre système : le
 * composant d'origine dépendait de shadcn et d'un `StreakCalendar` absent, et
 * apportait ses propres jetons (`bg-card`, `text-primary`) en parallèle des
 * nôtres. Seule la mécanique était utile.
 *
 * `aria-expanded` + `aria-controls` : un lecteur d'écran annonce l'état et
 * trouve la zone pilotée.
 */
export function Disclosure({ title, defaultOpen = false, className, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className={cn('overflow-hidden rounded-lg border border-ink/[0.09] bg-shell', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={contentId}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-fast hover:bg-cream/60"
      >
        <span className="t-h3">{title}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className={cn('flex-none text-ink/70 transition-transform duration-300 ease-soft', open && 'rotate-180')}
        >
          <path d="M2 5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div id={contentId} className="border-t border-ink/[0.09] px-5 py-5">
          {children}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   Briques ajoutées par la refonte, dans le langage de la PR #7.
   ============================================================ */

export function ArrowGlyph({ className }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false" className={cn('flex-none', className)}>
      <path d="M1.5 6h9M7 2.5 10.5 6 7 9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** En-tête de section : le titre (Prata) et, en regard, une phrase d'appui ou un lien. */
export function SectionHead({ title, intro, aside, as: H = 'h2', id, className }) {
  return (
    <div className={cn('flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between', className)}>
      <Reveal>
        <H id={id} className="t-h2 max-w-[18ch] text-balance text-ink">
          {title}
        </H>
      </Reveal>
      {(intro || aside) && (
        <Reveal delay={80} className="flex max-w-[30rem] flex-col items-start gap-4 lg:items-end lg:text-right">
          {intro && <p className="t-small text-ink/70">{intro}</p>}
          {aside}
        </Reveal>
      )}
    </div>
  );
}

/** Photo dans sa case arrondie, volet au défilement, légende facultative. */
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
      {caption && <figcaption className="t-caption mt-3 px-1 text-ink/60">{caption}</figcaption>}
    </figure>
  );
}

/**
 * Emplacement d'une photo à venir (D-028) : hachures dans une case, jamais
 * confondu avec une photo ; masqué quand PENDING.showPlaceholders est faux.
 */
export function PhotoSlot({ subject, ratio = 'aspect-[4/3]', compact = false, className, children }) {
  if (!PENDING.showPlaceholders) return null;
  return (
    <figure className={className}>
      <div className={cn('slot grid place-items-center', ratio)} role="img" aria-label={`Photo à venir : ${subject}`}>
        <div className={cn('flex max-w-[22rem] flex-col items-center text-center', compact ? 'gap-2 px-2' : 'gap-4 px-6')}>
          {children ?? (
            <svg width="88" height="66" viewBox="0 0 96 72" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M8 70h80M16 70V32L48 8l32 24v38" strokeLinejoin="round" />
              <path d="M42 70V50l9-4v24" stroke="#AE8A56" />
              <path d="M24 40h10v9H24zM62 40h10v9H62z" />
            </svg>
          )}
          <span className="t-label text-ink/60">Photo à venir</span>
          {!compact && <span className="t-caption text-ink/60">{subject}</span>}
        </div>
      </div>
    </figure>
  );
}

/** Fil d'Ariane discret, au-dessus du titre de page. */
export function Breadcrumbs({ items, className }) {
  return (
    <nav aria-label="Fil d’Ariane" className={className}>
      <ol className="t-caption flex flex-wrap items-center gap-x-2 gap-y-1 text-cream/60">
        {items.map((it, i) => (
          <li key={it.to ?? it.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.to && i < items.length - 1 ? (
              <Link to={it.to} className="link-under hover:text-cream">
                {it.label}
              </Link>
            ) : (
              <span aria-current={i === items.length - 1 ? 'page' : undefined} className="text-cream/80">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
