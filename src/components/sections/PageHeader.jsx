import { Breadcrumbs, Container } from '@/components/ui';
import { cn } from '@/lib/utils';

/**
 * En-tête des pages intérieures : fil d'Ariane, titre, chapeau, actions.
 * Le titre occupe la largeur d'un plan (9 colonnes) ; le chapeau se cale
 * dessous, plus étroit. Un filet ferme l'en-tête. Entrée au chargement en
 * CSS, visible sans JavaScript.
 */
export default function PageHeader({ title, intro, crumbs, actions, aside, className, children }) {
  return (
    <header className={cn('pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5.5rem))]', className)}>
      <Container>
        {crumbs && <Breadcrumbs items={crumbs} className="enter-rise mb-8 sm:mb-10" />}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className={cn(aside ? 'lg:col-span-7' : 'lg:col-span-10')}>
            <h1 className="t-h1 enter-rise max-w-[18ch]" style={{ '--d': '60ms' }}>
              {title}
            </h1>
            {intro && (
              <p className="t-lead enter-rise mt-6 max-w-[56ch] text-ink/75" style={{ '--d': '140ms' }}>
                {intro}
              </p>
            )}
            {actions && (
              <div className="enter-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ '--d': '200ms' }}>
                {actions}
              </div>
            )}
          </div>
          {aside && (
            <div className="enter-rise lg:col-span-4 lg:col-start-9" style={{ '--d': '220ms' }}>
              {aside}
            </div>
          )}
        </div>
        {children}
        <div className="mt-[var(--space-block)] h-px w-full bg-ink/12" />
      </Container>
    </header>
  );
}
