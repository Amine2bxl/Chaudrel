import { Link } from 'react-router-dom';
import { BRAND, EMAIL_DISPLAY, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import Reveal from '@/lib/reveal';
import { GroupLabel, Row } from '@/components/layout/ContactList';
import {
  GalleryIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  QuoteIcon,
  WhatsappIcon,
} from '@/components/ui/BrandIcons';
import { NETWORKS } from '@/components/layout/SocialLinks';

/**
 * Page de liens - la destination des bios Instagram, TikTok et Facebook.
 *
 * Une carte, pensée pour un pouce : l'ordre suit l'intention, d'abord ce qui
 * rapporte un chantier (devis, appel, WhatsApp), ensuite ce qui rassure
 * (réalisations, métiers), enfin les réseaux.
 */


export default function Links() {
  const t = (event, extra) => () => track(event, { source: 'links', ...extra });

  return (
    <div className="bg-paper">
      {/* pt = hauteur de la barre flottante ; pb = barre d'action mobile. */}
      <div className="mx-auto w-full max-w-lg px-5 pb-[calc(66px+3rem)] pt-28 sm:px-6 lg:pb-24 lg:pt-36">
        <Reveal className="text-center">
          <h1>
            <img src="/logo-cream.svg" alt={BRAND.legalName} width="1056" height="660" className="mx-auto h-auto w-[200px]" />
          </h1>
          <p className="t-small mt-6 text-ink/70">
            Entreprise de rénovation · {BRAND.zoneLong}
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          {/* La colonne de liens vit dans une carte : c'est la lecture « link
              tree » attendue d'une bio - une seule carte, un geste par ligne,
              pas de page derrière. */}
          <div className="rounded-xl bg-stone p-5 sm:p-6">
            <GroupLabel>Votre projet</GroupLabel>
          <div className="space-y-2.5">
            <Row
              to="/devis"
              icon={QuoteIcon}
              label="Devis gratuit"
              hint={`Sans engagement · ${BRAND.promises.responseTime}`}
              onClick={t(EVENTS.QUOTE_CTA)}
              primary
            />
            <Row
              href={whatsappUrl()}
              icon={WhatsappIcon}
              label="WhatsApp"
              hint="Écrivez-nous, photos bienvenues"
              onClick={t(EVENTS.WHATSAPP_CLICK)}
            />
            {BRAND.phones.map((p) => (
              <Row
                key={p.tel}
                href={`tel:${p.tel}`}
                icon={PhoneIcon}
                label={`Appeler ${p.name}`}
                hint={p.number}
                onClick={t(EVENTS.PHONE_CLICK)}
              />
            ))}
            <Row
              href={`mailto:${BRAND.email}`}
              icon={MailIcon}
              label="Nous écrire"
              hint={EMAIL_DISPLAY}
              onClick={t(EVENTS.EMAIL_CLICK)}
            />
          </div>

          <GroupLabel>Le travail</GroupLabel>
          <div className="space-y-2.5">
            <Row to="/realisations" icon={GalleryIcon} label="Nos réalisations" hint="Chantiers livrés, photos réelles" />
            <Row to="/services" icon={PinIcon} label="Nos métiers" hint="Intérieur, extérieur, toiture, façade, piscine" />
          </div>

          <GroupLabel>Nous suivre</GroupLabel>
<ul className="grid grid-cols-3 gap-2.5">
            {NETWORKS.map(({ id, label, url, Icon }) => (
              <li key={id}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Suivre Chaudrel sur ${label}`}
                  onClick={t(EVENTS.SOCIAL_CLICK, { network: id })}
                  className="flex flex-col items-center gap-2 rounded-md border border-ink/[0.09] bg-card py-3.5 text-[13px] font-medium text-ink transition-[transform,box-shadow,border-color] duration-fast ease-soft hover:-translate-y-px hover:border-ink/20 hover:shadow-soft active:scale-[0.97]"
                >
                  <Icon width={32} height={32} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          </div>
        </Reveal>

        <Reveal delay={200} className="mt-10 text-center">
          <address className="t-small not-italic text-ink/65">
            {BRAND.address.street}, {BRAND.address.postalCode} {BRAND.address.city}
            <br />
            TVA {BRAND.vat}
          </address>
          {/* Cible de 44 px : sur une page qui ne sert qu'à toucher des liens,
              un lien texte de 15 px de haut est le seul endroit où le pouce
              rate. Le trait reste collé au mot, la zone déborde autour. */}
          <Link
            to="/"
            className="link-line mt-3 inline-flex text-[15px] font-semibold min-h-[44px] items-center px-2 text-ink"
          >
            Voir le site
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
