import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { BRAND, EMAIL_DISPLAY, whatsappUrl } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { MailIcon, PhoneIcon, PinIcon, QuoteIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

/**
 * Les rangées de la carte de liens - partagées par la page `/liens`, la
 * fenêtre de contact et chaque section du site. Une seule source, pour que
 * tout garde exactement le même dessin.
 */

/** L'icône dans sa pastille ronde ; `accent` la passe en bronze clair. */
export function Chip({ icon: Icon, primary = false, compact = false, accent = false }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid flex-none place-items-center rounded-full transition-colors duration-fast',
        compact ? 'h-10 w-10' : 'h-11 w-11',
        primary ? 'bg-white/15 text-white' : 'bg-ink/[0.06] group-hover:bg-ink/10',
        !primary && (accent ? 'text-stone group-hover:text-gold-light' : 'text-ink')
      )}
    >
      <Icon width={compact ? 16 : 17} height={compact ? 16 : 17} />
    </span>
  );
}

/** Une rangée : pastille, libellé, description, chevron. Sans `to` ni `href`,
    la rangée est une simple ligne d'information (ni lien, ni chevron).
    `compact` la resserre pour les fenêtres. Pas de cadre (LOT 2) : dans un
    panneau, les rangées se séparent par un filet (`RowList`) et le survol
    éclaire la ligne ; seule la rangée principale (l'action) est pleine. */
export function Row({ to, href, icon, label, hint, onClick, primary = false, compact = false, className }) {
  const linked = Boolean(to || href);
  const inner = (
    <>
      <Chip icon={icon} primary={primary} compact={compact} />

      <span className="min-w-0 flex-1">
        <span className={cn('block text-[15px] font-medium leading-snug', primary ? 'text-white' : 'text-ink')}>{label}</span>
        {hint && (
          <span className={cn('mt-0.5 block t-small [overflow-wrap:anywhere]', primary ? 'text-white/80' : 'text-ink/70')}>{hint}</span>
        )}
      </span>

      {linked && (
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className={cn(
            'flex-none transition-transform duration-fast ease-soft group-hover:translate-x-0.5',
            primary ? 'text-white/70' : 'text-ink/60'
          )}
        >
          <path d="m6 2 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );

  const classes = cn(
    'group flex w-full items-center gap-3.5 rounded-[14px] text-left',
    linked && 'transition-[background-color,transform] duration-200 ease-soft active:scale-[0.98]',
    compact ? 'px-3 py-3' : 'px-3 py-3.5',
    primary ? 'btn-solid my-1 px-4' : linked && 'hover:bg-ink/[0.05]',
    className
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={classes}
      >
        {inner}
      </a>
    );
  }
  return <div className={classes}>{inner}</div>;
}

/** Une liste de rangées : un filet d'un pixel entre deux, jamais de cadre. */
export function RowList({ className, children }) {
  return <div className={cn('divide-y divide-ink/[0.08]', className)}>{children}</div>;
}

/** Intertitre de groupe : un mot, un filet. */
export function GroupLabel({ children }) {
  return (
    <div className="mb-4 mt-9 flex items-center gap-4 first:mt-0">
      <span className="t-label flex-none text-gold-deep">{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-ink/10" />
    </div>
  );
}

/** Une ligne directe par numéro publié : le prénom et le numéro (rôles non publiés, D-027). */
export function FounderRows({ source, className }) {
  return (
    <RowList className={className}>
      {/* Dans l'ordre des numéros : le numéro principal d'abord. */}
      {BRAND.phones.map((phone) => {
        const f = BRAND.team.find((x) => x.name === phone.name) || { name: phone.name, role: null };
        return (
          <Row
            key={phone.tel}
            href={`tel:${phone.tel}`}
            icon={PhoneIcon}
            label={f.name}
            hint={f.role ? `${f.role} · ${phone.number}` : phone.number}
            onClick={() => track(EVENTS.PHONE_CLICK, { source, line: phone.name })}
          />
        );
      })}
    </RowList>
  );
}

/* ============================================================
   Ajouts de la refonte : la même liste de contacts pour la fenêtre,
   la page /contact, la page de liens et le devis, en rangées PR #7.
   ============================================================ */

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
    whatsappUrl() && {
      id: 'whatsapp',
      href: whatsappUrl(),
      icon: WhatsappIcon,
      label: 'WhatsApp',
      hint: 'Écrivez-nous, photos comprises',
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
      label: 'Nous écrire',
      hint: EMAIL_DISPLAY,
      onClick: () => track(EVENTS.EMAIL_CLICK, { source }),
    },
  ].filter(Boolean);
}

export const addressLine = `${BRAND.address.street}, ${BRAND.address.postalCode} ${BRAND.address.city}`;

export function ContactRows({ source, items, compact = false, className }) {
  const list = items ?? contactItems(source);
  return (
    <RowList className={className}>
      {list.map(({ id, ...it }) => (
        <Row key={id} {...it} compact={compact} />
      ))}
    </RowList>
  );
}

export function AddressRow({ className }) {
  return <Row icon={PinIcon} label="Siège" hint={addressLine} className={className} />;
}
