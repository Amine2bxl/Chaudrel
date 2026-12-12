import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import Interlocutor from '@/components/sections/Interlocutor';
import { Container, Section, SectionHeading } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { BRAND } from '@/data/site';

/* Le récit : trois paragraphes courts, aucun jalon inventé (ni date ni chiffre
   au-delà de l'année de fondation). */
const STORY = [
  'Chaudrel a commencé par les finitions intérieures. C’est notre métier d’origine : celui qu’on voit et qu’on touche chaque jour.',
  'Puis sont venus les chantiers complets, du gros œuvre à la toiture, de la façade au jardin, avec un seul interlocuteur.',
  'Notre siège est à Schaerbeek. Nos chantiers, eux, couvrent toute la Belgique.',
];

/* Pourquoi nous : les engagements confirmés, rien d'autre. */
const COMMITMENTS = [
  { title: 'Devis gratuit', text: 'Sans engagement, visite comprise.' },
  { title: BRAND.promises.responseTime, text: 'À chaque demande de devis.' },
  { title: 'Poste par poste', text: 'Fourniture et pose séparées sur le devis.' },
  { title: 'Un seul interlocuteur', text: `${BRAND.founders[0].name}, du premier plan aux clés.` },
];

export default function About() {
  const { address } = BRAND;
  return (
    <>
      <PageHero
        eyebrow="Notre histoire"
        title={`Depuis ${BRAND.founded}.`}
        lead="Une entreprise de rénovation née à Schaerbeek."
        image={{ src: '/photos/salle-a-manger-portes.webp', w: 1376, h: 768 }}
      />

      <Section className="pt-0">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal as="h2" className="t-caps text-bronze-ink lg:col-span-3 lg:pt-3">
            Le récit
          </Reveal>
          <div className="space-y-8 lg:col-span-8">
            {STORY.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 40} className="max-w-[34ch] font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-[1.3] text-ink/90">
                {p}
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Interlocutor source="about" story={false} />

      <Section tone="dusk">
        <Container>
          <Reveal>
            <SectionHeading title="Pourquoi" accent="nous confier la maison." />
          </Reveal>
          <ul className="mt-block grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 40} className="border-l border-bronze/40 pl-5">
                <h3 className="t-h3">{c.title}</h3>
                <p className="mt-2 max-w-[26ch] text-[0.9375rem] leading-relaxed text-muted">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal className="grid gap-8 border-t border-ink/10 pt-10 sm:grid-cols-3">
            <h2 className="t-caps text-bronze-ink">Informations</h2>
            <dl className="contents">
              <div>
                <dt className="text-[0.875rem] text-muted">Siège</dt>
                <dd className="mt-1.5 text-[1rem]">
                  {address.street}
                  <br />
                  {address.postalCode} {address.city}
                </dd>
              </div>
              <div>
                <dt className="text-[0.875rem] text-muted">TVA</dt>
                <dd className="mt-1.5 text-[1rem] tabular-nums">{BRAND.vat}</dd>
              </div>
              {/* TODO_VALIDATION : assurance RC professionnelle, à afficher une fois confirmée (docs/VERIFICATION.md). */}
            </dl>
          </Reveal>
        </Container>
      </Section>

      <CTASection source="about" />
    </>
  );
}
