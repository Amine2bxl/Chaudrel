import { useEffect, useRef, useState } from 'react';
import { imageAttrs } from '@/lib/image';
import { Figure } from '@/components/ui';
import { cn } from '@/lib/utils';

/**
 * Galerie d'un chantier : vignettes en cases égales, agrandissement dans un
 * `<dialog>` natif (focus enfermé, Échap). Flèches du clavier et boutons pour
 * passer d'une photo à l'autre.
 */
export default function Gallery({ images, className }) {
  const [i, setI] = useState(null);

  return (
    <>
      <ul
        className={cn(
          'grid gap-4 sm:grid-cols-2',
          images.length % 2 && images.length > 1 ? 'lg:grid-cols-3' : '',
          className
        )}
      >
        {images.map((im, n) => (
          <li key={im.src}>
            <button
              type="button"
              onClick={() => setI(n)}
              aria-label={`Agrandir la photo : ${im.alt}`}
              className="group block w-full text-left"
            >
              <Figure
                src={im.src}
                alt={im.alt}
                w={im.w}
                h={im.h}
                position={im.position}
                ratio="aspect-[4/3]"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                frameClassName="[&>img]:transition-transform [&>img]:duration-700 [&>img]:ease-soft group-hover:[&>img]:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox images={images} index={i} onChange={setI} />
    </>
  );
}

/** L'agrandissement seul : `index` nul = fermé. Partagé par la galerie et la fiche chantier. */
export function Lightbox({ images, index, onChange }) {
  const ref = useRef(null);
  const i = index;
  const setI = onChange;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (i !== null && !d.open) d.showModal();
    if (i === null && d.open) d.close();
  }, [i]);

  const go = (step) => setI((v) => (v + step + images.length) % images.length);
  const cur = i !== null ? images[i] : null;

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo agrandie"
      onClose={() => setI(null)}
      onClick={(e) => e.target === e.currentTarget && setI(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
    >
      {cur && (
        <figure className="flex flex-col items-center">
          <img
            {...imageAttrs(cur.src, '90vw')}
            alt={cur.alt}
            width={cur.w}
            height={cur.h}
            className="max-h-[78dvh] w-auto rounded-[var(--r-photo)] object-contain"
          />
          <figcaption className="mt-4 flex w-full max-w-[60rem] flex-wrap items-center justify-between gap-4 px-1">
            <span className="t-small text-[#eae0d3]/80">
              {cur.alt}{' '}
              <span className="t-num text-[#eae0d3]/50">
                · {i + 1} / {images.length}
              </span>
            </span>
            <span className="flex gap-2">
              {images.length > 1 && (
                <>
                  <LbButton label="Photo précédente" onClick={() => go(-1)} d="M9 2 4 7l5 5" />
                  <LbButton label="Photo suivante" onClick={() => go(1)} d="m5 2 5 5-5 5" />
                </>
              )}
              <LbButton label="Fermer" onClick={() => setI(null)} d="M2 2l10 10M12 2 2 12" />
            </span>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}

function LbButton({ label, onClick, d }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d={d} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
