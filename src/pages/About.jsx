import PageHeader from '@/components/sections/PageHeader';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import { Container, Figure, PhotoSlot, Section, SectionHead, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { BRAND } from '@/data/site';

/* Ce qui distingue la façon de travailler : des pratiques, pas des promesses. */
const APPROACH = [
  {
    title: 'Plusieurs métiers sous un même toit',
    text: 'Toiture, façade, gros œuvre, finitions, extérieurs, piscine : un projet qui touche plusieurs parties de la maison reste un seul chantier, coordonné.',
  },
  {
    title: 'Les responsables joignables',
    text: 'Vous échangez avec les responsables de l’entreprise, pas avec un intermédiaire. Ils connaissent votre chantier.',
  },
  {
    title: 'Un devis que l’on peut lire',
    text: 'Poste par poste, avec ce qui est compris et ce qui ne l’est pas : pour décider en connaissance de cause.',
  },
  {
    title: 'La finition comme point d’arrivée',
    text: 'C’est ce que vous verrez tous les jours. Tout le chantier s’organise pour qu’elle soit posée sur un support propre, dans le bon ordre.',
  },
];

/**
 * /a-propos - l'entreprise, ses responsables (rôles et portraits à confirmer,
 * D-027), sa façon de travailler, sa zone et son identité légale. Aucune
 * histoire inventée : seulement ce que l'entreprise publie elle-même.
 */
export default function About() {
  const { address } = BRAND;
  return (
    <>
      <PageHeader
        title="Chaudrel Rénovation."
        intro={`Une entreprise de rénovation installée à Schaerbeek depuis ${BRAND.founded}, qui prend en charge maisons et appartements dans toute la Belgique.`}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'À propos' }]}
      />

      <Section className="pt-block">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-5">
            <h2 className="t-h2 max-w-[14ch]">Une entreprise familiale, sur ses chantiers.</h2>
            <div className="t-body mt-6 space-y-4 text-ink/80">
              <p>
                Chaudrel Rénovation a son siège à Schaerbeek. Elle mène des chantiers de rénovation et de construction :
                finitions intérieures, aménagements extérieurs, toitures, façades, piscines, et des rénovations
                complètes qui réunissent ces métiers.
              </p>
              <p>
                C’est une entreprise familiale : ses responsables sont présents sur les chantiers et restent vos
                interlocuteurs du premier rendez-vous à la livraison.
              </p>
            </div>
          </Reveal>
          <Figure
            src="/photos/ba-terrasse-apres.webp"
            alt="Extension enduite à grandes baies vitrées aluminium, en cours de chantier"
            w={1200}
            h={800}
            ratio="aspect-[3/2]"
            sizes="(min-width: 1024px) 50vw, 100vw"
            caption="Sur un chantier : extension enduite, baies aluminium posées, abords encore à faire."
            className="lg:col-span-6 lg:col-start-7"
          />
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHead
            title="Les responsables."
            intro="Ils suivent les chantiers et répondent à vos questions, de la visite à la livraison."
          />
          <ul className="mt-block grid gap-8 sm:grid-cols-3">
            {BRAND.team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 80}>
                {m.portrait ? (
                  <Figure src={m.portrait} alt={`Portrait de ${m.name}`} ratio="aspect-[4/5]" sizes="(min-width: 640px) 30vw, 100vw" />
                ) : (
                  <PhotoSlot ratio="aspect-[4/5]" subject={`Portrait de ${m.name}, sur un chantier`}>
                    <span className="font-display text-[3rem] leading-none text-ink/45">{m.name[0]}</span>
                  </PhotoSlot>
                )}
                <h3 className="t-h3 mt-5">{m.name}</h3>
                {m.role && <p className="t-small mt-1 text-ink/65">{m.role}</p>}
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead title="Notre façon de travailler." aside={<TextLink to="/methode">Notre méthode</TextLink>} />
          <ul className="mt-block grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 70} className="border-t border-ink/15 pt-6">
                <h3 className="t-h4">{a.title}</h3>
                <p className="t-small mt-3 text-ink/75">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="deep">
        <Container>
          <SectionHead
            title="De Schaerbeek à toute la Belgique."
            intro="Le siège est à Bruxelles ; les chantiers, dans les dix provinces."
          />
          <BelgiumCoverage className="mt-block" />
        </Container>
      </Section>

      <Section className="pb-0">
        <Container>
          <h2 className="t-label text-ink/55">Identité</h2>
          <dl className="mt-5 grid gap-x-8 gap-y-5 border-t border-ink/12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Raison sociale', `${BRAND.legalName} ${BRAND.legalForm}`],
              ['Siège', `${address.street}, ${address.postalCode} ${address.city}`],
              ['Numéro d’entreprise', BRAND.vatDisplay],
              ['Fondée en', String(BRAND.founded)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="t-caption text-ink/55">{k}</dt>
                <dd className="t-small mt-1 text-ink/90">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
    </>
  );
}
