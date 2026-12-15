import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { METHOD } from '@/data/method';

/**
 * Les quatre étapes en cartes photo (D-050), sur l'accueil et sur /methode
 * (D-052 : la page reprise telle quelle sur l'accueil). Deux par rangée sur
 * téléphone, quatre sur grand écran ; le nom dans sa bulle, peu de mots
 * dessous, ce que vous recevez en bas.
 */
export default function MethodSteps({ headingLevel = 'h3', className }) {
  const Heading = headingLevel;
  return (
    <ol className={className ?? 'grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5'}>
      {METHOD.map((step, i) => (
        <Reveal as="li" key={step.n} delay={i * 40} className="flex flex-col">
          <div className="relative isolate aspect-[4/5] overflow-hidden rounded-card bg-linen">
            <img
              {...imageAttrs(step.image, '(min-width: 1024px) 24vw, 50vw')}
              alt={step.alt}
              width={step.w}
              height={step.h}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-charcoal/60 font-display text-[1rem] text-gilt backdrop-blur-sm sm:left-4 sm:top-4"
            >
              {Number(step.n)}
            </span>
            <div className="absolute bottom-0 left-0 max-w-full p-2.5 sm:p-4">
              <Heading className="card-label card-label-sm">{step.title}</Heading>
            </div>
          </div>
          <p className="mt-3 text-[0.875rem] leading-snug text-muted sm:text-[0.9375rem]">{step.text}</p>
          <p className="mt-2 text-[0.8125rem] text-bronze-ink">
            <span className="sr-only">Vous recevez : </span>
            {step.receive}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}
