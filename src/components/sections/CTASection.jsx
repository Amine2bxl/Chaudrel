import { BRAND, CTA } from '@/data/site';
import { Button, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { PhoneIcon } from '@/components/ui/BrandIcons';

/**
 * Appel final, le même en bas de chaque page (D-052) : centré, sous le halo
 * du haut de page repris en lampe, un titre, le devis gratuit et l'appel à
 * Matteo, une ligne de rappel. Rien d'autre : c'est la dernière chose qu'on
 * lit avant le pied de page. `to` : la demande pré-remplie
 * (`/devis?metier=…`) quand la page parle d'un métier.
 */
export default function CTASection({ source = 'cta', title = 'Parlons de votre projet.', to = CTA.to }) {
  const { openDialog } = useContactDialog();
  const contact = BRAND.founders[0];

  return (
    <section className="sec bg-lamp py-section">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="t-h2 max-w-[18ch] text-balance">{title}</h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Button to={to} size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source })}>
              {CTA.label}
            </Button>
            <button
              type="button"
              onClick={() => openDialog(source)}
              className="press group inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium"
            >
              <PhoneIcon width={16} height={16} aria-hidden="true" className="text-gilt" />
              <span className="link-line pb-0.5">Appeler {contact.name}</span>
            </button>
          </div>
          <p className="mt-4 text-[max(12px,0.8125rem)] text-muted">{CTA.note}</p>
        </Reveal>
      </Container>
    </section>
  );
}
