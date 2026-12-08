import { PlusIcon } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

/**
 * Accordéon de questions : une liste à filets, sans boîte. La question en
 * Hubot, la réponse en Mona ; la croix tourne à l'ouverture.
 */
export default function FaqAccordion({ items = [], className }) {
  if (!items.length) return null;

  return (
    <div className={cn('border-t border-ink/15', className)}>
      {items.map((f, i) => (
        <details key={f.q + String(i)} className="group border-b border-ink/15">
          <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 sm:py-6 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[1.125rem] font-semibold leading-snug [font-stretch:108%] sm:text-[1.25rem]">
              {f.q}
            </span>
            <span
              aria-hidden="true"
              className="grid h-9 w-9 flex-none place-items-center rounded-md border border-ink/15 text-ink/70 transition-[transform,background-color,border-color,color] duration-300 ease-soft group-hover:border-ink/40 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-paper"
            >
              <PlusIcon size={16} strokeWidth={1.8} />
            </span>
          </summary>
          <p className="faq-a t-body max-w-[62ch] pb-7 pr-14 text-ink/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
