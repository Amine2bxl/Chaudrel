import { BRAND, CTA } from '@/data/site';
import { Button, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { PhoneIcon } from '@/components/ui/BrandIcons';

/**
 * Appel final, le même en bas de chaque page : la tombée de la nuit et une
 * lueur bronze, un titre, le devis gratuit et l'appel à Matteo. Rien
 * d'autre : c'est la dernière chose qu'on lit avant le pied de page.
 * `to` : la demande pré-remplie (`/devis?metier=…`) quand la page parle d'un
 * métier.
 */
export default function CTASection({ source = 'cta', title = 'Parlons de votre projet.', to = CTA.to }) {
  const { openDialog } = useContactDialog();
  const contact = BRAND.founders[0];

  return (
    <section className="sec relative isolate overflow-hidden bg-dusk py-section">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_32rem_at_85%_110%,rgb(var(--c-bronze-rgb)/0.22),transparent_70%)]"
      />
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 max-w-[16ch] text-balance lg:col-span-7">{title}</h2>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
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
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
