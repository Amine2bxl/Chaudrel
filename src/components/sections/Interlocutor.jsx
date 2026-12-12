import { BRAND } from '@/data/site';
import { Container, Section, TextLink } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';

/**
 * L'interlocuteur : Matteo, seul nom, seul numéro.
 *
 * Pas de portrait tant qu'on n'a pas sa photo (TODO_VALIDATION) : son
 * initiale, en très grand, dans le bronze. `story` : le lien vers Notre
 * histoire (inutile sur Notre histoire elle-même).
 */
export default function Interlocutor({ source, story = true, className }) {
  const m = BRAND.founders[0];
  return (
    <Section className={className ?? 'pt-0'}>
      <Container>
        <Reveal className="grid items-center gap-8 border-t border-ink/10 pt-section lg:grid-cols-12 lg:gap-12">
          <span
            aria-hidden="true"
            className="t-accent font-display text-[clamp(8rem,5rem+14vw,19rem)] leading-[0.8] tracking-[-0.04em] lg:col-span-4"
          >
            {m.name[0]}
          </span>
          <div className="lg:col-span-8">
            <p className="t-caps text-bronze-ink">Votre interlocuteur</p>
            <h2 className="t-h1 mt-4">{m.name}</h2>
            <p className="t-lead mt-4 max-w-[44ch] text-mist">
              Il dessine les plans, choisit les matériaux avec vous et suit votre chantier jusqu’à la remise des clés.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={`tel:${m.tel}`}
                aria-label={`Appeler ${m.name} au ${m.number}`}
                onClick={() => track(EVENTS.PHONE_CLICK, { source: `${source}_interlocutor` })}
                className="press inline-flex h-14 items-center gap-3 rounded-full border border-ink/20 px-6 text-[1rem] font-medium tabular-nums transition-colors duration-hover ease-out hover:border-gilt/60"
              >
                <PhoneIcon width={16} height={16} aria-hidden="true" className="text-gilt" />
                {m.number}
              </a>
              {story && <TextLink to="/a-propos">Notre histoire</TextLink>}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
