import { Fragment } from 'react';
import { Container } from '@/components/ui';
import { MATERIALS } from '@/data/visuals';
import Reveal from '@/lib/reveal';
import { cn } from '@/lib/utils';

/*
 * Position de chaque échantillon dans la planche (3 × 2) et côté de son
 * annotation : les colonnes extérieures s'annotent sur les côtés, la colonne
 * du milieu au-dessus et en dessous. La planche est symétrique sur ses deux
 * axes.
 */
const SIDES = ['left', 'top', 'right', 'left', 'bottom', 'right'];
const CELL = {
  left: 'lg:col-start-1',
  right: 'lg:col-start-5',
};

/**
 * Planche de matières - comme une planche d'architecte d'intérieur : six
 * échantillons en grille, chacun relié à son nom par un filet doré terminé
 * d'un point. Au premier passage, les filets partent du point et rejoignent
 * le texte, matière après matière (le moment de la page, en CSS, une fois).
 *
 * Les six matières viennent des métiers de data/services.js. Les images sont
 * des ambiances (textures CC0 en attendant les visuels IA) : elles montrent
 * une matière, jamais un chantier.
 *
 * Téléphone : deux colonnes, le nom sous chaque échantillon, sans filets.
 */
export default function MaterialsPlate({ title = 'Les matières de nos métiers.', className }) {
  return (
    <section aria-label="Planche de matières" className={cn('py-section', className)}>
      <Container>
        <Reveal>
          <h2 className="t-h2 mx-auto max-w-[18ch] text-balance text-center">{title}</h2>
        </Reveal>

        {/* Téléphone et tablette. */}
        <ul className="mt-block grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:hidden">
          {MATERIALS.map((m) => (
            <li key={m.id}>
              <Swatch m={m} />
              <Note m={m} className="mt-3" />
            </li>
          ))}
        </ul>

        {/* Bureau : la planche annotée. */}
        <Reveal
          from="fade"
          className="mx-auto mt-block hidden max-w-[1120px] grid-cols-[minmax(0,1fr)_repeat(3,clamp(150px,14vw,210px))_minmax(0,1fr)] gap-x-3 gap-y-3 lg:grid"
        >
          {MATERIALS.map((m, i) => {
            const side = SIDES[i];
            const d = i * 140;
            const row = i < 3 ? 2 : 3;
            const col = (i % 3) + 2;
            return (
              <Fragment key={m.id}>
                <div className="relative aspect-square" style={{ gridRow: row, gridColumn: col }}>
                  <Swatch m={m} />
                  <Marker side={side} d={d} />
                </div>
                <Callout m={m} side={side} d={d} row={side === 'top' ? 1 : side === 'bottom' ? 4 : row} col={col} />
              </Fragment>
            );
          })}
        </Reveal>

        <Reveal from="fade" delay={200} className="mx-auto mt-block flex max-w-[1120px] items-center justify-center gap-6 text-ink/70">
          <p className="t-plate text-center sm:whitespace-nowrap">De la façade au parquet</p>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/15 sm:block" />
          <p className="t-plate hidden sm:block">Chaudrel</p>
        </Reveal>
      </Container>
    </section>
  );
}

function Swatch({ m }) {
  return (
    <div className="aspect-square overflow-hidden rounded-lg bg-sand">
      {/* Le nom est écrit à côté : l'image est décorative. */}
      <img
        src={m.src}
        alt=""
        width="480"
        height="480"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function Note({ m, className, align = 'left' }) {
  return (
    <div className={cn(align === 'right' && 'text-right', align === 'center' && 'text-center', className)}>
      <p className="t-note text-ink">{m.name}</p>
      <p className="t-small mt-1 text-ink/70">{m.note}</p>
    </div>
  );
}

/* Le point sur l'échantillon et le filet qui le relie au bord. */
function Marker({ side, d }) {
  const horizontal = side === 'left' || side === 'right';
  const line = horizontal
    ? cn('plate-line absolute top-1/2 h-px w-[32%] bg-gold-light', side === 'left' ? 'left-0' : 'right-0')
    : cn('plate-line-y absolute left-1/2 w-px h-[32%] bg-gold-light', side === 'top' ? 'top-0' : 'bottom-0');
  const origin = { left: 'right center', right: 'left center', top: 'center bottom', bottom: 'center top' }[side];
  const dot = {
    left: 'left-[32%] top-1/2',
    right: 'left-[68%] top-1/2',
    top: 'left-1/2 top-[32%]',
    bottom: 'left-1/2 top-[68%]',
  }[side];
  return (
    <span aria-hidden="true">
      <span className={line} style={{ '--o': origin, '--d': `${d + 200}ms` }} />
      <span
        className={cn(
          'plate-dot absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light ring-[3px] ring-white/35',
          dot
        )}
        style={{ '--d': `${d}ms` }}
      />
    </span>
  );
}

/* Le nom de la matière, et le filet qui va du bord de l'échantillon au texte. */
function Callout({ m, side, d, row, col }) {
  const horizontal = side === 'left' || side === 'right';
  if (horizontal) {
    return (
      <div
        className={cn('flex items-center', side === 'left' ? 'flex-row justify-end' : 'flex-row-reverse justify-end', CELL[side])}
        style={{ gridRow: row }}
      >
        <Note m={m} align={side === 'left' ? 'right' : 'left'} className="max-w-[24ch]" />
        <span
          aria-hidden="true"
          className={cn('plate-line h-px w-14 flex-none bg-gold xl:w-20', side === 'left' ? 'ml-5 -mr-3' : 'mr-5 -ml-3')}
          style={{ '--o': side === 'left' ? 'right center' : 'left center', '--d': `${d + 500}ms` }}
        />
      </div>
    );
  }
  return (
    <div
      className={cn('flex flex-col items-center', side === 'top' ? 'flex-col' : 'flex-col-reverse')}
      style={{ gridRow: row, gridColumn: col }}
    >
      <Note m={m} align="center" className={cn('max-w-[26ch]', side === 'top' ? 'mb-4' : 'mt-4')} />
      <span
        aria-hidden="true"
        className={cn('plate-line-y h-10 w-px bg-gold', side === 'top' ? '-mb-3' : '-mt-3')}
        style={{ '--o': side === 'top' ? 'center bottom' : 'center top', '--d': `${d + 500}ms` }}
      />
    </div>
  );
}
