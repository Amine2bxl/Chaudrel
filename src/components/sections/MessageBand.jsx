import { BRAND, CTA, MESSAGE } from '@/data/site';
import { Button, Container } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';

/**
 * Le message en très grand sur une bande de bronze (D-055) : le seul aplat
 * clair de la page, celui qu'on retient en défilant vite. Mêmes mots que le
 * hero et l'appel final (site.js, MESSAGE).
 */
export default function MessageBand({ source }) {
  const m = BRAND.founders[0];
  return (
    <section aria-label={`${MESSAGE.title} ${MESSAGE.accent}`} className="msg-band">
      <Container>
        <Reveal className="flex flex-col gap-7 py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-16">
          <p className="msg-text">
            {MESSAGE.title}
            <br />
            {MESSAGE.accent}
          </p>
          <div className="flex flex-none flex-col gap-3 sm:flex-row lg:flex-col">
            <Button to={CTA.to} size="lg" variant="cream" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source })}>
              {CTA.label}
            </Button>
            <Button
              href={`tel:${m.tel}`}
              size="lg"
              variant="creamOutline"
              icon={<PhoneIcon width={16} height={16} aria-hidden="true" />}
              aria-label={`Appeler ${m.name} au ${m.number}`}
              onClick={() => track(EVENTS.PHONE_CLICK, { source })}
            >
              Appeler {m.name}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
