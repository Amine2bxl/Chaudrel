import { BRAND, CTA, MESSAGE } from '@/data/site';
import { Button, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { PhoneIcon } from '@/components/ui/BrandIcons';

/**
 * Appel final, le même en bas de chaque page (D-052) : centré, sous le halo
 * du haut de page repris en lampe, le message du site mot pour mot (D-055),
 * le devis gratuit, l'appel à Matteo et ce qui se passe ensuite. C'est la
 * dernière chose qu'on lit avant le pied de page. `title` : une accroche
 * propre à la page, à la place du message. `to` : la demande pré-remplie
 * (`/devis?metier=…`) quand la page parle d'un métier.
 */
export default function CTASection({ source = 'cta', title, to = CTA.to }) {
  const { openDialog } = useContactDialog();
  const contact = BRAND.founders[0];

  return (
    <section className="sec bg-lamp py-section">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="t-h1 max-w-[22ch] text-balance">
            {title ?? (
              <>
                {MESSAGE.title} <span className="t-accent">{MESSAGE.accent}</span>
              </>
            )}
          </h2>
          <p className="t-lead mt-4 max-w-[44ch] text-balance text-ink/85">
            Décrivez votre projet en quatre étapes. {contact.name} vous répond sous 48 h et vient voir sur place,
            gratuitement.
          </p>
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
          <p className="mt-4 text-[max(12px,0.8125rem)] text-muted">Devis gratuit et sans engagement</p>
        </Reveal>
      </Container>
    </section>
  );
}
