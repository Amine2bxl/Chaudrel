import { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, Button, Container } from '@/components/ui';
import { BronzeGradient, DOOR_POINTS, LETTERS_PATH, MONO_VIEWBOX } from '@/components/ui/Logo';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { BRAND, CTA, KPIS, MESSAGE } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs, SIZES } from '@/lib/image';
import { cn } from '@/lib/utils';

/* Repère du monogramme : viewBox « x y largeur hauteur » du tracé d'origine. */
const [VX, VY, VW, VH] = MONO_VIEWBOX.split(' ').map(Number);
const DOOR_D = `M${DOOR_POINTS.map((p) => p.join(' ')).join(' L')} Z`;
/* Centre de la porte, en fraction du monogramme : c'est là qu'on entre. */
const ORIGIN_X = ((DOOR_POINTS.reduce((s, p) => s + p[0], 0) / 4 - VX) / VW) * 100;
const ORIGIN_Y = ((DOOR_POINTS.reduce((s, p) => s + p[1], 0) / 4 - VY) / VH) * 100;
/* La nuit autour de la porte : un grand aplat percé de la porte, assez large
   pour couvrir l'écran à l'échelle 1 sur n'importe quelle largeur. */
const M = 3600;
const MASK_D = `M${VX - M} ${VY - M} H${VX + VW + M} V${VY + VH + M} H${VX - M} Z ${DOOR_D}`;

const HEADLINE = `${MESSAGE.title} ${MESSAGE.accent}`;

/* Repères posés dans la pièce, en fraction de la photo (16/9, cadrée au centre) :
   ce que nous faisons, là où ça se voit. `wide` : masqué au téléphone (hors cadre). */
const SPOTS = [
  { label: 'Plafonnage', x: 0.44, y: 0.2, to: '/services/finitions-interieures' },
  { label: 'Châssis', x: 0.405, y: 0.37, to: '/services/chassis-et-portes' },
  { label: 'Peinture', x: 0.8, y: 0.36, to: '/services/finitions-interieures', wide: true },
  { label: 'Sols', x: 0.76, y: 0.81, to: '/services/finitions-interieures', wide: true },
];
/* Accès direct aux pages (D-055), posé en bas du hero du premier au dernier
   écran : on choisit sa page sans remonter à la barre ni défiler. */
const ENTRIES = [
  { to: '/services', label: 'Nos métiers', short: 'Métiers', text: 'Du sol au toit, jusqu’au jardin' },
  { to: '/realisations', label: 'Réalisations', short: 'Réalisations', text: 'Nos vrais chantiers' },
  { to: '/a-propos', label: 'Notre entreprise', short: 'Entreprise', text: 'Qui nous sommes' },
  { to: '/#methode', label: 'Méthode', short: 'Méthode', text: 'En quatre étapes' },
];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const range = (p, a, b) => clamp01((p - a) / (b - a));
const ZOOM = 34;
/** Grossissement : lent au départ, puis on traverse la porte. */
const zoom = (p) => 1 + Math.pow(range(p, 0, 0.82), 2.4) * (ZOOM - 1);

/* Chaque couche en fonction de la progression p (0 → 1). Échantillonnées en
   images clés, elles sont ensuite jouées par le navigateur seul. */
const LAYERS = {
  door: (p) => ({ transform: `scale(${zoom(p)})` }),
  letters: (p) => ({ opacity: 1 - range(p, 0.08, 0.3) }),
  panel: (p) => ({ opacity: 1 - range(p, 0.03, 0.2) }),
  mask: (p) => ({ opacity: 1 - range(p, 0.55, 0.86) }),
  glow: (p) => ({ opacity: 1 - range(p, 0, 0.35) }),
  photo: (p) => ({ transform: `scale(${1.14 - 0.14 * range(p, 0.25, 0.8)})` }),
  /* pointerEvents : une couche invisible ne capte plus les appuis de celle d'en dessous. */
  intro: (p) => ({
    opacity: 1 - range(p, 0, 0.16),
    transform: `translateY(${-32 * range(p, 0, 0.16)}px)`,
    pointerEvents: range(p, 0, 0.16) < 0.5 ? 'auto' : 'none',
  }),
  final: (p) => ({
    opacity: range(p, 0.8, 0.98),
    transform: `translateY(${28 * (1 - range(p, 0.8, 0.98))}px)`,
    pointerEvents: range(p, 0.8, 0.98) > 0.5 ? 'auto' : 'none',
  }),
  ...Object.fromEntries(
    SPOTS.map((_, i) => {
      const a = 0.84 + i * 0.035;
      return [
        `spot${i}`,
        (p) => {
          const t = range(p, a, a + 0.07);
          return { opacity: t, transform: `translateY(${10 * (1 - t)}px) scale(${0.9 + 0.1 * t})`, visibility: t > 0 ? 'visible' : 'hidden' };
        },
      ];
    })
  ),
};
const STOPS = 32;
const framesFor = (fn) => Array.from({ length: STOPS + 1 }, (_, i) => ({ offset: i / STOPS, ...fn(i / STOPS) }));

/**
 * Hero - la porte du logo s'ouvre sur une maison.
 *
 * Premier écran : le monogramme CR sur la nuit, la porte bronze, la promesse
 * et deux issues côte à côte, comme la PR 9 : le devis, l'appel. Un seul écran de défilement
 * suffit à entrer : la porte s'efface et laisse voir la photo à travers son
 * contour, on avance vers elle jusqu'au plein cadre, puis une carte pleine dit
 * ce que l'entreprise fait, en chiffres (D-055 : ni verre, ni « bienvenue »).
 * L'accès direct aux pages reste en bas de l'écran du début à la fin.
 *
 * Performance : la nuit est un aplat percé de la porte que l'on agrandit par
 * `transform` - jamais de `clip-path` ni de calcul de mise en page. Les
 * animations sont des Web Animations pilotées par la `ViewTimeline` native :
 * le navigateur les joue sur la carte graphique, sans JavaScript à chaque
 * image. Sans `ViewTimeline`, un écouteur passif ne travaille que pendant le
 * défilement. À l'arrêt, rien ne tourne.
 *
 * `prefers-reduced-motion` : pas d'épinglage, l'état final s'affiche
 * directement (CSS seul, aucun saut au chargement).
 *
 * La photo est une image d'ambiance : elle ne montre pas un chantier
 * Chaudrel et n'est jamais légendée comme tel.
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const refs = useRef({});
  const gid = useId().replace(/:/g, '');
  const bind = (name) => (el) => {
    refs.current[name] = el;
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !section.animate) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const native = typeof window.ViewTimeline === 'function';
    // inset 0 : sans lui, le scroll-padding-top (ancres) décale la frise et le titre s'affiche à moitié fondu.
    const timeline = native ? new window.ViewTimeline({ subject: section, axis: 'block', inset: '0px' }) : null;

    const animations = [];
    for (const [name, fn] of Object.entries(LAYERS)) {
      const el = refs.current[name];
      if (!el) continue;
      const frames = framesFor(fn);
      const anim = native
        ? el.animate(frames, { timeline, rangeStart: 'contain 0%', rangeEnd: 'contain 100%', fill: 'both' })
        : el.animate(frames, { duration: 1000, fill: 'both' });
      if (!native) anim.pause();
      animations.push(anim);
    }

    if (native) return () => animations.forEach((a) => a.cancel());

    // Repli : on ne calcule que lorsque la page défile, une fois par image.
    let frame = 0;
    const sync = () => {
      frame = 0;
      const span = section.offsetHeight - window.innerHeight;
      const p = span > 0 ? clamp01((window.scrollY - section.offsetTop) / span) : 1;
      for (const a of animations) a.currentTime = p * 1000;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      animations.forEach((a) => a.cancel());
    };
  }, []);


  return (
    <section ref={sectionRef} aria-label="Chaudrel Rénovation" className="door-hero relative bg-charcoal">
      <div className="door-stage sticky top-0 flex h-[100svh] min-h-[35rem] flex-col items-center justify-center overflow-hidden pb-[calc(5rem+env(safe-area-inset-bottom))] pt-[calc(var(--nav-top)+var(--nav-h))] text-ink lg:pb-[6.25rem]">
        {/* La maison derrière la porte. */}
        <img
          ref={bind('photo')}
          {...imageAttrs('/photos/salon-moulures.webp', SIZES.full)}
          alt="Salon aux murs enduits, moulures au plafond, parquet à bâtons rompus et cheminée en marbre"
          width="2880"
          height="1620"
          decoding="async"
          fetchpriority="low"
          className="door-photo absolute inset-0 h-full w-full object-cover"
        />
        {/* Voiles légers (D-051) : la pièce reste claire, juste assez d'ombre en
            bas et à gauche pour la carte et la barre. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-charcoal/30" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-charcoal/50 via-charcoal/5 to-transparent sm:block" />

        {/* Les métiers posés dans la pièce. Même cadrage que la photo (cover, 16/9). */}
        <div aria-hidden="true" className="door-spots pointer-events-none absolute left-1/2 top-1/2 z-[1] aspect-video">
          {SPOTS.map((spot, i) => (
            <div
              key={spot.label}
              className={cn('absolute', spot.wide && 'max-sm:hidden')}
              style={{ left: `${spot.x * 100}%`, top: `${spot.y * 100}%`, translate: '-0.4375rem -50%' }}
            >
              <Link ref={bind(`spot${i}`)} to={spot.to} tabIndex={-1} className="door-spot pointer-events-auto">
                <span className="door-spot-dot" />
                <span className="door-spot-label">{spot.label}</span>
              </Link>
            </div>
          ))}
        </div>

        {/* La porte : la nuit percée, le monogramme, le panneau bronze. */}
        <div
          ref={bind('door')}
          aria-hidden="true"
          className="door-mono pointer-events-none relative z-[1] aspect-[476/372] w-[min(52vw,14rem,34svh)] sm:w-[min(40vw,20rem,38svh)] lg:w-[min(28vw,24rem,36svh)]"
          style={{ transformOrigin: `${ORIGIN_X}% ${ORIGIN_Y}%` }}
        >
          <svg
            ref={bind('mask')}
            viewBox={MONO_VIEWBOX}
            className="door-mask absolute inset-0 h-full w-full overflow-visible"
          >
            <path d={MASK_D} fillRule="evenodd" fill="rgb(var(--c-charcoal-rgb))" />
          </svg>
          <div className="door-letters-in absolute inset-0">
            <svg ref={bind('letters')} viewBox={MONO_VIEWBOX} className="door-letters absolute inset-0 h-full w-full">
              <path d={LETTERS_PATH} fillRule="evenodd" className="fill-ink" />
            </svg>
          </div>
          <div className="door-panel-in absolute inset-0" style={{ transformOrigin: `${((600 - VX) / VW) * 100}% 50%` }}>
            <svg ref={bind('panel')} viewBox={MONO_VIEWBOX} className="door-panel absolute inset-0 h-full w-full">
              <defs>
                <BronzeGradient id={gid} />
              </defs>
              <path d={DOOR_D} fill={`url(#${gid})`} />
            </svg>
          </div>
        </div>

        {/* Lueur chaude derrière le monogramme. */}
        <div
          ref={bind('glow')}
          aria-hidden="true"
          className="door-glow pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(40rem_30rem_at_50%_40%,rgb(var(--c-bronze-rgb)/0.16),transparent_70%)]"
        />

        {/* Promesse et actions du premier écran. */}
        <div
          ref={bind('intro')}
          className="door-intro relative z-[3] mt-7 flex w-full flex-col items-center px-5 text-center lg:mt-9"
        >
          <h1 className="t-h1" aria-label={HEADLINE}>
            {[MESSAGE.title, MESSAGE.accent].map((line, l) => (
              <span key={line} aria-hidden="true" className="block">
                {line.split(' ').map((w, i, all) => (
                  <span key={w} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <span
                      className={cn('door-word inline-block', l === 1 && 't-accent')}
                      style={{ animationDelay: `${450 + (l * 3 + i) * 55}ms` }}
                    >
                      {w}
                      {i < all.length - 1 && '\u00a0'}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="door-bar t-lead mt-3 max-w-[36ch] text-balance text-ink/85 sm:max-w-[44ch] lg:mt-4">{MESSAGE.text}</p>

          <div className="door-bar mt-6 flex w-full max-w-[22rem] gap-2.5 sm:w-auto sm:max-w-none lg:mt-7">
            <Button
              to={CTA.to}
              size="lg"
              className="flex-1 px-5 sm:flex-none sm:px-7"
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero' })}
            >
              <span className="sm:hidden">{CTA.short}</span>
              <span className="hidden sm:inline">{CTA.label}</span>
            </Button>
            <Button
              href={`tel:${BRAND.phones[0].tel}`}
              variant="outline"
              size="lg"
              icon={<PhoneIcon width={16} height={16} aria-hidden="true" />}
              className="px-5 tabular-nums sm:px-7"
              onClick={() => track(EVENTS.PHONE_CLICK, { source: 'hero' })}
              aria-label={`Appeler ${BRAND.phones[0].name} au ${BRAND.phones[0].number}`}
            >
              <span className="sm:hidden">Appeler</span>
              <span className="hidden sm:inline">{BRAND.phones[0].number}</span>
            </Button>
          </div>
          <p className="door-bar mt-3 text-[max(12px,0.8125rem)] text-muted">{CTA.note}</p>
        </div>

        {/* Derrière la porte : ce que nous faisons, en clair et en chiffres,
            sur une carte pleine alignée sur le bord gauche du contenu. */}
        <Container className="pointer-events-none absolute inset-x-0 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-[4] lg:bottom-[calc(5.25rem+1.75rem)]">
          <div
            ref={bind('final')}
            className="door-final pointer-events-auto rounded-card border border-ink/[0.1] bg-ivory p-5 shadow-raised sm:w-[34rem] sm:p-8"
          >
            <h2 className="t-h2">
              On rénove <span className="t-accent">toute la maison.</span>
            </h2>
            <p className="t-body mt-3 text-ink/85">
              Gros œuvre, techniques, finitions : nous coordonnons tous les intervenants. Vous ne parlez qu’à{' '}
              {BRAND.founders[0].name}.
            </p>
            <Kpis className="mt-5 sm:mt-6" />
            <div className="mt-5 flex gap-2.5 sm:mt-6">
              <Button
                to={CTA.to}
                size="lg"
                className="flex-1 px-5 sm:px-7"
                onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero_card' })}
              >
                {CTA.label}
              </Button>
            </div>
            {/* Téléphone : l'accès direct tient dans la carte, la barre d'onglets occupe le bas. */}
            <ul className="mt-4 flex justify-between text-[0.875rem] font-medium lg:hidden">
              {ENTRIES.slice(1).map((e) => (
                <li key={e.to}>
                  <Link to={e.to} className="tap inline-flex items-center gap-1.5 text-ink/85">
                    <span className="link-under">{e.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>

        <nav aria-label="Accès direct" className="absolute inset-x-0 bottom-0 z-[5] hidden border-t border-ink/[0.1] bg-charcoal lg:block">
          <Container as="ul" className="grid h-[5.25rem] grid-cols-4">
            {ENTRIES.map((e, i) => (
              <li key={e.to} className={cn('flex', i > 0 && 'border-l border-ink/[0.1]')}>
                <Link
                  to={e.to}
                  className={cn(
                    'group flex flex-1 items-center justify-between gap-4 pr-6 transition-colors duration-hover ease-out hover:bg-ink/[0.05]',
                    i > 0 && 'pl-6'
                  )}
                >
                  <span>
                    <span className="block text-[1.0625rem] font-semibold leading-tight">{e.label}</span>
                    <span className="mt-1 block text-[max(12px,0.875rem)] leading-tight text-muted">{e.text}</span>
                  </span>
                  <Arrow size={15} className="flex-none text-gilt transition-transform duration-hover ease-out group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </Container>
        </nav>
      </div>
    </section>
  );
}

/** Les quatre chiffres vérifiés, en grand (site.js, KPIS). */
export function Kpis({ className }) {
  return (
    <dl className={cn('grid grid-cols-4 gap-x-3', className)}>
      {KPIS.map((k) => (
        <div key={k.label} className="flex flex-col-reverse justify-end border-t border-gilt/40 pt-2.5">
          <dt className="mt-1 text-[0.75rem] leading-tight text-muted sm:text-[max(12px,0.875rem)]">{k.label}</dt>
          <dd className="whitespace-nowrap font-display text-[1.25rem] leading-none text-ink sm:text-[1.75rem]">{k.value}</dd>
        </div>
      ))}
    </dl>
  );
}
