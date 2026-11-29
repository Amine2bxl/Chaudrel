import PageHeader from '@/components/sections/PageHeader';
import { Container, Panel, Section } from '@/components/ui';
import { CheckIcon } from '@/components/ui/Icons';
import { BRAND, EMAIL_DISPLAY } from '@/data/site';

/**
 * Mentions légales et politique de confidentialité (deux pages), un bloc
 * par carte de verre.
 * Données officielles reprises de la V1 (BCE, assurance) : à revalider avec
 * Chaudrel (docs/CONTENT_INVENTORY.md §1).
 */

function Block({ title, children }) {
  return (
    <Panel as="section" pad="p-6 sm:p-8" className="grid gap-4 lg:grid-cols-12 lg:gap-8">
      <h2 className="font-display text-[1.35rem] leading-tight text-ink lg:col-span-4">{title}</h2>
      <div className="t-body space-y-3 text-ink/80 lg:col-span-8 [&_strong]:font-medium [&_strong]:text-ink">
        {children}
      </div>
    </Panel>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-1.5">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3">
          <CheckIcon size={16} aria-hidden="true" className="mt-[5px] flex-none text-gold-light" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

const Mail = () => (
  <a href={`mailto:${BRAND.email}`} className="link-line text-ink">
    {EMAIL_DISPLAY}
  </a>
);

const address = `${BRAND.address.street}, ${BRAND.address.postalCode} ${BRAND.address.city} (Belgique)`;

export function LegalNotice() {
  return (
    <>
      <PageHeader title="Mentions légales." crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Mentions légales' }]} />
      <Section className="pt-block">
        <Container className="space-y-4">
          <Block title="Éditeur du site">
            <List
              items={[
                <>
                  <strong>Raison sociale :</strong> {BRAND.legalName} {BRAND.legalForm}
                </>,
                <>
                  <strong>Siège social :</strong> {address}
                </>,
                <>
                  <strong>Numéro d’entreprise et TVA :</strong> {BRAND.vatDisplay}
                </>,
                <>
                  <strong>Date de constitution :</strong> 15 juin 2009
                </>,
                <>
                  <strong>Activité principale (NACE) :</strong> 43.910, travaux de couverture
                </>,
                <>
                  <strong>E-mail :</strong> <Mail />
                </>,
                ...(BRAND.phones[0]
                  ? [
                      <>
                        <strong>Téléphone :</strong> {BRAND.phones[0].number}
                      </>,
                    ]
                  : []),
              ]}
            />
          </Block>
          <Block title="Hébergement">
            <p>
              Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723,
              États-Unis (vercel.com).
            </p>
          </Block>
          <Block title="Activité et assurance">
            <List
              items={[
                <>
                  <strong>Activité :</strong> entreprise de rénovation et de construction
                </>,
                <>
                  <strong>Zone d’intervention :</strong> toute la Belgique
                </>,
                <>
                  <strong>Responsabilité civile professionnelle :</strong> AXA Belgium, police 010.330.000.014
                </>,
              ]}
            />
          </Block>
          <Block title="Propriété intellectuelle">
            <p>
              Les textes, photographies, logos et éléments graphiques de ce site appartiennent à {BRAND.legalName}{' '}
              {BRAND.legalForm} ou à ses partenaires. Toute reproduction, totale ou partielle, demande une autorisation
              écrite préalable.
            </p>
          </Block>
          <Block title="Données officielles">
            <List
              items={[
                `Banque-Carrefour des Entreprises (BCE) : n° ${BRAND.vatDisplay.replace('BE ', '')}`,
                'Banque nationale de Belgique (BNB) : comptes annuels déposés',
                'Moniteur belge : publications légales',
              ]}
            />
          </Block>
          <Block title="Droit applicable">
            <p>
              Ces mentions sont régies par le droit belge. En cas de litige, et après recherche d’une solution amiable,
              les tribunaux de l’arrondissement judiciaire de Bruxelles sont compétents.
            </p>
          </Block>
        </Container>
      </Section>
    </>
  );
}

export function Privacy() {
  return (
    <>
      <PageHeader
        title="Confidentialité."
        intro="Ce que nous faisons des informations que vous nous confiez, combien de temps nous les gardons, et comment exercer vos droits."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Confidentialité' }]}
      />
      <Section className="pt-block">
        <Container className="space-y-4">
          <Block title="Responsable du traitement">
            <p>
              {BRAND.legalName} {BRAND.legalForm}, {address}. Contact : <Mail />.
            </p>
          </Block>
          <Block title="Données collectées">
            <p>
              Uniquement ce que vous nous transmettez par le formulaire de devis, par téléphone, par WhatsApp ou par
              e-mail :
            </p>
            <List
              items={[
                'nom, prénom, adresse e-mail, téléphone et moyen de contact préféré ;',
                'code postal et commune du chantier ;',
                'type de projet, type de bien, description, échéance et budget indicatif ;',
                'photos, plans ou vidéo que vous choisissez de joindre.',
              ]}
            />
          </Block>
          <Block title="Finalités et base légale">
            <List
              items={[
                'répondre à votre demande et vous recontacter au sujet de votre projet ;',
                'préparer une visite et un devis ;',
                'assurer le suivi du chantier et la facturation, si vous nous confiez les travaux.',
              ]}
            />
            <p>
              Les traitements reposent sur votre consentement (formulaire), sur l’exécution d’un contrat ou de mesures
              précontractuelles (devis, chantier) et, pour la comptabilité, sur une obligation légale.
            </p>
          </Block>
          <Block title="Vérification de votre adresse e-mail">
            <p>
              Avant l’envoi d’une demande de devis, un code à six chiffres est envoyé à l’adresse indiquée. Ce code
              n’est pas conservé : seule une empreinte chiffrée, valable dix minutes, circule entre votre navigateur et
              notre serveur pour vérifier ce que vous saisissez.
            </p>
          </Block>
          <Block title="Destinataires et sous-traitants">
            <List
              items={[
                'les responsables de Chaudrel Rénovation qui traitent votre demande ;',
                'Vercel Inc. (hébergement du site et du formulaire) ;',
                'Resend (envoi des e-mails du formulaire : code de vérification, accusé de réception, transmission de la demande).',
              ]}
            />
            <p>
              Ces prestataires peuvent traiter des données hors de l’Union européenne, dans le cadre des garanties
              prévues par le RGPD (clauses contractuelles types ou cadre de protection des données UE-États-Unis). Vos
              données ne sont ni vendues ni utilisées à des fins publicitaires.
            </p>
          </Block>
          <Block title="Durée de conservation">
            <List
              items={[
                'demandes sans suite : trois ans après le dernier contact ;',
                'clients (devis, factures, plans) : dix ans après la dernière prestation, au titre des obligations comptables.',
              ]}
            />
          </Block>
          <Block title="Cookies et stockage dans le navigateur">
            <p>
              Le site ne dépose aucun cookie publicitaire ni de mesure d’audience. Pendant que vous remplissez le
              formulaire de devis, votre navigateur garde un brouillon du projet (sans vos coordonnées ni vos fichiers)
              le temps de la session : il disparaît à la fermeture de l’onglet ou à l’envoi de la demande.
            </p>
          </Block>
          <Block title="Vos droits">
            <p>
              Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur portabilité, la
              limitation du traitement ou vous y opposer, et retirer votre consentement à tout moment. Écrivez-nous à{' '}
              <Mail /> : nous répondons dans un délai d’un mois.
            </p>
            <p>
              Vous pouvez aussi introduire une réclamation auprès de l’Autorité de protection des données, rue de la
              Presse 35, 1000 Bruxelles (autoriteprotectiondonnees.be).
            </p>
          </Block>
        </Container>
      </Section>
    </>
  );
}
