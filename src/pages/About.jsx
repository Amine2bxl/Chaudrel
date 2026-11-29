import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import { Container, Media, Panel, Section } from '@/components/ui';
import { ContactRows, contactItems } from '@/components/layout/ContactList';
import Reveal from '@/lib/reveal';
import { BRAND } from '@/data/site';

export default function About() {
  return (
    <>
      <PageHero
        title={
          <>
            Une entreprise de rénovation
            <br />
            fondée à Bruxelles en {BRAND.founded}.
          </>
        }
      />

      <Section tone="cream" className="pt-block">
        <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* TODO_VALIDATION : remplacer par une vraie photo de l'équipe Chaudrel. */}
          <Media
            src="/photos/maison-brique.webp"
            alt="Grande maison en brique, allée neuve en asphalte et garages"
            ratio="aspect-[4/5]"
            revealFrom="fade"
            className="lg:col-span-5"
          />

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="t-h2 text-[1.5rem] leading-[1.35] lg:text-[1.75rem]">
                Nous ne vendons pas des travaux. Nous livrons des lieux qui fonctionnent.
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-10 space-y-6">
              <p className="t-body measure text-ink/65">
                Chaudrel est une entreprise familiale. {BRAND.team[0].name} suit votre projet en personne, de la
                première visite à la remise des clés : vous savez toujours à qui parler, sans intermédiaire.
              </p>
              <p className="t-body measure text-ink/65">
                Nous travaillons pour des particuliers, partout en Belgique. Un studio à rafraîchir ou
                une maison à reprendre entièrement : la méthode ne change pas, seule la durée du chantier bouge.
              </p>
              <p className="t-body measure text-ink/65">
                L’entreprise est enregistrée sous le numéro de TVA {BRAND.vat}, à {BRAND.address.city}, et couverte par
                une assurance responsabilité civile professionnelle.
              </p>
            </Reveal>

            <Reveal delay={200} className="mt-12">
              <Panel>
                <ContactRows source="about" items={contactItems('about').filter((i) => i.id !== 'mail')} />
              </Panel>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTASection source="about" />
    </>
  );
}
