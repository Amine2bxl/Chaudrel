import HomeHero from '@/components/sections/HomeHero';
import Reels from '@/components/sections/Reels';
import TradesIndex from '@/components/sections/TradesIndex';
import MethodSteps from '@/components/sections/MethodSteps';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import ProjectStart from '@/components/sections/ProjectStart';
import { Button, Container, Photo, Section, SectionHead, TextLink } from '@/components/ui';
import { InstagramIcon, PhoneIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { HOME_REELS } from '@/data/reels';
import { STORY, VISION } from '@/data/home';

/**
 * L'accueil, en chapitres : la promesse, les preuves (reels), les métiers,
 * l'histoire et les fondateurs, la méthode, la vision et la zone, puis le
 * devis en un clic. Un fond par chapitre (papier, encre, pierre) pour le
 * rythme ; pas de carte dans une carte.
 */
export default function Home() {
  return (
    <>
      <HomeHero />

      <Section tone="ink" id="realisations">
        <Container>
          <SectionHead title="Nos réalisations." lead="Des chantiers livrés, photographiés sur place." dark>
            <div className="flex flex-wrap items-center gap-5">
              <Button
                href={BRAND.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghostLight"
                icon={InstagramIcon}
                onClick={() => track(EVENTS.SOCIAL_CLICK, { network: 'instagram', source: 'home_reels' })}
              >
                Suivre sur Instagram
              </Button>
              <TextLink to="/realisations">Toutes les réalisations</TextLink>
            </div>
          </SectionHead>
          <Reels reels={HOME_REELS} className="mt-block" />
        </Container>
      </Section>

      <Section id="metiers">
        <Container>
          <SectionHead title="Nos métiers." lead="Une rénovation complète, ou un seul poste.">
            <TextLink to="/services">Tous les métiers</TextLink>
          </SectionHead>
          <TradesIndex className="mt-block" />
        </Container>
      </Section>

      <Story />

      <Section tone="ink" id="methode">
        <Container>
          <SectionHead title="Notre méthode." lead="Quatre étapes, et un seul interlocuteur du début à la fin." dark>
            <TextLink to="/methode">La méthode en détail</TextLink>
          </SectionHead>
          <MethodSteps className="mt-block" />
        </Container>
      </Section>

      <Vision />

      <ProjectStart source="home" />
    </>
  );
}

/** Notre histoire : deux vrais chantiers en collage, le mot des fondateurs, leurs lignes directes. */
function Story() {
  return (
    <Section tone="stone" id="histoire">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative pb-16 pr-10 sm:pb-20 sm:pr-16 lg:col-span-6">
          <Photo
            src="/photos/ba-allee-apres.webp"
            alt="Rangée de garages en brique, portes sectionnelles blanches"
            className="aspect-[4/3] rounded-xl"
            sizes="(min-width: 1024px) 44vw, 90vw"
            reveal
          />
          <div className="absolute bottom-0 right-0 w-[42%] rounded-lg shadow-lift ring-[6px] ring-stone">
            <Photo
              src="/photos/svc-cuisine.webp"
              alt="Porte d'entrée taupe, fentes vitrées et poignée droite"
              className="aspect-[3/4]"
              sizes="(min-width: 1024px) 18vw, 38vw"
              reveal
              delay={150}
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="t-h2">Notre histoire.</h2>
          <p className="mt-8 font-display text-[1.375rem] font-semibold leading-[1.25] [font-stretch:108%] sm:text-[1.625rem]">
            « {STORY.quote} »
          </p>
          <p className="t-body mt-6 max-w-[54ch] text-ink/75">
            Depuis {BRAND.founded}, à Schaerbeek. {STORY.text}
          </p>

          <ul className="mt-10 border-t border-ink/15">
            {BRAND.founders.map((f) => {
              const phone = BRAND.phones.find((p) => p.name === f.name);
              return (
                <li key={f.name} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink/15 py-4">
                  <span>
                    <span className="block font-display text-[1.25rem] font-bold uppercase leading-none [font-stretch:118%]">
                      {f.name}
                    </span>
                    <span className="mt-1 block text-[15px] text-ink/70">{f.role}</span>
                  </span>
                  {phone && (
                    <a
                      href={`tel:${phone.tel}`}
                      onClick={() => track(EVENTS.PHONE_CLICK, { source: 'home_story' })}
                      className="group inline-flex h-11 items-center gap-2.5 rounded-md px-1 text-[15px] font-semibold tabular-nums"
                    >
                      <PhoneIcon width={16} height={16} aria-hidden="true" className="text-bronze-deep" />
                      <span className="link-line">{phone.number}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <TextLink to="/a-propos" className="mt-8">
            Qui sommes-nous
          </TextLink>
        </div>
      </Container>
    </Section>
  );
}

const TAGLINE = BRAND.tagline.split(' ');

/** Notre vision : la devise qui s'allume mot à mot, puis la zone d'intervention. */
function Vision() {
  return (
    <Section id="vision">
      <Container>
        <h2 className="t-h2">Notre vision.</h2>
        <Reveal as="p" from="words" className="t-display mt-10 max-w-[15ch] text-[clamp(1.75rem,8.6vw,6rem)] lg:mt-14">
          {TAGLINE.map((w, i) => (
            <span key={`${w}-${i}`} style={{ '--w': i }}>
              {w}{' '}
            </span>
          ))}
        </Reveal>

        <div className="mt-block grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="t-lead text-ink/80">{VISION.text}</p>
            <p className="t-body mt-5 text-ink/70">{BRAND.zoneSentence}</p>
          </div>
          <BelgiumCoverage className="lg:col-span-8" />
        </div>
      </Container>
    </Section>
  );
}
