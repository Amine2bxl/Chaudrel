import PageHero from '@/components/sections/PageHero';
import FaqAccordion from '@/components/sections/FaqAccordion';
import CTASection from '@/components/sections/CTASection';
import { Container, Section } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { FAQ_THEMES } from '@/data/faqs';

/**
 * Trois thèmes, une colonne de sommaire à gauche (ancres) sur grand écran.
 * Les questions propres à un métier vivent sur sa page.
 */
export default function Faq() {
  return (
    <>
      <PageHero
        title="Questions fréquentes"
        lead="Le prix, les dates, qui vient chez vous : les réponses avant de nous appeler."
        cta="faq"
      />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Thèmes" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:gap-0">
              {FAQ_THEMES.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-ink/15 px-4 text-[0.875rem] text-ink/80 transition-colors duration-hover ease-out hover:border-ink/50 hover:text-ink lg:rounded-none lg:border-0 lg:px-0 lg:text-[0.9375rem]"
                  >
                    <span className="link-line">{t.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-block lg:col-span-9">
            {FAQ_THEMES.map((t) => (
              <Reveal as="section" key={t.id} id={t.id} aria-labelledby={`${t.id}-title`} className="scroll-mt-28">
                <h2 id={`${t.id}-title`} className="t-h2">
                  {t.title}
                </h2>
                <FaqAccordion className="mt-8" items={t.items} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection source="faq" />
    </>
  );
}
