import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { AddressRow, ContactRows } from '@/components/layout/ContactList';
import SocialLinks from '@/components/layout/SocialLinks';
import { Container, Section, TextLink } from '@/components/ui';
import { BRAND, PENDING } from '@/data/site';

/**
 * /contact - tous les moyens de nous joindre, dans l'ordre d'efficacité :
 * le devis en ligne pour un projet, le téléphone et WhatsApp pour une
 * question. Horaires affichés seulement une fois confirmés (PENDING.hours).
 */
export default function Contact() {
  return (
    <>
      <PageHeader
        title="Contact."
        intro="Pour un projet, le formulaire de devis est le plus rapide : il nous donne ce qu’il faut pour vous répondre utilement. Pour une question, appelez-nous ou écrivez-nous."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Contact' }]}
      />

      <Section className="pt-block">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="t-h3">Nous joindre</h2>
            <ContactRows source="contact_page" className="mt-6" />
            <AddressRow className="mt-6" />
            {PENDING.hours && (
              <dl className="mt-8 grid max-w-[26rem] gap-2">
                {BRAND.hours.map((h) => (
                  <div key={h.days} className="t-small flex justify-between gap-6 border-b border-ink/10 pb-2">
                    <dt className="text-ink/60">{h.days}</dt>
                    <dd className="text-ink/90">{h.time}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-10 flex items-center gap-5">
              <span className="t-small text-ink/60">Suivre nos chantiers</span>
              <SocialLinks source="contact_page" />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-ink/15 pt-6">
              <h2 className="t-h4">Avant de nous appeler</h2>
              <p className="t-small mt-3 text-ink/70">Avoir ces éléments sous la main rend le premier échange plus utile :</p>
              <ul className="mt-4 space-y-2.5">
                {[
                  'la commune du chantier',
                  'les pièces ou parties du bâtiment concernées',
                  'quelques photos, même prises au téléphone',
                  'votre calendrier et une idée du budget, si vous en avez une',
                ].map((t) => (
                  <li key={t} className="t-small flex gap-3 text-ink/85">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-3 flex-none bg-gold" />
                    {t}
                  </li>
                ))}
              </ul>
              <TextLink to="/conseils/preparer-sa-demande-de-devis" className="mt-6">
                Préparer sa demande de devis
              </TextLink>
            </div>
            <div className="mt-10 border-t border-ink/15 pt-6">
              <h2 className="t-h4">Zone d’intervention</h2>
              <p className="t-small mt-3 text-ink/70">{BRAND.zoneSentence}</p>
              <Link to="/a-propos" className="t-small link-under mt-3 inline-block text-ink">
                Qui nous sommes
              </Link>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
