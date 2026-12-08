import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getProject } from '@/data/projects';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { ArrowIcon } from '@/components/ui';

/**
 * Une vidéo ne joue que lorsqu'elle est à moitié visible, muette, en boucle,
 * et jamais si le visiteur a demandé moins de mouvement.
 */
function useAutoplay(ref) {
  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.5 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [ref]);
}

const CARD_SIZES = '(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 72vw';

function ReelCard({ reel, className }) {
  const videoRef = useRef(null);
  useAutoplay(videoRef);
  const project = getProject(reel.slug);
  const alt = project?.cover.alt ?? reel.label;

  return (
    <Link
      to={`/realisations/${reel.slug}`}
      className={cn(
        'on-dark group relative block aspect-[9/16] overflow-hidden rounded-lg bg-ink/40 ring-1 ring-paper/10',
        'transition-transform duration-300 ease-soft hover:-translate-y-0.5',
        className
      )}
    >
      {reel.video ? (
        <video
          ref={videoRef}
          src={reel.video}
          poster={reel.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: reel.position }}
        />
      ) : (
        <img
          {...imageAttrs(reel.poster, CARD_SIZES)}
          alt={alt}
          width="720"
          height="1280"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          style={{ objectPosition: reel.position }}
        />
      )}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/80 to-transparent" />
      <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 text-paper">
        <span className="glass-dark rounded-sm px-2.5 py-1.5 text-[13px] font-semibold">{reel.label}</span>
        <span className="glass-dark grid h-9 w-9 flex-none place-items-center rounded-sm transition-transform duration-300 ease-soft group-hover:translate-x-0.5">
          <ArrowIcon size={13} />
        </span>
      </span>
    </Link>
  );
}

/**
 * Le mur de reels : 4 colonnes décalées sur grand écran (une sur deux plus
 * bas, comme une grille Instagram posée de travers), un rail à faire défiler
 * au doigt sur mobile.
 */
export default function Reels({ reels, className }) {
  return (
    <ul
      className={cn(
        'rail -mx-5 flex gap-3 scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8',
        'lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-10',
        className
      )}
    >
      {reels.map((reel, i) => (
        <li key={reel.slug} className={cn('w-[68vw] max-w-[300px] flex-none snap-start lg:w-auto lg:max-w-none', i % 2 === 1 && 'lg:translate-y-10')}>
          <ReelCard reel={reel} />
        </li>
      ))}
    </ul>
  );
}
