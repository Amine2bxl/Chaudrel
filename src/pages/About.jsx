import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import { Container, Section, SectionHeading } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { BRAND } from '@/data/site';

/* Le récit : trois paragraphes courts, aucun jalon inventé (ni date ni chiffre
   au-delà de l'année de fondation). */
const STORY = [
  { when: 'Au départ', text: 'Les finitions intérieures, notre métier d’origine.' },
  { when: 'Ensuite', text: 'Les chantiers complets, de la façade au jardin.' },
  { when: 'Aujourd’hui', text: 'Un siège à Schaerbeek, des chantiers dans toute la Belgique.' },
];

/* Pourquoi nous : les engagements confirmés, rien d'autre. « Un seul
   interlocuteur » est déjà dit juste au-dessus (Interlocutor). */
const COMMITMENTS = [
  { title: 'Devis gratuit', text: 'Sans engagement, visite comprise.' },
  { title: BRAND.promises.responseTime, text: 'À chaque demande.' },
  { title: 'Poste par poste', text: 'Fourniture et pose séparées.' },
];

export default function About() {
  const { address } = BRAND;
  return (
    <>
      <PageHero
        title="Notre entreprise"
        lead={`Une entreprise de rénovation née à Schaerbeek en ${BRAND.founded}.`}
        image={{ src: '/photos/salle-a-manger-portes.webp', w: 1376, h: 768 }}
      />

      <Section>
        <Container>
          <Reveal as="h2" className="t-h2">
            Notre histoire
          </Reveal>
          <ol className="mt-block grid gap-3 sm:grid-cols-3 sm:gap-4">
            {STORY.map((p, i) => (
              <Reveal as="li" key={p.when} delay={i * 40} className="rounded-card bg-card/50 p-5 ring-1 ring-inset ring-ink/[0.06] sm:p-6">
                <p className="t-caps text-bronze-ink">{p.when}</p>
                <p className="mt-2 text-[1rem] leading-snug text-ink/90">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Interlocutor source="about" story={false} />

      <Section tone="umber">
        <Container>
          <Reveal>
            <SectionHeading title="Pourquoi" accent="nous confier la maison." />
          </Reveal>
          <ul className="mt-block grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3">
            {COMMITMENTS.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 40}>
                <h3 className="t-h4">{c.title}</h3>
                <p className="mt-1 text-[0.875rem] leading-snug text-muted">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal as="dl" className="flex flex-wrap gap-x-12 gap-y-5 text-[0.9375rem]">
            <div>
              <dt className="t-caps text-muted">Siège</dt>
              <dd className="mt-1.5">
                {address.street}, {address.postalCode} {address.city}
              </dd>
            </div>
            <div>
              <dt className="t-caps text-muted">TVA</dt>
              <dd className="mt-1.5 tabular-nums">{BRAND.vat}</dd>
            </div>
            {/* TODO_VALIDATION : assurance RC professionnelle, à afficher une fois confirmée (docs/VERIFICATION.md). */}
          </Reveal>
        </Container>
      </Section>

      <CTASection source="about" />
    </>
  );
}
