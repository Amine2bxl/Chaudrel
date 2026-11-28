import PageHeader from '@/components/sections/PageHeader';
import { AddressRow, ContactRows, GroupLabel, Row } from '@/components/layout/ContactList';
import SocialLinks from '@/components/layout/SocialLinks';
import { Container, Panel, Section, TextLink } from '@/components/ui';
import { CheckIcon, KeyIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { BRAND, PENDING } from '@/data/site';

/**
 * /contact - tous les moyens de nous joindre sur la carte de verre de la
 * PR #7, dans l'ordre d'efficacité : le devis en ligne pour un projet, le
 * téléphone et WhatsApp pour une question. Horaires affichés seulement une
 * fois confirmés (PENDING.hours).
 */
export default function Contact() {
  return (
    <>
      <PageHeader
        title="Parlons de votre projet."
        intro="Pour un projet, le formulaire de devis est le plus rapide : il nous donne ce qu’il faut pour vous répondre utilement. Pour une question, appelez-nous ou écrivez-nous."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Contact' }]}
      />

      <Section className="pt-block">
        <Container className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Panel className="h-full">
              <GroupLabel>Nous joindre</GroupLabel>
              <ContactRows source="contact_page" />
              <GroupLabel>Nous trouver</GroupLabel>
              <AddressRow />
              {PENDING.hours && (
                <dl className="mt-6 grid gap-2">
                  {BRAND.hours.map((h) => (
                    <div key={h.days} className="t-small flex justify-between gap-6 border-b border-ink/10 pb-2">
                      <dt className="text-ink/60">{h.days}</dt>
                      <dd className="text-ink/90">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <GroupLabel>Suivre nos chantiers</GroupLabel>
              <SocialLinks source="contact_page" />
            </Panel>
          </Reveal>

          <div className="grid content-start gap-5 lg:col-span-5">
            <Reveal delay={100}>
              <Panel>
                <h2 className="font-display text-[1.5rem] leading-tight text-ink">Avant de nous appeler</h2>
                <p className="t-small mt-3 text-ink/70">
                  Avoir ces éléments sous la main rend le premier échange plus utile :
                </p>
                <ul className="mt-5 space-y-3">
                  {[
                    'la commune du chantier',
                    'les pièces ou parties du bâtiment concernées',
                    'quelques photos, même prises au téléphone',
                    'votre calendrier et une idée du budget, si vous en avez une',
                  ].map((t) => (
                    <li key={t} className="t-body flex items-start gap-3 text-ink/80">
                      <CheckIcon size={18} className="mt-[3px] flex-none text-gold-light" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                <TextLink to="/conseils/preparer-sa-demande-de-devis" className="mt-7">
                  Préparer sa demande de devis
                </TextLink>
              </Panel>
            </Reveal>
            <Reveal delay={160}>
              <Panel>
                <h2 className="font-display text-[1.5rem] leading-tight text-ink">Zone d’intervention</h2>
                <p className="t-body mt-3 text-ink/75">{BRAND.zoneSentence}</p>
                <Row
                  to="/a-propos"
                  icon={KeyIcon}
                  label="Qui sommes-nous"
                  hint={BRAND.team.map((m) => m.name).join(', ')}
                  className="mt-6"
                />
              </Panel>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
