import { BRAND } from '@/data/site';
import { METHOD } from '@/data/method';
import { Container, Photo, Section, TextLink } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';

/* Les plans sur la table : ce que Matteo fait pour vous (D-036). */
const PLANS = METHOD[1];

/**
 * L'interlocuteur : Matteo, seul nom, seul numéro.
 *
 * Pas de portrait tant qu'on n'a pas sa photo (TODO_VALIDATION) : la table
 * de plans, image d'ambiance, dit son rôle mieux qu'une initiale. `story` :
 * le lien vers Notre entreprise (inutile sur cette page elle-même).
 */
export default function Interlocutor({ source, story = true, className }) {
  const m = BRAND.founders[0];
  return (
    <Section className={className}>
      <Container>
        <Reveal className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <Photo
            src={PLANS.image}
            alt=""
            width={PLANS.w}
            height={PLANS.h}
            ratio="aspect-[16/10]"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <h2 className="t-h2">
              {m.name}, <span className="t-accent">votre interlocuteur.</span>
            </h2>
            <p className="t-lead mt-4 max-w-[44ch] text-muted">
              Il dessine les plans, choisit les matériaux avec vous et suit votre chantier jusqu’à la remise des clés.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={`tel:${m.tel}`}
                aria-label={`Appeler ${m.name} au ${m.number}`}
                onClick={() => track(EVENTS.PHONE_CLICK, { source: `${source}_interlocutor` })}
                className="press inline-flex h-12 items-center gap-3 rounded-btn border border-ink/25 px-6 text-[1rem] font-medium tabular-nums transition-colors duration-hover ease-out hover:border-ink/60"
              >
                <PhoneIcon width={16} height={16} aria-hidden="true" className="text-bronze-ink" />
                {m.number}
              </a>
              {story && <TextLink to="/a-propos">Notre entreprise</TextLink>}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
