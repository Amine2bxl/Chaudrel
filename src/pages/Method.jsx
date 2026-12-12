import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import FaqAccordion from '@/components/sections/FaqAccordion';
import { Container, Section, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { BRAND } from '@/data/site';
import { METHOD } from '@/data/method';
import { faqsById } from '@/data/faqs';

const contact = BRAND.founders[0].name;

/* La relation : uniquement ce qui est confirmé. */
const RELATION = [
  { title: 'Un seul interlocuteur', text: `${contact}, du premier rendez-vous à la remise des clés.` },
  { title: 'Des plans avant le devis', text: `Plans et croquis dessinés par ${contact}, pour décider sur pièces.` },
  { title: 'Un devis poste par poste', text: 'Fourniture et pose séparées. Gratuit, sans engagement.' },
  { title: 'Des dates fixées avant', text: 'Les dates et l’ordre des travaux, avant le premier coup de marteau.' },
];

export default function Method() {
  return (
    <>
      <PageHero
        eyebrow="Méthode"
        title="Quatre étapes, un seul interlocuteur."
        lead="Des plans avant le devis, des dates avant le chantier."
      />

      {/* Les étapes : un plan de cinéma chacune, l'image alternant de côté. */}
      <Section className="pt-0">
        <Container>
          <ol className="grid gap-section">
            {METHOD.map((step, i) => (
              <li key={step.n} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                <Reveal
                  className={cn(
                    'relative aspect-[4/3] overflow-hidden rounded-frame bg-linen lg:col-span-7',
                    i % 2 && 'lg:order-2 lg:col-start-6'
                  )}
                >
                  <img
                    {...imageAttrs(step.image, '(min-width: 1024px) 56vw, 100vw')}
                    alt={step.alt}
                    width={step.w}
                    height={step.h}
                    loading={i ? 'lazy' : undefined}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </Reveal>
                <Reveal delay={40} className={cn('lg:col-span-5', i % 2 && 'lg:order-1')}>
                  <span aria-hidden="true" className="t-accent font-display text-[clamp(4rem,3rem+3vw,6rem)] leading-none">
                    {step.n}
                  </span>
                  <h2 className="t-h2 mt-3">{step.title}</h2>
                  <p className="t-lead mt-4 max-w-[38ch] text-mist">{step.text}</p>
                  <div className="mt-8 max-w-[38ch] border-t border-bronze/40 pt-5">
                    <p className="t-caps text-bronze-ink">Ce que vous recevez</p>
                    <p className="mt-2 text-[1rem] leading-relaxed">{step.receive}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="dusk">
        <Container>
          <Reveal>
            <SectionHeading title="La relation," accent="écrite d’avance." />
          </Reveal>
          <ul className="mt-block grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {RELATION.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 40} className="border-l border-bronze/40 pl-5">
                <h3 className="t-h3">{r.title}</h3>
                <p className="mt-2 max-w-[28ch] text-[0.9375rem] leading-relaxed text-muted">{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <SectionHeading title="Toute la Belgique," accent="depuis Schaerbeek." />
          </Reveal>
          <BelgiumCoverage className="mt-block" />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2 className="t-h2">Trois questions</h2>
            <TextLink to="/faq" className="mt-6">
              Toutes les questions
            </TextLink>
          </Reveal>
          <Reveal delay={40} className="lg:col-span-8">
            <FaqAccordion items={faqsById('deroulement', 'duree', 'habiter')} />
          </Reveal>
        </Container>
      </Section>

      <CTASection source="method" />
    </>
  );
}
