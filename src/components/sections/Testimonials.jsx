import Reveal from '@/lib/reveal';
import { Container, Section, SectionHead, TextLink } from '@/components/ui';
import { GOOGLE_REVIEWS_URL, TESTIMONIALS, TESTIMONIALS_VALIDATED } from '@/data/testimonials';

/**
 * Avis clients : rien ne s'affiche tant que Chaudrel n'a pas validé les avis
 * (TESTIMONIALS_VALIDATED, docs/CONTENT_INVENTORY.md). Prénom et initiale
 * seulement ; pas d'étoiles ni de note tant qu'aucune fiche Google n'existe.
 */
export default function Testimonials() {
  if (!TESTIMONIALS_VALIDATED || !TESTIMONIALS.length) return null;
  return (
    <Section tone="paper">
      <Container>
        <SectionHead
          title="Ce qu’en disent nos clients."
          aside={GOOGLE_REVIEWS_URL && <TextLink href={GOOGLE_REVIEWS_URL}>Tous les avis Google</TextLink>}
        />
        <ul className="mt-block grid gap-x-8 gap-y-12 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 80} className="border-t border-ink/25 pt-6">
              <blockquote className="t-body text-ink/85">« {t.quote} »</blockquote>
              <p className="t-small mt-5 text-ink">
                {t.name}
                <span className="text-ink/55"> · {[t.project, t.location].filter(Boolean).join(', ')}</span>
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
