import { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button, Container } from '@/components/ui';
import { BronzeGradient, DOOR_POINTS, LETTERS_PATH, MONO_VIEWBOX } from '@/components/ui/Logo';
import { CalendarIcon, ClockIcon, PersonIcon, PhoneIcon, QuoteIcon } from '@/components/ui/BrandIcons';
import { BRAND, CTA } from '@/data/site';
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
const M = 2400;
const MASK_D = `M${VX - M} ${VY - M} H${VX + VW + M} V${VY + VH + M} H${VX - M} Z ${DOOR_D}`;

const HEADLINE = 'Du premier plan à la dernière clé.';

/* Repères posés dans la pièce, en fraction de la photo (16/9, cadrée au centre) :
   ce que nous faisons, là où ça se voit. `wide` : masqué au téléphone (hors cadre). */
const SPOTS = [
  { label: 'Plafonnage', x: 0.44, y: 0.2, to: '/services/finitions-interieures' },
  { label: 'Châssis', x: 0.405, y: 0.37, to: '/services/chassis-et-portes' },
  { label: 'Peinture', x: 0.86, y: 0.36, to: '/services/finitions-interieures', wide: true },
  { label: 'Sols', x: 0.78, y: 0.9, to: '/services/finitions-interieures', wide: true },
];
/* Les quatre faits de l'entreprise (D-053), dans la carte du hero : une
   grille de cases à filets, plus de badges sous le hero. */
const FACTS = [
  { icon: CalendarIcon, label: `Depuis ${BRAND.founded}` },
  { icon: PersonIcon, label: 'Un seul interlocuteur' },
  { icon: QuoteIcon, label: 'Devis poste par poste' },
  { icon: ClockIcon, label: BRAND.promises.responseTime },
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
  fade: (p) => ({ opacity: 1 - range(p, 0, 0.12) }),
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
 * contour, on avance vers elle jusqu'au plein cadre, puis une carte de verre
 * porte l'offre.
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

  const words = HEADLINE.split(' ');

  return (
    <section ref={sectionRef} aria-label="Chaudrel Rénovation" className="door-hero relative bg-charcoal">
      <div className="door-stage sticky top-0 flex h-[100svh] min-h-[35rem] flex-col items-center justify-center overflow-hidden text-ink">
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
          className="door-mono pointer-events-none relative z-[1] aspect-[476/372] w-[min(72vw,22.5rem,58svh)] sm:w-[min(50vw,28.75rem,60svh)] lg:w-[min(38vw,33.75rem,62vh)]"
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
          className="door-intro relative z-[3] mt-9 flex w-full flex-col items-center px-5 text-center"
        >
          <h1 className="t-h1 max-w-[16ch] text-balance sm:max-w-none" aria-label={HEADLINE}>
            {words.map((w, i) => (
              <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span className="door-word inline-block" style={{ animationDelay: `${650 + i * 55}ms` }}>
                  {w}
                  {i < words.length - 1 && ' '}
                </span>
              </span>
            ))}
          </h1>

          <div data-page-cta className="door-bar mt-9 flex w-full max-w-[22rem] flex-col gap-2.5 sm:w-auto sm:max-w-none sm:flex-row">
            <Button to={CTA.to} size="lg" onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero' })}>
              {CTA.short}
            </Button>
            <Button
              href={`tel:${BRAND.phones[0].tel}`}
              variant="outline"
              size="lg"
              icon={<PhoneIcon width={16} height={16} aria-hidden="true" />}
              className="tabular-nums"
              onClick={() => track(EVENTS.PHONE_CLICK, { source: 'hero' })}
              aria-label={`Appeler ${BRAND.phones[0].name} au ${BRAND.phones[0].number}`}
            >
              {BRAND.phones[0].number}
            </Button>
          </div>
        </div>

        {/* Le fil de défilement : seul repère sous la promesse (repères de coin retirés, D-048). */}
        <span
          ref={bind('fade')}
          aria-hidden="true"
          className="door-fade absolute bottom-0 left-1/2 z-[3] h-12 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-gilt/70"
        />

        {/* Derrière la porte : l'offre, sur une carte de verre alignée sur le
            bord gauche du contenu. Au téléphone, elle laisse la barre d'onglets. */}
        <Container className="pointer-events-none absolute inset-x-0 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-[4] sm:bottom-10 lg:bottom-14">
          <div
            ref={bind('final')}
            data-page-cta
            className="door-final glass pointer-events-auto rounded-frame p-6 sm:w-[30rem] sm:p-8"
          >
            <h2 className="t-h2">Bienvenue chez vous.</h2>
            <ul className="mt-5 grid grid-cols-2 border-y border-ink/[0.12]">
              {FACTS.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className={cn(
                    'flex items-center gap-2 py-3 text-[0.8125rem] font-medium leading-tight text-ink sm:gap-2.5 sm:text-[0.9375rem]',
                    i % 2 === 0 ? 'border-r border-ink/[0.12] pr-3' : 'pl-4',
                    i < 2 && 'border-b border-ink/[0.12]'
                  )}
                >
                  <Icon aria-hidden="true" className="size-4 flex-none text-gilt" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Button to={CTA.to} size="lg" onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero_card' })}>
                {CTA.label}
              </Button>
              <Button to="/realisations" variant="outline" size="lg">
                Nos réalisations
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
