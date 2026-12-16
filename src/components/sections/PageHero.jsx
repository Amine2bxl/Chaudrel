import { Container } from '@/components/ui';

/**
 * En-tête de toutes les pages intérieures (hors fiches) : le titre seul,
 * puis le contenu. Pas de sur-titre, pas de décor : la page commence au
 * premier écran.
 *
 * `children` : ce qui sert à parcourir la page (sommaire, boutons), sous le
 * titre.
 *
 * Le titre s'affiche au premier rendu (pas de fondu) : c'est souvent le plus
 * grand élément de l'écran.
 */
export default function PageHero({ title, lead, children }) {
  return (
    <header className="sec pb-block pt-header">
      <Container>
        <h1 className="t-h1 max-w-[18ch] text-balance">{title}</h1>
        {lead && <p className="t-lead mt-4 max-w-[46ch] text-muted">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  );
}
