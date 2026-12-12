import { PlusIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { cn } from '@/lib/utils';
import { Panel } from '@/components/ui';

/**
 * Accordéon de questions : des lignes séparées par un filet, dans la carte.
 * Pas de boîte par question - un seul contour, celui de la carte.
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
    <Panel
      pad="px-5 py-1 sm:px-8 sm:py-2"
      className={cn('divide-y', light ? 'divide-cream/[0.12]' : 'divide-ink/[0.09]', className)}
    >
      {items.map((f, i) => (
        <Reveal
          as="details"
          key={f.q + String(i)}
          delay={Math.min(i, 6) * 60}
          className="group"
        >
          <summary
            className={cn(
              'flex cursor-pointer list-none items-start justify-between gap-5 py-5 sm:py-6',
              light ? 'text-cream' : 'text-ink'
            )}
          >
            {f.icon && (
              <span
                aria-hidden="true"
                className={cn(
                  'mt-0.5 grid h-10 w-10 flex-none place-items-center rounded',
                  light ? 'bg-cream/10 text-gold-light' : 'bg-gold/15 text-gold-deep'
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
                'mt-0.5 grid h-8 w-8 flex-none place-items-center rounded border transition-[transform,border-color,color] duration-300 ease-soft group-open:rotate-45',
                light
                  ? 'border-cream/20 text-cream/70 group-hover:border-cream/40 group-open:border-gold-light group-open:text-gold-light'
                  : 'border-ink/[0.14] text-ink/70 group-hover:border-ink/30 group-open:border-gold group-open:text-gold-deep'
              )}
              aria-hidden="true"
            >
              <PlusIcon size={16} strokeWidth={1.8} />
            </span>
          </summary>

          <div className="pb-6 sm:pb-7">
            <span
              aria-hidden="true"
              className={cn('mb-4 block h-px w-9 transition-colors duration-300', light ? 'bg-gold-light/70' : 'bg-gold/70')}
            />
            <p className={cn('faq-a t-body max-w-[62ch]', light ? 'text-cream/70' : 'text-ink/70')}>{f.a}</p>
          </div>
        </Reveal>
      ))}
    </Panel>
  );
}