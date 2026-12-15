import { Link } from 'react-router-dom';
import { BRAND, CTA, EMAIL_DISPLAY, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import Reveal from '@/lib/reveal';
import { Arrow, Button } from '@/components/ui';
import {
  FacebookIcon,
  GalleryIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TiktokIcon,
  WhatsappIcon,
  YoutubeIcon,
} from '@/components/ui/BrandIcons';

/**
 * Page de liens - la destination des bios Instagram, TikTok et Facebook.
 *
 * Pensée pour un pouce : d'abord ce qui amène un chantier (devis, WhatsApp,
 * appel, e-mail), ensuite ce qui rassure (réalisations, métiers), enfin les
 * réseaux. Des rangées entre filets, sans carte autour.
 */

/* Une clé absente de BRAND.socials disparaît au lieu de laisser un trou. */
const SOCIALS = [
  { key: 'instagram', label: 'Instagram', icon: InstagramIcon },
  { key: 'tiktok', label: 'TikTok', icon: TiktokIcon },
  { key: 'facebook', label: 'Facebook', icon: FacebookIcon },
  { key: 'youtube', label: 'YouTube', icon: YoutubeIcon },
];

function Row({ to, href, icon: Icon, label, hint, onClick }) {
  const inner = (
    <>
      <span aria-hidden="true" className="grid h-11 w-11 flex-none place-items-center rounded-full border border-ink/15 text-bronze-ink">
        <Icon width={17} height={17} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[1rem] font-medium leading-snug">{label}</span>
        {hint && <span className="mt-0.5 block text-[0.875rem] text-muted">{hint}</span>}
      </span>
      <Arrow size={14} className="flex-none text-muted transition-transform duration-hover ease-out group-hover:translate-x-0.5" />
    </>
  );
  const cls = 'press group flex min-h-[4.5rem] items-center gap-4 py-2';
  if (to)
    return (
      <Link to={to} onClick={onClick} className={cls}>
        {inner}
      </Link>
    );
  const external = href.startsWith('http');
  return (
    <a href={href} onClick={onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {inner}
    </a>
  );
}

export default function Links() {
  const t = (event, extra) => () => track(event, { source: 'links', ...extra });
  const phone = BRAND.phones[0];

  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(60%_100%_at_50%_0%,rgb(var(--c-bronze-rgb)/0.16),transparent_70%)]"
      />
      <div className="mx-auto w-full max-w-lg px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-28 sm:px-6 lg:pb-24 lg:pt-36">
        <Reveal className="text-center">
          <h1>
            <img src="/logo-cream.svg" alt={BRAND.legalName} width="1056" height="660" className="mx-auto h-auto w-[11rem]" />
          </h1>
          <p className="mt-6 text-[0.9375rem] text-muted">Entreprise de rénovation · {BRAND.zoneLong}</p>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <Button to={CTA.to} size="lg" arrow className="w-full justify-between" onClick={t(EVENTS.QUOTE_CTA)}>
            {CTA.label}
          </Button>
          <p className="mt-3 text-center text-[max(12px,0.8125rem)] text-muted">{CTA.note}</p>

          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            <li>
              <Row href={whatsappUrl()} icon={WhatsappIcon} label="WhatsApp" hint="Écrivez-nous, photos bienvenues" onClick={t(EVENTS.WHATSAPP_CLICK)} />
            </li>
            <li>
              <Row href={`tel:${phone.tel}`} icon={PhoneIcon} label={`Appeler ${phone.name}`} hint={phone.number} onClick={t(EVENTS.PHONE_CLICK)} />
            </li>
            <li>
              <Row href={`mailto:${BRAND.email}`} icon={MailIcon} label="Nous écrire" hint={EMAIL_DISPLAY} onClick={t(EVENTS.EMAIL_CLICK)} />
            </li>
            <li>
              <Row to="/realisations" icon={GalleryIcon} label="Nos réalisations" hint="Chantiers livrés, photos réelles" />
            </li>
            <li>
              <Row to="/services" icon={PinIcon} label="Nos métiers" hint="Intérieur, enveloppe, extérieur" />
            </li>
          </ul>

          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {SOCIALS.map(({ key, label, icon: Icon }) =>
              BRAND.socials[key] ? (
                <li key={key}>
                  <a
                    href={BRAND.socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    onClick={t(EVENTS.SOCIAL_CLICK, { network: key })}
                    className="press grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink/75 transition-colors duration-hover ease-out hover:border-ink/50 hover:text-bronze-ink"
                  >
                    <Icon width="19" height="19" />
                  </a>
                </li>
              ) : null
            )}
          </ul>
        </Reveal>

        <Reveal delay={160} className="mt-10 text-center">
          <address className="text-[0.875rem] not-italic text-muted">
            {BRAND.address.street}, {BRAND.address.postalCode} {BRAND.address.city}
            <br />
            TVA {BRAND.vat}
          </address>
          <Link to="/" className="mt-3 inline-flex min-h-11 items-center px-2 text-[0.9375rem]">
            <span className="link-line">Voir le site</span>
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
