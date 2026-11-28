import PageHeader from '@/components/sections/PageHeader';
import BelgiumCoverage from '@/components/sections/BelgiumCoverage';
import { Container, Media, Panel, PhotoSlot, Section, SectionHeading, TextLink } from '@/components/ui';
import { Chip, FounderRows } from '@/components/layout/ContactList';
import { HouseIcon, PersonIcon, QuoteDocIcon, RollerIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { BRAND } from '@/data/site';

/* Ce qui distingue la façon de travailler : des pratiques, pas des promesses. */
const APPROACH = [
  {
    icon: HouseIcon,
    title: 'Plusieurs métiers sous un même toit',
    text: 'Toiture, façade, gros œuvre, finitions, extérieurs, piscine : un projet qui touche plusieurs parties de la maison reste un seul chantier, coordonné.',
  },
  {
    icon: PersonIcon,
    title: 'Les responsables joignables',
    text: 'Vous échangez avec les responsables de l’entreprise, pas avec un intermédiaire. Ils connaissent votre chantier.',
  },
  {
    icon: QuoteDocIcon,
    title: 'Un devis que l’on peut lire',
    text: 'Poste par poste, avec ce qui est compris et ce qui ne l’est pas : pour décider en connaissance de cause.',
  },
  {
    icon: RollerIcon,
    title: 'La finition comme point d’arrivée',
    text: 'C’est ce que vous verrez tous les jours. Tout le chantier s’organise pour qu’elle soit posée sur un support propre, dans le bon ordre.',
  },
];

/**
 * /a-propos - la disposition de la PR #7 (une photo, le texte, les lignes
 * directes sur leur carte de verre), enrichie par la refonte : les trois
 * responsables (rôles et portraits à confirmer, D-027), la façon de
 * travailler, la zone et l'identité légale. Aucune histoire inventée.
 */
export default function About() {
  const { address } = BRAND;
  return (
    <>
      <PageHeader
        title={`Une entreprise de rénovation fondée en ${BRAND.founded}.`}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'À propos' }]}
      />

      <Section className="pt-block">
        <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Media
            src="/photos/ba-terrasse-apres.webp"
            alt="Extension enduite à grandes baies vitrées aluminium, en cours de chantier"
            ratio="aspect-[4/5]"
            revealFrom="fade"
            width={1200}
            height={800}
            className="lg:col-span-5"
          />

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="t-h2 text-[1.5rem] leading-[1.35] lg:text-[1.75rem]">
                Une entreprise familiale, avec son siège à Schaerbeek et ses responsables sur les chantiers.
              </p>
            </Reveal>
            <Reveal delay={120} className="mt-10 space-y-6">
              <p className="t-body measure text-ink/70">
                Chaudrel Rénovation mène des chantiers de rénovation et de construction : finitions intérieures,
                aménagements extérieurs, toitures, façades, piscines, et des rénovations complètes qui réunissent ces
                métiers.
              </p>
              <p className="t-body measure text-ink/70">
                Ses responsables sont présents sur les chantiers et restent vos interlocuteurs du premier rendez-vous à
                la livraison, à Bruxelles comme dans le reste de la Belgique.
              </p>
            </Reveal>
            <Reveal delay={200} className="mt-12">
              <Panel>
                <FounderRows source="about" />
              </Panel>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <SectionHeading title="Les responsables." />
          <ul className="mt-block grid gap-5 sm:grid-cols-3">
            {BRAND.team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 80}>
                <Panel pad="p-3 sm:p-4" className="h-full">
                  {m.portrait ? (
                    <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-sand">
                      <img
                        {...imageAttrs(m.portrait, '(min-width: 640px) 30vw, 100vw')}
                        alt={`Portrait de ${m.name}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <PhotoSlot ratio="aspect-[4/5]" subject={`Portrait de ${m.name}, sur un chantier`}>
                      <span className="font-display text-[3rem] leading-none text-ink/45">{m.name[0]}</span>
                    </PhotoSlot>
                  )}
                  <div className="px-3 pb-3 pt-5">
                    <h3 className="font-display text-[1.6rem] leading-tight text-ink">{m.name}</h3>
                    {m.role && <p className="t-small mt-1 text-ink/65">{m.role}</p>}
                  </div>
                </Panel>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <SectionHeading title="Notre façon de travailler.">
            <TextLink to="/methode" className="flex-none">
              Notre méthode
            </TextLink>
          </SectionHeading>
          <Reveal className="mt-block">
            <Panel className="grid gap-8 sm:grid-cols-2 lg:gap-10">
              {APPROACH.map((a) => (
                <div key={a.title} className="flex items-start gap-4">
                  <Chip icon={a.icon} accent />
                  <div>
                    <h3 className="font-display text-[1.35rem] leading-tight text-ink">{a.title}</h3>
                    <p className="t-small mt-2 text-ink/70">{a.text}</p>
                  </div>
                </div>
              ))}
            </Panel>
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <SectionHeading title="De Schaerbeek à toute la Belgique." />
          <BelgiumCoverage className="mt-block" />
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <Reveal>
            <Panel pad="p-6 sm:p-8">
              <h2 className="t-label text-gold-deep">Identité</h2>
              <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Raison sociale', `${BRAND.legalName} ${BRAND.legalForm}`],
                  ['Siège', `${address.street}, ${address.postalCode} ${address.city}`],
                  ['Numéro d’entreprise', BRAND.vatDisplay],
                  ['Fondée en', String(BRAND.founded)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="t-small text-ink/55">{k}</dt>
                    <dd className="t-body mt-1 text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
