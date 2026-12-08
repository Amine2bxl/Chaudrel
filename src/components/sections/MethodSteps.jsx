import Reveal from '@/lib/reveal';
import { METHOD } from '@/data/method';
import { cn } from '@/lib/utils';

/**
 * Les quatre étapes, côte à côte sur grand écran : un filet bronze qui se
 * dessine de gauche à droite, un repère par étape, le grand numéro au-dessus.
 * Empilées sur mobile, le filet devient vertical.
 */
export default function MethodSteps({ className }) {
  return (
    <ol className={cn('relative grid gap-10 md:grid-cols-2 md:gap-x-8 lg:grid-cols-4 lg:gap-x-10', className)}>
      <Reveal
        as="span"
        from="line"
        aria-hidden="true"
        className="absolute left-0 right-0 top-[5.5rem] hidden h-px origin-left bg-bronze/70 lg:block"
      />
      {METHOD.map((step) => (
        <li key={step.n} className="relative">
          <span className="block font-display text-[4rem] font-bold leading-none text-paper/15 [font-stretch:125%] lg:text-[4.5rem]">
            {step.n}
          </span>
          <span
            aria-hidden="true"
            className="mt-3 block h-3 w-3 rounded-full bg-bronze ring-4 ring-ink lg:mt-2.5"
          />
          <h3 className="t-h3 mt-6 uppercase">{step.title}</h3>
          <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-paper/70">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
