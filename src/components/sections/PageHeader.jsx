import { Breadcrumbs, Container } from '@/components/ui';
import { cn } from '@/lib/utils';

/**
 * En-tête de page intérieure, compact (LOT 2) : le visiteur doit voir le
 * contenu utile dès le premier écran. Fil d'Ariane et titre à gauche, chapeau
 * court à droite sur grand écran (dessous sur mobile), une ligne d'arête en
 * bas. La porte du logo reste, plus discrète. Champ d'ardoise, une seule
 * lumière douce en haut à gauche. Entrée en CSS (transform / opacity).
 * Cible : contenu visible sous 240 px sur ordinateur, 280 px sur téléphone.
 */
export default function PageHeader({ title, intro, crumbs, actions, aside, className, children }) {
  const side = aside ?? (intro && <p className="t-body max-w-[46ch] text-stone lg:text-right">{intro}</p>);
  return (
    <header
      className={cn(
        'on-dark relative isolate overflow-hidden border-b border-white/[0.06] bg-bark text-cream',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(760px_380px_at_12%_0%,rgb(255_255_255/0.06),transparent_70%),radial-gradient(520px_300px_at_88%_100%,rgb(var(--c-gold-rgb)/0.07),transparent_70%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 67 165"
        className="door-open-in absolute bottom-0 right-[3%] -z-10 hidden h-[62%] w-auto opacity-70 lg:block"
      >
        <defs>
          <linearGradient id="page-door" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9C7946" stopOpacity="0.38" />
            <stop offset="0.55" stopColor="#B8945F" stopOpacity="0.18" />
            <stop offset="1" stopColor="#A27F4C" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <path d="M0 38 L67 0 L67 165 L0 142 Z" fill="url(#page-door)" />
      </svg>

      <Container className="pb-6 pt-[5.75rem] lg:pb-8 lg:pt-[6.5rem]">
        <div className="grid gap-x-10 gap-y-3 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            {crumbs && <Breadcrumbs items={crumbs} className="rise-in mb-3" />}
            <h1 className="rise-in max-w-[24ch] text-balance font-display text-[clamp(1.75rem,2.7vw,2.6rem)] leading-[1.08] tracking-[-0.018em] text-cream">
              {title}
            </h1>
          </div>
          {side && (
            <div
              className="rise-in t-small lg:col-span-5 lg:flex lg:justify-end lg:pb-1.5 [&_.t-body]:text-[0.9375rem] lg:[&_.t-body]:text-[1rem]"
              style={{ animationDelay: '120ms' }}
            >
              {side}
            </div>
          )}
        </div>
        {aside && intro && (
          <p className="rise-in t-body mt-3 max-w-[58ch] text-stone" style={{ animationDelay: '160ms' }}>
            {intro}
          </p>
        )}
        {actions && (
          <div className="rise-in mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ animationDelay: '200ms' }}>
            {actions}
          </div>
        )}
        {children}
      </Container>
    </header>
  );
}
