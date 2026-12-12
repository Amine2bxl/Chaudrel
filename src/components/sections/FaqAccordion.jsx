import { PlusIcon } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

/**
 * Questions en accordéon, sur `<details>` natif : rien à hydrater, Échap et
 * clavier gérés par le navigateur, le contenu reste dans la page pour les
 * moteurs.
 *
 * Une liste entre filets greige : la question en Prata, un signe + dans son
 * cercle qui tourne d'un quart (180 ms), la réponse qui se dépose (fondu
 * + 12 px, coupé si l'on demande moins de mouvement). Styles dans index.css
 * (`.faq-item`).
 *
 * `icon` (facultatif, par question) : le symbole du métier, quand les
 * questions viennent de métiers différents.
 */
export default function FaqAccordion({ items = [], className }) {
  if (!items.length) return null;

  return (
    <div className={cn('border-b border-greige', className)}>
      {items.map((f, i) => (
        <details key={f.q + String(i)} className="faq-item group border-t border-greige">
          <summary className="flex min-h-[4rem] cursor-pointer items-center gap-5 py-5 text-ink">
            {f.icon && (
              <span aria-hidden="true" className="grid h-10 w-10 flex-none place-items-center rounded-full bg-linen text-bronze-ink">
                <f.icon size={20} />
              </span>
            )}
            <span className="t-h4 min-w-0 flex-1">{f.q}</span>
            <span
              aria-hidden="true"
              className="faq-sign grid h-9 w-9 flex-none place-items-center rounded-full border border-greige text-ink transition-colors duration-hover ease-out group-hover:border-ink/40 group-open:border-ink"
            >
              <PlusIcon size={16} />
            </span>
          </summary>
          <p className={cn('faq-a t-body max-w-[62ch] pb-6 text-muted', f.icon && 'sm:pl-[3.75rem]')}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
