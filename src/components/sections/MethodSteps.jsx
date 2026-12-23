import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { METHOD } from '@/data/method';

/**
 * Les quatre étapes en cartes photo (D-050), sur l'accueil et sur /methode
 * (D-052 : la page reprise telle quelle sur l'accueil). Une rangée par étape
 * sur téléphone, quatre sur grand écran ; la photo nue, puis dessous le nom
 * et une phrase. `receive` ajoute ce que vous recevez (/methode seulement).
 */
export default function MethodSteps({ headingLevel = 'h3', receive = false, className }) {
  const Heading = headingLevel;
  return (
    <ol className={className ?? 'grid gap-x-4 gap-y-6 sm:gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6'}>
      {METHOD.map((step, i) => (
        <Reveal as="li" key={step.n} delay={i * 40} className="grid grid-cols-[6.5rem_1fr] gap-x-4 sm:flex sm:flex-col">
          <div className="relative isolate overflow-hidden sm:aspect-[4/3] rounded-card bg-linen">
            <img
              {...imageAttrs(step.image, '(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 30vw')}
              alt={step.alt}
              width={step.w}
              height={step.h}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
          </div>
          <div>
            <Heading className="sm:mt-4 flex items-baseline gap-2.5 font-display text-[1.25rem] leading-tight sm:text-[1.5rem]">
              <span aria-hidden="true" className="text-gilt">
                {Number(step.n)}
              </span>
              {step.title}
            </Heading>
            <p className="mt-1.5 text-[0.9375rem] leading-snug text-ink/80 sm:text-[1rem]">{step.text}</p>
            {receive && (
              <p className="mt-2 text-[0.875rem] leading-snug text-bronze-ink sm:mt-3">
                <span className="block font-semibold">Vous recevez</span>
                {step.receive}
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
