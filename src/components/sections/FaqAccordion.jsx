import { Link } from 'react-router-dom';
import { PlusIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { cn } from '@/lib/utils';
import { Panel } from '@/components/ui';

/**
 * Accordéon de questions.
 *
 * La question dans la voix du site (serif), le texte en grotesque sous elle.
 * Une croix stable invite au geste ; quand la question s'ouvre, un trait
 * laiton entre avec la réponse et signale l'état sans lire le contenu.
 *
 * `icon` : le symbole Chaudrel du métier, posé devant la question quand les
 * questions viennent de métiers différents.
 */
export default function FaqAccordion({ items = [], tone = 'dark', className }) {
  if (!items.length) return null;
  const light = tone === 'light';

  return (
    <Panel className={cn('space-y-2.5', className)}>
      {items.map((f, i) => (
        <Reveal
          as="details"
          key={f.q + String(i)}
          delay={Math.min(i, 6) * 60}
          className={cn(
            'group overflow-hidden rounded-lg border transition-colors duration-300 ease-soft',
            'open:border-gold/60',
            light
              ? 'border-cream/15 bg-cream/[0.04] open:bg-cream/[0.06] hover:border-cream/30'
              : 'border-ink/[0.08] bg-shell open:bg-shell hover:border-ink/15'
          )}
        >
          <summary
            className={cn(
              'flex cursor-pointer list-none items-start justify-between gap-5 px-6 py-5 sm:px-7 sm:py-4',
              light ? 'text-cream' : 'text-ink'
            )}
          >
            {f.icon && (
              <span
                aria-hidden="true"
                className={cn(
                  'mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-full',
                  light ? 'bg-cream/10 text-gold-light' : 'bg-gold/15 text-gold-deep'
                )}
              >
                <f.icon size={20} />
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block font-display text-[1.2rem] leading-snug tracking-[-0.01em] sm:text-[1.3rem]">
                {f.q}
              </span>
            </span>

            {/* La croix tourne sans jamais disparaître : on sait qu'on peut
                rabattre. */}
            <span
              className={cn(
                'mt-0.5 grid h-8 w-8 flex-none place-items-center rounded-full border transition-all duration-300 ease-soft group-open:rotate-45',
                light
                  ? 'border-cream/20 text-cream/70 group-open:border-gold-light group-open:text-gold-light'
                  : 'border-ink/[0.14] text-ink/70 group-open:border-gold group-open:text-gold-deep'
              )}
              aria-hidden="true"
            >
              <PlusIcon size={16} strokeWidth={1.8} />
            </span>
          </summary>

          <div className="px-6 pb-6 sm:px-7 sm:pb-6">
            <span
              aria-hidden="true"
              className={cn('mb-4 block h-px w-9 transition-colors duration-300', light ? 'bg-gold-light/70' : 'bg-gold/70')}
            />
            <p className={cn('faq-a t-body max-w-[62ch]', light ? 'text-cream/70' : 'text-ink/70')}>{f.a}</p>
            {f.link && (
              <Link to={f.link.to} className="link-line t-label mt-4 inline-block pb-1 text-gold-light">
                {f.link.label}
              </Link>
            )}
          </div>
        </Reveal>
      ))}
    </Panel>
  );
}