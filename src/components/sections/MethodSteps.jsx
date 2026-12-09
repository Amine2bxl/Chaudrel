import { METHOD } from '@/data/method';
import { cn } from '@/lib/utils';

/**
 * Les quatre étapes en cartes de verre, posées sur une photo (`PhotoSection`) :
 * le numéro en or, le titre, une phrase, alignés d'une carte à l'autre. Quatre colonnes sur grand écran,
 * deux puis une en dessous.
 */
export default function MethodSteps({ className }) {
  return (
    <ol className={cn('grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4', className)}>
      {METHOD.map((step) => (
        <li key={step.n} className="glass-dark flex flex-col rounded-lg p-6 lg:min-h-[18rem] lg:p-7">
          <span className="font-display text-[2.25rem] leading-none text-bronze-light">{step.n}</span>
          <h3 className="t-h3 mt-10 lg:mt-20">{step.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-paper/75">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
