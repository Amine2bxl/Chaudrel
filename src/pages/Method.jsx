import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import FaqAccordion from '@/components/sections/FaqAccordion';
import { Container, Section, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { METHOD } from '@/data/method';
import { faqsById } from '@/data/faqs';

const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);


export default function Method() {
  return (
    <>
      <PageHero
        title="Notre méthode"
        lead="Quatre étapes, un seul interlocuteur. Des plans avant le devis, des dates avant le chantier."
      />

      {/* Les étapes : une rangée chacune, l'image toujours du même côté. */}
      <Section>
        <Container>
          <ol className="grid gap-block">
            {METHOD.map((step, i) => (
              <li key={step.n} className="grid items-center gap-6 sm:grid-cols-12 sm:gap-10 lg:gap-16">
                <Reveal className="relative aspect-[3/2] overflow-hidden rounded-frame bg-linen sm:col-span-5">
                  <img
                    {...imageAttrs(step.image, '(min-width: 640px) 40vw, 100vw')}
                    alt={step.alt}
                    width={step.w}
                    height={step.h}
                    loading={i ? 'lazy' : undefined}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </Reveal>
                <Reveal delay={40} className="sm:col-span-7">
                  <span aria-hidden="true" className="t-caps tabular-nums text-bronze-ink">
                    {step.n}
                  </span>
                  <h2 className="t-h3 mt-2">{step.title}</h2>
                  <p className="mt-3 max-w-[52ch] text-[1.0625rem] leading-relaxed text-muted">{step.text}</p>
                  <p className="mt-4 max-w-[52ch] border-t border-greige pt-4 text-[1rem] leading-relaxed">
                    <span className="font-medium">Vous recevez :</span> {lowerFirst(step.receive)}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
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

      <Section>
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
