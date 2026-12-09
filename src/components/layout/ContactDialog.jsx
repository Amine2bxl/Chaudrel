import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { BRAND, EMAIL_DISPLAY, whatsappUrl } from '@/data/site';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { Row } from '@/components/layout/ContactList';
import { MailIcon, PhoneIcon, QuoteIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { NETWORKS } from '@/components/layout/SocialLinks';

/**
 * Fenêtre de contact - tout tient à l'écran, rien ne se plie.
 *
 * La carte de la page de liens, en fenêtre : un titre, les gestes (devis,
 * WhatsApp, la ligne directe, l'e-mail), les réseaux. Material UI `Dialog` :
 * focus piégé puis rendu, défilement figé, fermeture par Échap, par le fond
 * ou par une action. Habillage dans le thème (`src/lib/mui.jsx`).
 */

export default function ContactDialog() {
  const { open, source, closeDialog } = useContactDialog();

  const t = (event, extra) => () => {
    closeDialog();
    track(event, { source: `dialog:${source}`, ...extra });
  };

  return (
    <Dialog open={open} onClose={closeDialog} aria-labelledby="contact-dialog-title" scroll="body">
      {/* En-tête : un titre, une croix. Rien d'autre. */}
      <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-5">
        <h2 id="contact-dialog-title" className="t-h3">
          Nous joindre
        </h2>
        <IconButton onClick={closeDialog} aria-label="Fermer" sx={{ mr: -1 }}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 14 14"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
          </svg>
        </IconButton>
      </div>

      {/* Les gestes, sans détail : le libellé suffit. */}
      <div className="space-y-2 px-5 pb-5">
        <Row to="/devis" icon={QuoteIcon} label="Devis gratuit" onClick={t(EVENTS.QUOTE_CTA)} primary compact />
        <Row href={whatsappUrl()} icon={WhatsappIcon} label="WhatsApp" onClick={t(EVENTS.WHATSAPP_CLICK)} compact />
        {BRAND.phones.map((p) => (
          <Row
            key={p.tel}
            href={`tel:${p.tel}`}
            icon={PhoneIcon}
            label={`Appeler ${p.name}`}
            hint={p.number}
            onClick={t(EVENTS.PHONE_CLICK)}
            compact
          />
        ))}
        <Row
          href={`mailto:${BRAND.email}`}
          icon={MailIcon}
          label="Nous écrire"
          hint={EMAIL_DISPLAY}
          onClick={t(EVENTS.EMAIL_CLICK)}
          compact
        />
      </div>

      {/* Les réseaux, en tuiles couleur comme sur /liens. */}
      <ul className="grid grid-cols-3 gap-2.5 border-t border-ink/10 px-5 py-4">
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
    </Dialog>
  );
}
