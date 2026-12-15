import { PlusIcon } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

/**
 * Questions en accordéon, sur `<details>` natif : rien à hydrater, Échap et
 * clavier gérés par le navigateur, le contenu reste dans la page pour les
 * moteurs.
 *
 * Des cartes posées les unes sous les autres (D-050, plus de filets) : la
 * question, un signe + qui tourne d'un quart (180 ms), la réponse qui se
 * dépose (fondu + 12 px, coupé si l'on demande moins de mouvement). La carte
 * ouverte s'éclaire d'un cran. Styles dans index.css (`.faq-item`).
 *
 * `icon` (facultatif, par question) : le symbole du métier, quand les
 * questions viennent de métiers différents.
 */
export default function FaqAccordion({ items = [], className }) {
  if (!items.length) return null;

  return (
    <div className={cn('grid gap-2', className)}>
      {items.map((f, i) => (
        <details
          key={f.q + String(i)}
          className="faq-item group rounded-card bg-card/50 px-4 ring-1 ring-inset ring-ink/[0.06] transition-colors duration-hover ease-out open:bg-card sm:px-5"
        >
          <summary className="flex min-h-[3.5rem] cursor-pointer items-center gap-4 py-3.5 text-ink">
            {f.icon && (
              <span aria-hidden="true" className="grid h-10 w-10 flex-none place-items-center rounded-full bg-linen text-bronze-ink">
                <f.icon size={20} />
              </span>
            )}
            <span className="min-w-0 flex-1 text-[1rem] font-medium leading-snug">{f.q}</span>
            <span aria-hidden="true" className="faq-sign grid h-8 w-8 flex-none place-items-center rounded-full text-gilt">
              <PlusIcon size={16} />
            </span>
          </summary>
          <p className={cn('faq-a max-w-[62ch] pb-5 text-[0.9375rem] leading-relaxed text-muted', f.icon && 'sm:pl-14')}>
            {f.a}
          </p>
        </details>
      ))}
    </div>
  );
}
