import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { PlusIcon } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

/**
 * Accordéon de questions (Material UI `Accordion`, habillé par le thème) :
 * une liste à filets, sans boîte. La question en Prata, la réponse en
 * Albert Sans ; la croix tourne à l'ouverture. Les réponses restent dans le
 * HTML pré-rendu, fermées.
 */
export default function FaqAccordion({ items = [], className }) {
  if (!items.length) return null;

  return (
    <div className={cn('border-t border-ink/15', className)}>
      {items.map((f, i) => (
        <Accordion key={f.q + String(i)}>
          <AccordionSummary
            expandIcon={
              <span className="grid h-9 w-9 place-items-center rounded-md border border-ink/15 text-ink/70">
                <PlusIcon size={16} strokeWidth={1.8} />
              </span>
            }
          >
            <span className="font-display text-[1.125rem] leading-snug sm:text-[1.25rem]">{f.q}</span>
          </AccordionSummary>
          <AccordionDetails>
            <p className="t-body max-w-[62ch] text-ink/75">{f.a}</p>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
