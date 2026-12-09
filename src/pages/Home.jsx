import Hero from '@/components/sections/Hero';
import Reels from '@/components/sections/Reels';
import TradesPanels from '@/components/sections/TradesPanels';
import MethodSteps from '@/components/sections/MethodSteps';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import ProjectStart from '@/components/sections/ProjectStart';
import { Container, Photo, PhotoSection, Section, SectionHead, TextLink } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import FollowBand from '@/components/sections/FollowBand';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { HOME_REELS } from '@/data/reels';
import { STORY } from '@/data/home';

/**
 * L'accueil, en chapitres courts : la porte, les chantiers (reels) et les
 * réseaux, les métiers en panneaux, l'histoire, la méthode en verre sur une
 * photo, la vision et la zone, puis le devis en un clic. Les fonds alternent
 * clair et sombre : porte, crème, brun, beige, photo, blanc, appel final.
 */
export default function Home() {
  return (
    <>
      <Hero />

      <Section tone="cream" id="realisations">
        <Container>
          <SectionHead title="Nos réalisations.">
            <TextLink to="/realisations">Toutes les réalisations</TextLink>
          </SectionHead>
          <Reels reels={HOME_REELS} className="mt-block" />
          <FollowBand source="home_reels" className="mt-block border-t border-ink/10 pt-8" />
        </Container>
      </Section>

      <Section id="metiers">
        <Container>
          <SectionHead title="Nos métiers.">
            <TextLink to="/services">Tous les métiers</TextLink>
          </SectionHead>
          <TradesPanels className="mt-block" />
        </Container>
      </Section>

      <Story />

      <PhotoSection id="methode" src="/photos/ba-terrasse-avant.webp">
        <Container>
          <SectionHead title="Notre méthode." dark>
            <TextLink to="/methode">La méthode en détail</TextLink>
          </SectionHead>
          <MethodSteps className="mt-block" />
        </Container>
      </PhotoSection>

      <Vision />

      <ProjectStart source="home" />
    </>
  );
}

/** Notre histoire : deux vrais chantiers côte à côte, la devise, la ligne directe de Matteo. */
function Story() {
  const [lead] = BRAND.founders;
  const [phone] = BRAND.phones;
  return (
    <Section tone="beige" id="histoire">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
          <Photo
            src="/photos/ba-allee-apres.webp"
            alt="Rangée de garages en brique, portes sectionnelles blanches"
            className="aspect-[3/4] rounded-lg"
            sizes="(min-width: 1024px) 24vw, 46vw"
            reveal
          />
          <Photo
            src="/photos/svc-cuisine.webp"
            alt="Porte d'entrée taupe, fentes vitrées et poignée droite"
            className="aspect-[3/4] rounded-lg"
            sizes="(min-width: 1024px) 24vw, 46vw"
            reveal
            delay={120}
          />
        </div>

        <div className="lg:col-span-6">
          <h2 className="t-h2">Notre histoire.</h2>
          <p className="mt-8 font-display text-[1.5rem] leading-[1.25] sm:text-[1.875rem]">{STORY.quote}</p>
          <p className="t-body mt-6 max-w-[48ch] text-ink/70">
            Depuis {BRAND.founded}, à Schaerbeek. {STORY.text}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-ink/15 py-4">
            <span>
              <span className="block text-[16px] font-semibold">{lead.name}</span>
              <span className="block text-[14px] text-ink/60">{lead.role}</span>
            </span>
            <a
              href={`tel:${phone.tel}`}
              onClick={() => track(EVENTS.PHONE_CLICK, { source: 'home_story' })}
              className="inline-flex h-11 items-center gap-2.5 rounded-md px-1 text-[15px] font-semibold tabular-nums"
            >
              <PhoneIcon width={16} height={16} aria-hidden="true" className="text-bronze-deep" />
              <span className="link-line">{phone.number}</span>
            </a>
          </div>

          <TextLink to="/a-propos" className="mt-8">
            Qui sommes-nous
          </TextLink>
        </div>
      </Container>
    </Section>
  );
}

const TAGLINE = BRAND.tagline.split(' ');

/** La devise, titre de la section, qui s'allume mot à mot, puis la zone d'intervention. */
function Vision() {
  return (
    <Section tone="white" id="vision">
      <Container>
        <Reveal as="h2" from="words" className="t-display max-w-[15ch] text-[clamp(2.25rem,8.6vw,6rem)]">
          {TAGLINE.map((w, i) => (
            <span key={`${w}-${i}`} style={{ '--w': i }}>
              {w}{' '}
            </span>
          ))}
        </Reveal>

        <div className="mt-block grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:gap-12">
          <p className="t-lead text-ink/70 lg:col-span-4">{BRAND.zoneSentence}</p>
          <BelgiumCoverage className="lg:col-span-8" />
        </div>
      </Container>
    </Section>
  );
}
