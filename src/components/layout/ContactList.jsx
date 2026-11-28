import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { BRAND, EMAIL_DISPLAY, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { MailIcon, PhoneIcon, PinIcon, QuoteIcon, WhatsappIcon } from '@/components/ui/BrandIcons';
import { ArrowGlyph } from '@/components/ui';

/**
 * Les moyens de nous joindre, dans un ordre fixe : le devis en ligne, puis
 * WhatsApp, les deux lignes directes, l'e-mail, le siège. Une seule source
 * pour la fenêtre de contact, la page /contact et la page de liens.
 */
export function contactItems(source) {
  return [
    {
      id: 'quote',
      to: '/devis',
      icon: QuoteIcon,
      label: 'Demander un devis',
      hint: 'Formulaire en ligne, quelques minutes',
      primary: true,
      onClick: () => track(EVENTS.QUOTE_CTA, { source }),
    },
    {
      id: 'whatsapp',
      href: whatsappUrl(),
      icon: WhatsappIcon,
      label: 'WhatsApp',
      hint: 'Écrivez-nous, photos comprises',
      external: true,
      onClick: () => track(EVENTS.WHATSAPP_CLICK, { source }),
    },
    ...BRAND.phones.map((p) => ({
      id: `tel-${p.name}`,
      href: `tel:${p.tel}`,
      icon: PhoneIcon,
      label: `Appeler ${p.name}`,
      hint: p.number,
      onClick: () => track(EVENTS.PHONE_CLICK, { source, line: p.name }),
    })),
    {
      id: 'mail',
      href: `mailto:${BRAND.email}`,
      icon: MailIcon,
      label: 'E-mail',
      hint: EMAIL_DISPLAY,
      onClick: () => track(EVENTS.EMAIL_CLICK, { source }),
    },
  ];
}

export const addressLine = `${BRAND.address.street}, ${BRAND.address.postalCode} ${BRAND.address.city}`;

/** Une ligne de contact : icône, libellé, précision, flèche. Séparées par des filets. */
export function ContactRow({ to, href, icon: Icon, label, hint, primary, external, onClick, className }) {
  const inner = (
    <>
      <span
        className={cn(
          'grid h-10 w-10 flex-none place-items-center rounded-full',
          primary ? 'bg-[color:var(--c-action)] text-white' : 'bg-ink/[0.07] text-gold-light'
        )}
      >
        <Icon width={18} height={18} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-medium leading-snug text-ink">{label}</span>
        {hint && <span className="t-small block truncate text-ink/60 t-num">{hint}</span>}
      </span>
      <ArrowGlyph className="text-ink/40 transition-[transform,color] duration-300 ease-soft group-hover:translate-x-1 group-hover:text-gold-light" />
    </>
  );
  const classes = cn('group flex items-center gap-4 py-3.5', className);
  if (to)
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {inner}
      </Link>
    );
  return (
    <a
      href={href}
      onClick={onClick}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {inner}
    </a>
  );
}

export function ContactRows({ source, items, className }) {
  const list = items ?? contactItems(source);
  return (
    <ul className={cn('divide-y divide-ink/10 border-y border-ink/10', className)}>
      {list.map(({ id, ...it }) => (
        <li key={id}>
          <ContactRow {...it} />
        </li>
      ))}
    </ul>
  );
}

export function AddressRow({ className }) {
  return (
    <p className={cn('flex items-start gap-3 t-small text-ink/70', className)}>
      <PinIcon width={16} height={16} aria-hidden="true" className="mt-1 flex-none text-gold-light" />
      <span>
        Siège : {addressLine}
      </span>
    </p>
  );
}

/* shortcut: anciennes briques gardées le temps de recomposer les pages ;
   à supprimer avec elles. */
export function Chip({ icon: Icon }) {
  return (
    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-ink/[0.07] text-gold-light">
      {Icon && <Icon width={18} height={18} size={18} aria-hidden="true" />}
    </span>
  );
}
export function Row({ to, href, icon, label, hint, onClick, className }) {
  return <ContactRow to={to} href={href} icon={icon} label={label} hint={hint} onClick={onClick} className={className} />;
}
export function GroupLabel({ children }) {
  return <p className="t-label mb-3 text-ink/60">{children}</p>;
}
export function FounderRows({ source, className }) {
  return <ContactRows source={source} items={contactItems(source).filter((i) => i.id.startsWith('tel-'))} className={className} />;
}
