import { BRAND, CTA } from '@/data/site';
import { Button, Container } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const m = BRAND.founders[0];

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
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button to={CTA.to} arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: `${cta}_header` })}>
              <span className="sm:hidden">{CTA.short}</span>
              <span className="hidden sm:inline">{CTA.label}</span>
            </Button>
            <Button
              href={`tel:${m.tel}`}
              variant="outline"
              icon={<PhoneIcon width={16} height={16} aria-hidden="true" />}
              aria-label={`Appeler ${m.name} au ${m.number}`}
              onClick={() => track(EVENTS.PHONE_CLICK, { source: `${cta}_header` })}
            >
              Appeler
            </Button>
          </div>
        )}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  );
}
