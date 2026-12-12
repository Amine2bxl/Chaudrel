import { CTA } from '@/data/site';
import { Button, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { PhoneIcon } from '@/components/ui/BrandIcons';

/**
 * Appel final, le même en bas de chaque page : un titre, le bouton
 * principal et sa promesse, et la feuille Contact pour qui préfère appeler.
 * Sur lin, pour que le pied de page charbon reste le seul moment sombre
 * qui le suit. `to` : la demande pré-remplie (`/devis?metier=…`) quand la
 * page parle d'un métier.
 */
export default function CTASection({ source = 'cta', title = 'Parlons de votre projet.', to = CTA.to }) {
  const { openDialog } = useContactDialog();

  return (
    <section className="bg-linen py-section">
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h1 max-w-[12ch] lg:col-span-7">{title}</h2>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button to={to} size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source })}>
                {CTA.label}
              </Button>
              <button
                type="button"
                onClick={() => openDialog(source)}
                className="press tap group inline-flex items-center gap-2 text-[15px] font-medium"
              >
                <PhoneIcon width={16} height={16} aria-hidden="true" className="text-bronze-ink" />
                <span className="link-line pb-0.5">Appeler Alberto ou Matteo</span>
              </button>
            </div>
            <p className="mt-3 text-[13px] text-muted">{CTA.note}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
