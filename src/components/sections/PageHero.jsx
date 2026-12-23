import { CTA } from '@/data/site';
import { Button, Container } from '@/components/ui';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/**
 * En-tête de toutes les pages intérieures (hors fiches) : le titre,
 * une phrase qui explique la page et le devis (D-055, remplace le « titre
 * seul » de D-052). Pas de sur-titre, pas de décor.
 *
 * `cta` : la source du clic ; sans elle, pas de boutons (devis envoyé, pages
 * légales, page introuvable).
 *
 * `children` : ce qui sert à parcourir la page (sommaire, boutons), sous le
 * titre.
 *
 * Le titre s'affiche au premier rendu (pas de fondu) : c'est souvent le plus
 * grand élément de l'écran.
 */
export default function PageHero({ title, lead, cta, children }) {
  return (
    <header className={cn('sec pt-header', cta ? 'pb-12 lg:pb-16' : 'pb-block')}>
      <Container>
        <h1 className="t-h1 max-w-[18ch] text-balance">{title}</h1>
        {lead && <p className="t-lead mt-4 max-w-[54ch] text-ink/85">{lead}</p>}
        {cta && (
          <div className="mt-6">
            <Button to={CTA.to} arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: `${cta}_header` })}>
              {CTA.label}
            </Button>
          </div>
        )}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  );
}
