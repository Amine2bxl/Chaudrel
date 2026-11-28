import { Breadcrumbs, Container } from '@/components/ui';
import { cn } from '@/lib/utils';

/**
 * En-tête de page intérieure, dans le dessin de la PR #7 (PageHero) : un
 * champ profond, un halo bronze, la porte du logo entrouverte à droite, le
 * titre en Prata. La refonte y ajoute le fil d'Ariane, un chapeau et des
 * actions quand la page en a besoin. Entrée en CSS (transform / opacity).
 */
export default function PageHeader({ title, intro, crumbs, actions, aside, className, children }) {
  return (
    <header className={cn('on-dark relative isolate overflow-hidden bg-bark text-cream', className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(900px_600px_at_75%_30%,rgb(var(--c-gold-rgb)/0.1),transparent_70%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 67 165"
        className="door-open-in absolute bottom-0 right-[7%] -z-10 hidden h-[78%] w-auto md:block"
      >
        <defs>
          <linearGradient id="page-door" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9C7946" stopOpacity="0.5" />
            <stop offset="0.55" stopColor="#B8945F" stopOpacity="0.28" />
            <stop offset="1" stopColor="#A27F4C" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path d="M0 38 L67 0 L67 165 L0 142 Z" fill="url(#page-door)" />
      </svg>

      <Container className="pb-9 pt-28 lg:pb-14 lg:pt-36">
        {crumbs && <Breadcrumbs items={crumbs} className="rise-in mb-5" />}
        <div className={cn('grid gap-8', aside && 'lg:grid-cols-12 lg:items-end')}>
          <div className={cn(aside && 'lg:col-span-7')}>
            <h1 className="rise-in t-h2 max-w-[22ch] text-balance text-cream">{title}</h1>
            {intro && (
              <p className="rise-in t-lead mt-5 max-w-[58ch] text-cream/80" style={{ animationDelay: '120ms' }}>
                {intro}
              </p>
            )}
            {actions && (
              <div className="rise-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ animationDelay: '200ms' }}>
                {actions}
              </div>
            )}
          </div>
          {aside && (
            <div className="rise-in lg:col-span-4 lg:col-start-9" style={{ animationDelay: '220ms' }}>
              {aside}
            </div>
          )}
        </div>
        {children}
      </Container>
    </header>
  );
}
