import { Link, NavLink } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import { Container, Section } from '@/components/ui';
import { BRAND, EMAIL_DISPLAY, LEGAL_PAGES } from '@/data/site';
import { resetConsent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

function Block({ title, children }) {
  return (
    <section className="border-t border-ink/10 py-10 first:border-t-0 first:pt-0">
      <h2 className="t-h3 text-ink">{title}</h2>
      <div className="mt-4 space-y-4 text-[0.9375rem] leading-[1.8] text-ink/75">{children}</div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-bronze-ink" aria-hidden="true">
            -
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}


/*
 * Mentions et confidentialité : données officielles reprises de la V1 (BCE /
 * BNB / assurance), à revalider chaque année avec Chaudrel. Cookies : ce que
 * le site fait réellement (aucun cookie, deux clés locales). CGU :
 * TODO_VALIDATION, conditions génériques d'un site vitrine, à relire par
 * Chaudrel.
 */
const DOCS = {
  mentions: {
    title: 'Mentions légales',
    body: (
      <>
        <Block title="1. Éditeur du site">
          <List
            items={[
              <>
                <strong>Raison sociale :</strong> Chaudrel Rénovation SRL
              </>,
              <>
                <strong>Siège social :</strong> {BRAND.address.street}, {BRAND.address.postalCode} {BRAND.address.city}{' '}
                (Belgique)
              </>,
              <>
                <strong>Numéro d’entreprise / TVA :</strong> BE 0812.283.245
              </>,
              <>
                <strong>Date de constitution :</strong> 15 juin 2009
              </>,
              <>
                <strong>Activité principale (NACE) :</strong> 43.910 - Travaux de couverture
              </>,
              <>
                <strong>E-mail :</strong>{' '}
                <a href={`mailto:${BRAND.email}`} className="link-line tap text-bronze-ink">
                  {EMAIL_DISPLAY}
                </a>
              </>,
              <>
                <strong>Téléphone :</strong> {BRAND.phones[0].number}
              </>,
              <>
                <strong>Directeur de la publication :</strong> {BRAND.founders[0].name}, en qualité de fondateur
              </>,
            ]}
          />
        </Block>
        <Block title="2. Hébergeur">
          <p>
            Le site est hébergé par <strong>Vercel Inc.</strong>, 340 S Lemon Ave #4133, Walnut, CA 91789, USA -{' '}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-line tap text-bronze-ink"
            >
              vercel.com
            </a>
            .
          </p>
        </Block>
        <Block title="3. Activité & assurances">
          <List
            items={[
              <>
                <strong>Activité :</strong> entreprise générale de rénovation et construction
              </>,
              <>
                <strong>Zone d&apos;intervention :</strong> toute la Belgique
              </>,
              <>
                <strong>Assureur responsabilité civile professionnelle :</strong> AXA Belgium - police 010.330.000.014,
                couverture Belgique
              </>,
            ]}
          />
        </Block>
        <Block title="4. Propriété intellectuelle">
          <p>
            L’ensemble du contenu de ce site (textes, images, logos, photographies, vidéos, icônes) est la propriété
            exclusive de Chaudrel Rénovation SRL ou de ses partenaires. Toute reproduction, représentation ou diffusion,
            totale ou partielle, est interdite sans autorisation écrite préalable.
          </p>
        </Block>
        <Block title="5. Données officielles (BCE / BNB)">
          <List
            items={[
              'Banque-Carrefour des Entreprises (BCE) - n° 0812.283.245',
              'Banque Nationale de Belgique (BNB) - comptes annuels déposés',
              'Moniteur Belge - publications légales',
            ]}
          />
        </Block>
        <Block title="6. Droit applicable">
          <p>
            Les présentes mentions légales sont régies par le <strong>droit belge</strong>. En cas de litige et après
            tentative de recherche d’une solution amiable, les tribunaux de l’arrondissement judiciaire de Bruxelles
            seront seuls compétents.
          </p>
        </Block>
        <Block title="7. Crédits">
          <List
            items={[
              'Typographies : Gloock et Albert Sans, hébergées sur ce site (aucun appel à Google Fonts)',
              'Photographies de chantier : Chaudrel Rénovation',
              'Images d’ambiance : illustrations, présentées comme telles (« Inspirations »), jamais comme nos chantiers',
              'Icônes : Lucide',
            ]}
          />
        </Block>
      </>
    ),
  },
  privacy: {
    title: 'Confidentialité',
    body: (
      <>
        <Block title="1. Responsable du traitement des données">
          <p>
            Chaudrel Rénovation SRL, {BRAND.address.street}, {BRAND.address.postalCode} {BRAND.address.city} -{' '}
            <a href={`mailto:${BRAND.email}`} className="link-line tap text-bronze-ink">
              {EMAIL_DISPLAY}
            </a>
            .
          </p>
        </Block>
        <Block title="2. Données collectées">
          <p>
            Nous collectons uniquement ce que vous nous transmettez via le formulaire, par téléphone ou par e-mail :
          </p>
          <List
            items={[
              'Nom',
              'Adresse e-mail',
              'Numéro de téléphone',
              'Commune et code postal du chantier',
              'Type de projet et budget indicatif',
              'Description de votre projet (message libre)',
            ]}
          />
        </Block>
        <Block title="3. Finalités et base légale">
          <p>Vos données servent exclusivement à :</p>
          <List
            items={[
              'Répondre à votre demande de devis ou d’information',
              'Vous recontacter dans le cadre de votre projet',
              'Établir une proposition adaptée',
              'Assurer le suivi du chantier',
              'Tenir notre comptabilité (obligations légales)',
            ]}
          />
          <p>
            Les traitements reposent sur votre <strong>consentement</strong> (formulaire de contact) ou sur l'
            <strong>exécution d’un contrat</strong> (devis, chantier, facturation). La conservation comptable est fondée
            sur une <strong>obligation légale</strong>.
          </p>
        </Block>
        <Block title="4. Durée de conservation">
          <List
            items={[
              'Prospects (sans devis signé) : 3 ans après le dernier contact',
              'Clients (devis, factures, plans) : 10 ans après la dernière prestation (obligation comptable)',
            ]}
          />
        </Block>
        <Block title="5. Vos droits (RGPD)">
          <p>
            Vous disposez d’un droit d’accès, de rectification, d’effacement, de portabilité, de limitation et
            d’opposition au traitement de vos données. Pour les exercer, écrivez-nous à{' '}
            <a href={`mailto:${BRAND.email}`} className="link-line tap text-bronze-ink">
              {EMAIL_DISPLAY}
            </a>{' '}
            - nous répondons dans un délai d’un mois.
          </p>
          <p>
            En cas de réclamation, vous pouvez saisir l'<strong>Autorité de protection des données</strong> - Rue de la
            Presse 35, 1000 Bruxelles -{' '}
            <a
              href="https://www.autoriteprotectiondonnees.be"
              target="_blank"
              rel="noopener noreferrer"
              className="link-line tap text-bronze-ink"
            >
              autoriteprotectiondonnees.be
            </a>
            .
          </p>
        </Block>
        <Block title="6. Sécurité">
          <p>
            Les données transitent chiffrées via HTTPS/TLS. Aucune donnée n’est transférée vers un pays tiers sans
            garanties conformes au RGPD.
          </p>
        </Block>
        <Block title="7. Cookies">
          <p>
            Voir la page{' '}
            <Link to="/cookies" className="link-line tap text-bronze-ink">
              Cookies
            </Link>
            .
          </p>
        </Block>
      </>
    ),
  },
  cookies: {
    title: 'Cookies',
    body: (
      <>
        <Block title="1. Ce que ce site dépose">
          <p>
            Aucun cookie publicitaire, aucun pisteur tiers, aucune mesure d’audience. Les polices sont hébergées sur ce
            site : votre navigateur n’appelle ni Google ni un autre service pour les afficher.
          </p>
        </Block>
        <Block title="2. Le stockage nécessaire">
          <p>
            Votre navigateur garde, sur votre appareil seulement, deux informations qui ne nous sont jamais envoyées :
          </p>
          <List
            items={[
              'Le brouillon de votre demande de devis, pour ne rien perdre si vous fermez la page ; il est effacé à l’envoi.',
              'Votre choix sur le bandeau cookies, pour ne pas vous le reposer.',
            ]}
          />
        </Block>
        <Block title="3. Votre choix">
          <p>
            « Accepter » autorise une mesure d’audience si nous en ajoutons une un jour ; aucune n’est active
            aujourd’hui. « Refuser » n’empêche rien d’utile : le site fonctionne de la même façon.
          </p>
          <p>
            <button type="button" onClick={resetConsent} className="link-line tap text-bronze-ink">
              Revoir mon choix
            </button>
          </p>
        </Block>
      </>
    ),
  },
  cgu: {
    title: 'Conditions d’utilisation',
    body: (
      <>
        <Block title="1. Objet">
          <p>
            Ce site présente Chaudrel Rénovation SRL, ses métiers et ses chantiers, et permet de demander un devis. Le
            consulter vaut acceptation des présentes conditions.
          </p>
        </Block>
        <Block title="2. Accès">
          <p>
            Le site est gratuit et accessible à tous. Nous pouvons le modifier ou l’interrompre, notamment pour
            maintenance, sans préavis.
          </p>
        </Block>
        <Block title="3. Contenu">
          <List
            items={[
              'Les réalisations montrent nos chantiers, photographiés sur place.',
              'Les images « Inspirations » sont des ambiances : elles illustrent un métier, elles ne montrent pas un chantier Chaudrel.',
              'Les informations du site sont données à titre indicatif ; seul un devis signé engage les deux parties.',
            ]}
          />
        </Block>
        <Block title="4. Demande de devis">
          <p>
            La demande est gratuite et sans engagement. Elle sert uniquement à vous recontacter au sujet de votre projet
            (voir{' '}
            <Link to="/confidentialite" className="link-line tap text-bronze-ink">
              Confidentialité
            </Link>
            ).
          </p>
        </Block>
        <Block title="5. Propriété intellectuelle">
          <p>
            Voir les{' '}
            <Link to="/mentions-legales" className="link-line tap text-bronze-ink">
              mentions légales
            </Link>
            .
          </p>
        </Block>
        <Block title="6. Liens externes">
          <p>Les liens vers nos réseaux sociaux mènent à des services tiers, régis par leurs propres conditions.</p>
        </Block>
        <Block title="7. Droit applicable">
          <p>
            Droit belge. En cas de litige, après tentative de solution amiable, les tribunaux de l’arrondissement
            judiciaire de Bruxelles sont seuls compétents.
          </p>
        </Block>
      </>
    ),
  },
};

export default function Legal({ doc }) {
  const { title, body } = DOCS[doc];
  return (
    <>
      <PageHero title={title}>
        <nav aria-label="Pages légales" className="-mt-2 flex flex-wrap gap-2">
          {LEGAL_PAGES.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  'inline-flex h-9 items-center rounded-tag px-3.5 text-[0.875rem] ring-1 ring-inset transition-colors duration-hover ease-out',
                  isActive ? 'bg-gilt/[0.1] text-gilt ring-gilt/60' : 'text-ink/75 ring-ink/[0.14] hover:text-ink'
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </PageHero>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-3xl">{body}</div>
        </Container>
      </Section>
    </>
  );
}
