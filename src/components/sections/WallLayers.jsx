import { useState } from 'react';
import { Link } from 'react-router-dom';
import MaterialSwatch from '@/components/ui/MaterialSwatch';
import { Arrow, Container, Section, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { BOARD, WALL } from '@/data/materials';

/**
 * Matériaux de l'accueil : le mur éclaté comme une planche technique. Les
 * repères numérotés de l'image répondent à la légende ; survoler ou parcourir
 * au clavier une couche allume son repère. Dessous, le reste de la maison.
 */
export default function WallLayers() {
  const [active, setActive] = useState(null);
  const { image, layers } = WALL;

  return (
    <Section className="isolate" aria-labelledby="wall-title">
      <Container>
        <div className="grid gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <Reveal className="lg:col-span-5">
            <h2 id="wall-title" className="t-h2 max-w-[13ch] text-balance">
              Un mur, <span className="t-accent">couche par couche.</span>
            </h2>
            <p className="t-lead mt-4 max-w-[34ch] text-muted">
              Du plafonnage au châssis, chaque couche a sa ligne dans le devis.
            </p>
          </Reveal>

          <Reveal
            delay={40}
            className="relative lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6%] -z-10 bg-[radial-gradient(closest-side,rgb(var(--c-bronze-rgb)/0.22),transparent)]"
            />
            <div className="relative mx-auto w-full max-w-[36rem]">
              <img
                {...imageAttrs(image.src, '(min-width: 1024px) 36rem, 90vw')}
                alt={image.alt}
                width={image.w}
                height={image.h}
                loading="lazy"
                decoding="async"
                className="h-auto w-full [filter:drop-shadow(0_2rem_2.5rem_rgb(0_0_0/0.5))]"
              />
              {layers.map((l) => (
                <span
                  key={l.n}
                  aria-hidden="true"
                  style={{ left: `${l.pin[0]}%`, top: `${l.pin[1]}%` }}
                  className={cn(
                    'absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[0.75rem] font-semibold tabular-nums ring-1 transition-[background-color,color,transform] duration-150 ease-out',
                    active === l.n
                      ? 'scale-110 bg-gilt text-charcoal ring-gilt'
                      : 'bg-charcoal/75 text-gilt ring-gilt/60 backdrop-blur-sm'
                  )}
                >
                  {Number(l.n)}
                </span>
              ))}
            </div>
          </Reveal>

          <ol className="lg:col-span-5 lg:row-start-2">
            {layers.map((l, i) => (
              <Reveal as="li" key={l.n} delay={i * 40}>
                <Link
                  to={l.to}
                  onPointerEnter={() => setActive(l.n)}
                  onPointerLeave={() => setActive(null)}
                  onFocus={() => setActive(l.n)}
                  onBlur={() => setActive(null)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 border-t border-ink/10 py-4 transition-colors duration-150 hover:border-gilt/40"
                >
                  <span className="t-caps tabular-nums text-bronze-deep">{l.n}</span>
                  <span>
                    <span className="block text-[1.0625rem] font-medium leading-snug text-ink">{l.name}</span>
                    <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">{l.line}</span>
                  </span>
                  <Arrow
                    size={13}
                    className="text-muted transition-[color,transform] duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-gilt"
                  />
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-block">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h3 className="t-h3">Et dans le reste de la maison</h3>
            <TextLink to="/materiaux">Tous les matériaux</TextLink>
          </Reveal>
          <Reveal
            as="ul"
            delay={40}
            className="-mx-gutter mt-6 flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
          >
            {BOARD.map((m) => (
              <MaterialSwatch
                key={m.id}
                material={m}
                ratio="aspect-[4/3]"
                sizes="(min-width: 768px) 30vw, 68vw"
                className="w-[68%] flex-none snap-start md:w-auto"
              />
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
