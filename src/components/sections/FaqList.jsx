import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

/**
 * Questions-réponses en `details` natif : clavier, lecteurs d'écran et
 * recherche dans la page fonctionnent sans code. Filets entre les questions.
 */
export default function FaqList({ items, className }) {
  return (
    <div className={cn('divide-y divide-ink/12 border-y border-ink/12', className)}>
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left">
            <span className="t-h4 text-ink">{f.q}</span>
            <span
              aria-hidden="true"
              className="relative mt-1 h-4 w-4 flex-none text-gold-light before:absolute before:left-0 before:top-1/2 before:h-px before:w-4 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-4 after:w-px after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0"
            />
          </summary>
          <div className="faq-a pb-6 pr-10">
            <p className="t-body max-w-[64ch] text-ink/75">{f.a}</p>
            {f.link && (
              <Link to={f.link.to} className="t-small link-under mt-3 inline-block text-ink">
                {f.link.label}
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
