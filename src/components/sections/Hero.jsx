import { useEffect, useId, useRef } from 'react';
import { Button } from '@/components/ui';
import { BronzeGradient, DOOR_POINTS, LETTERS_PATH, MONO_VIEWBOX } from '@/components/ui/Logo';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { BRAND, CTA, whatsappUrl } from '@/data/site';
import { SERVICES } from '@/data/services';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs, SIZES } from '@/lib/image';
import usePointerGlow from '@/lib/usePointerGlow';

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
const NUMBERS = ['Zéro', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'];
const SERVICE_COUNT = NUMBERS[SERVICES.length] ?? SERVICES.length;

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
  intro: (p) => ({ opacity: 1 - range(p, 0, 0.16), transform: `translateY(${-32 * range(p, 0, 0.16)}px)` }),
  fade: (p) => ({ opacity: 1 - range(p, 0, 0.12) }),
  final: (p) => ({ opacity: range(p, 0.8, 0.98), transform: `translateY(${28 * (1 - range(p, 0.8, 0.98))}px)` }),
};
const STOPS = 32;
const framesFor = (fn) => Array.from({ length: STOPS + 1 }, (_, i) => ({ offset: i / STOPS, ...fn(i / STOPS) }));

/**
 * Hero - la porte du logo s'ouvre sur une maison.
 *
 * Premier écran : le monogramme CR sur la nuit, la porte bronze, la promesse
 * et les trois issues (devis, appel, WhatsApp). Un seul écran de défilement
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
  const glow = usePointerGlow();
  const bind = (name) => (el) => {
    refs.current[name] = el;
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !section.animate) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const native = typeof window.ViewTimeline === 'function';
    const timeline = native ? new window.ViewTimeline({ subject: section, axis: 'block' }) : null;

    const animations = [];
    for (const [name, fn] of Object.entries(LAYERS)) {
      const els = name === 'fade' ? [refs.current.fade, refs.current.fade2, refs.current.fade3] : [refs.current[name]];
      const frames = framesFor(fn);
      for (const el of els) {
        if (!el) continue;
        const anim = native
          ? el.animate(frames, { timeline, rangeStart: 'contain 0%', rangeEnd: 'contain 100%', fill: 'both' })
          : el.animate(frames, { duration: 1000, fill: 'both' });
        if (!native) anim.pause();
        animations.push(anim);
      }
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
        {/* Lumière de fin de journée : un voile brun posé en multiplication réchauffe
            la photo, puis la nuit remonte du bas et descend du haut. */}
        <div aria-hidden="true" className="absolute inset-0 bg-walnut/45 mix-blend-multiply" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/20 to-charcoal/60" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-charcoal/70 via-transparent to-transparent sm:block" />

        {/* La porte : la nuit percée, le monogramme, le panneau bronze. */}
        <div
          ref={bind('door')}
          aria-hidden="true"
          className="door-mono relative z-[1] aspect-[476/372] w-[min(72vw,22.5rem,58svh)] sm:w-[min(50vw,28.75rem,60svh)] lg:w-[min(38vw,33.75rem,62vh)]"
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

          <div
            data-page-cta
            {...glow}
            className="door-bar glass mt-8 flex w-full max-w-[22rem] items-center gap-1.5 rounded-full p-1.5 sm:w-auto sm:max-w-none"
          >
            <Button
              to="/devis"
              size="lg"
              className="flex-1 sm:flex-none"
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero' })}
            >
              {CTA.short}
            </Button>
            <a
              href={`tel:${BRAND.phones[0].tel}`}
              onClick={() => track(EVENTS.PHONE_CLICK, { source: 'hero' })}
              aria-label={`Appeler ${BRAND.phones[0].name} au ${BRAND.phones[0].number}`}
              className="flex h-14 flex-none items-center justify-center gap-2.5 rounded-full px-5 text-[0.9375rem] font-medium text-ink transition-[background-color,transform] duration-hover ease-out hover:bg-ink/10 active:scale-[0.97]"
            >
              <PhoneIcon width={16} height={16} aria-hidden="true" />
              <span className="hidden tabular-nums sm:inline">{BRAND.phones[0].number}</span>
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'hero' })}
              aria-label="Écrire sur WhatsApp"
              className="flex h-14 flex-none items-center justify-center gap-2.5 rounded-full px-5 text-[0.9375rem] font-medium text-ink transition-[background-color,transform] duration-hover ease-out hover:bg-ink/10 active:scale-[0.97]"
            >
              <WhatsappIcon width={17} height={17} />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Repères de coin. */}
        <p
          ref={bind('fade')}
          className="door-fade t-caps absolute bottom-8 left-8 z-[3] hidden text-ink/70 md:block lg:left-12"
        >
          Rénovation · depuis {BRAND.founded}
        </p>
        <p
          ref={bind('fade2')}
          className="door-fade t-caps absolute bottom-8 right-8 z-[3] hidden text-right leading-[1.9] text-ink/70 md:block lg:right-12"
        >
          Bruxelles
          <br />
          Toute la Belgique
        </p>
        <span
          ref={bind('fade3')}
          aria-hidden="true"
          className="door-fade absolute bottom-0 left-1/2 z-[3] h-12 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-gilt/70"
        />

        {/* Derrière la porte : l'offre, sur une carte de verre. */}
        <div
          ref={bind('final')}
          data-page-cta
          {...glow}
          className="door-final glass absolute inset-x-4 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-[4] rounded-[1.75rem] p-6 sm:inset-x-auto sm:left-8 sm:w-[34rem] sm:p-10 lg:bottom-14 lg:left-12"
        >
          <h2 className="t-h2">Bienvenue chez vous.</h2>
          <p className="t-lead mt-4 text-ink/85">
            {SERVICE_COUNT} métiers, un seul interlocuteur : {BRAND.founders[0].name}, du premier plan à la remise des clés.
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Button to="/devis" size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero_card' })}>
              {CTA.label}
            </Button>
            <Button to="/realisations" variant="outlineLight" size="lg">
              Nos réalisations
            </Button>
          </div>
          <p className="t-small mt-5 text-ink/70">
            {BRAND.promises.quote} · {BRAND.promises.responseTime}
          </p>
        </div>
      </div>
    </section>
  );
}
