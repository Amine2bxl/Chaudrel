import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import FaqAccordion from '@/components/sections/FaqAccordion';
import { Container, Section, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { METHOD } from '@/data/method';
import { faqsById } from '@/data/faqs';

export default function Method() {
  return (
    <>
      <PageHero title="Notre méthode" lead="Quatre étapes, un seul interlocuteur." />

      {/* Les étapes en cartes photo (D-050) : deux par rangée sur téléphone,
          quatre sur grand écran. Peu de mots, ce que vous recevez en bas. */}
      <Section>
        <Container>
          <ol className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {METHOD.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 40} className="flex flex-col">
                <div className="relative isolate aspect-[4/5] overflow-hidden rounded-card bg-linen">
                  <img
                    {...imageAttrs(step.image, '(min-width: 1024px) 24vw, 50vw')}
                    alt={step.alt}
                    width={step.w}
                    height={step.h}
                    loading={i > 1 ? 'lazy' : undefined}
                    decoding="async"
                    className="absolute inset-0 -z-10 h-full w-full object-cover"
                  />
                  <div aria-hidden="true" className="veil-bottom absolute inset-0 -z-10" />
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-charcoal/60 font-display text-[1rem] text-gilt backdrop-blur-sm sm:left-4 sm:top-4"
                  >
                    {Number(step.n)}
                  </span>
                  <h2 className="t-h4 absolute inset-x-3 bottom-3 text-ink sm:inset-x-5 sm:bottom-5 sm:text-[1.375rem]">
                    {step.title}
                  </h2>
                </div>
                <p className="mt-3 text-[0.875rem] leading-snug text-muted sm:text-[0.9375rem]">{step.text}</p>
                <p className="mt-2 text-[0.8125rem] text-bronze-ink">
                  <span className="sr-only">Vous recevez : </span>
                  {step.receive}
                </p>
              </Reveal>
            ))}
          </ol>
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
