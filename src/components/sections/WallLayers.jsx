import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Container, Section, TextLink } from '@/components/ui';
import { CTA } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { WALL } from '@/data/materials';
import GEO from '@/data/wall-3d.json';

/* Largeur d'affichage du plateau : sert au `sizes` de chaque couche. */
const STAGE = { desktop: '38rem', mobile: '92vw' };
const FRONT = GEO.layers.brique;

/** Vignette de chaque couche dans sa pastille : le rendu lui-même, en petit. */
const thumb = (key) => (key === 'chassis' ? GEO.layers.chassis.src : GEO.layers[key].src.replace('.webp', '-480.webp'));

/** Centre de la couche active, pour y faire glisser la lueur (centre du mur au repos). */
const glowAt = (key) => {
  const g = key && GEO.layers[key];
  if (!g) return undefined;
  const h = (g.width * GEO.w * g.h) / (g.w * GEO.h);
  return { '--gx': `${(g.x + g.width / 2).toFixed(1)}%`, '--gy': `${(g.y + h / 2).toFixed(1)}%` };
};

/**
 * Le mur, couche par couche : cinq rendus 3D superposés, de l'intérieur
 * (fond) vers la rue (devant). À l'arrivée, le mur s'ouvre comme un jeu de
 * cartes étalé ; au repos, chaque couche respire ; au survol, elle se soulève
 * et une étiquette suit la souris. Au toucher : premier appui = soulever,
 * second = ouvrir la page. Au clavier : les pastilles font la même chose.
 *
 * Les zones de survol sont des contours SVG fixes (pas de tremblement quand
 * la couche bouge). Tout le mouvement est en CSS (`index.css`, `.wall`).
 */
export default function WallLayers() {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(false);
  const [tip, setTip] = useState(false);
  const stageRef = useRef(null);
  const tipRef = useRef(null);
  const touch = useRef(false);
  const leave = useRef(0);
  const navigate = useNavigate();

  // Ouverture une fois visible ; respiration seulement à l'écran.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setOpen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setLive(e.isIntersecting);
        if (e.isIntersecting) setOpen(true);
        else setActive(null);
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(leave.current), []);

  /** Place l'étiquette près du pointeur, bascule à gauche près du bord. */
  const place = (e) => {
    const stage = stageRef.current;
    const t = tipRef.current;
    if (!stage || !t) return;
    const r = stage.getBoundingClientRect();
    let x = e.clientX - r.left + 18;
    const y = e.clientY - r.top + 18;
    if (x + t.offsetWidth > r.width) x = Math.max(4, e.clientX - r.left - t.offsetWidth - 14);
    t.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };

  const enter = (key, e) => {
    clearTimeout(leave.current);
    if (e.pointerType === 'touch') return;
    setActive(key);
    setTip(true);
    place(e);
  };

  const out = () => {
    clearTimeout(leave.current);
    leave.current = setTimeout(() => {
      setActive(null);
      setTip(false);
    }, 90);
  };

  const press = (l, e) => {
    if (touch.current && active !== l.key) {
      setActive(l.key);
      setTip(true);
      place(e);
      return;
    }
    navigate(l.to);
  };

  const current = WALL.layers.find((l) => l.key === active);

  return (
    <Section className="isolate overflow-x-clip" aria-labelledby="wall-title">
      <Container>
        <div className="grid grid-cols-1 items-center gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-12 lg:gap-y-8">
          <Reveal className="lg:col-span-5 lg:self-end">
            <h2 id="wall-title" className="t-h2 max-w-[12ch] text-balance">
              Un mur, <span className="t-accent">couche par couche.</span>
            </h2>
            <p className="t-lead mt-4 max-w-[42ch] text-ink/85">
              Plafonnage, maçonnerie, isolation, parement, châssis : Chaudrel prend chaque couche en charge. Vous n’avez
              rien à coordonner.
            </p>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div
              ref={stageRef}
              role="img"
              aria-label={WALL.alt}
              data-open={open || undefined}
              data-live={live || undefined}
              data-active={active || undefined}
              className="wall relative mx-auto w-full max-w-[38rem] select-none"
              style={{ aspectRatio: `${GEO.w} / ${GEO.h}`, ...glowAt(active) }}
            >
              {/* Lueurs derrière le mur, sur leur propre rythme ; elles glissent vers la couche active. */}
              <div aria-hidden="true" className="wall-glow wall-glow-a" />
              <div aria-hidden="true" className="wall-glow wall-glow-b" />
              <Layer geo={GEO.shadow} className="wall-shadow" />

              {WALL.layers.map((l, i) => {
                const g = GEO.layers[l.key];
                return (
                  <div
                    key={l.key}
                    className="wall-move pointer-events-none absolute inset-0"
                    style={{ '--dx': `${FRONT.x - g.x}%`, '--dy': `${FRONT.y - g.y}%`, '--i': i }}
                  >
                    <div className="wall-breath absolute inset-0">
                      <div className="wall-lift absolute inset-0" data-on={active === l.key || undefined}>
                        <Layer geo={g} />
                      </div>
                    </div>
                  </div>
                );
              })}

              <svg
                viewBox={`0 0 ${GEO.w} ${GEO.h}`}
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
                onPointerLeave={(e) => e.pointerType === 'mouse' && out()}
                onPointerMove={tip ? place : undefined}
              >
                {WALL.layers.map((l) => (
                  <path
                    key={l.key}
                    d={GEO.layers[l.key].path}
                    fill="transparent"
                    className="cursor-pointer"
                    onPointerEnter={(e) => enter(l.key, e)}
                    onPointerDown={(e) => {
                      touch.current = e.pointerType !== 'mouse';
                    }}
                    onClick={(e) => press(l, e)}
                  />
                ))}
              </svg>

              <div
                ref={tipRef}
                aria-hidden="true"
                data-show={(tip && current) || undefined}
                className="wall-tip pointer-events-none absolute left-0 top-0 z-10 whitespace-nowrap"
              >
                <div className="rounded-full border border-ink/10 bg-walnut px-3.5 py-1.5 shadow-soft">
                  {current && (
                    <p className="flex items-baseline gap-2 text-[0.9375rem] font-medium text-ink">
                      <span className="text-[0.75rem] font-semibold tabular-nums text-gilt">{current.n}</span>
                      {current.name}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:self-start">
            <ul
              className="-mx-gutter flex gap-2 overflow-x-auto px-gutter py-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
              aria-label="Les couches du mur"
            >
              {WALL.layers.map((l) => (
                <li key={l.key} className="flex-none">
                  <Link
                    to={l.to}
                    onPointerEnter={() => {
                      clearTimeout(leave.current);
                      setActive(l.key);
                      setTip(false);
                    }}
                    onPointerLeave={out}
                    onFocus={() => {
                      clearTimeout(leave.current);
                      setActive(l.key);
                      setTip(false);
                    }}
                    onBlur={out}
                    data-on={active === l.key || undefined}
                    className="wall-chip press"
                  >
                    <span className="wall-chip-thumb" aria-hidden="true">
                      <img src={thumb(l.key)} alt="" width="40" height="40" loading="lazy" decoding="async" />
                    </span>
                    <span className="text-[0.75rem] font-semibold tabular-nums text-bronze-ink">{l.n}</span>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button to={CTA.to} arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'home_wall' })}>
                {CTA.label}
              </Button>
              <TextLink to="/materiaux">Tous les matériaux</TextLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/** Une image du rendu, posée à sa place dans le cadre commun. */
function Layer({ geo, className }) {
  const f = geo.width / 100;
  return (
    <img
      {...imageAttrs(geo.src, `(min-width: 1024px) calc(${STAGE.desktop} * ${f}), calc(${STAGE.mobile} * ${f})`)}
      alt=""
      width={geo.w}
      height={geo.h}
      loading="lazy"
      decoding="async"
      draggable="false"
      className={cn('absolute h-auto max-w-none', className)}
      style={{ left: `${geo.x}%`, top: `${geo.y}%`, width: `${geo.width}%` }}
    />
  );
}
