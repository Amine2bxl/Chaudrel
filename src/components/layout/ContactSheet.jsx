import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, CTA, EMAIL_DISPLAY, whatsappUrl } from '@/data/site';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { Arrow } from '@/components/ui';
import { CloseIcon } from '@/components/ui/Icons';
import { MailIcon, PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

/** Une ligne de contact : pastille, libellé, détail, flèche. */
function ContactRow({ href, to, icon: Icon, label, detail, onClick, external }) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="grid h-10 w-10 flex-none place-items-center rounded-full border border-greige bg-linen text-bronze-ink"
      >
        <Icon width={17} height={17} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.9375rem] font-medium leading-snug text-ink">{label}</span>
        {detail && <span className="mt-0.5 block text-[max(12px,0.8125rem)] leading-snug text-muted">{detail}</span>}
      </span>
      <Arrow size={14} className="flex-none text-muted transition-transform duration-hover ease-out group-hover:translate-x-0.5" />
    </>
  );
  const cls = 'group flex min-h-[4rem] items-center gap-3.5 py-2';
  if (to)
    return (
      <Link to={to} onClick={onClick} className={cls}>
        {inner}
      </Link>
    );
  return (
    <a
      href={href}
      onClick={onClick}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {inner}
    </a>
  );
}

/**
 * Feuille Contact : monte du bas sur téléphone, carte centrée sur
 * ordinateur. Un <dialog> natif : focus piégé, Échap, retour du focus,
 * fond figé. Un toucher sur le voile la ferme aussi.
 */
export default function ContactSheet() {
  const { open, source, closeDialog } = useContactDialog();
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    dialog.addEventListener('close', closeDialog);
    return () => dialog.removeEventListener('close', closeDialog);
  }, [closeDialog]);

  const act = (event) => () => {
    track(event, { source: `sheet:${source}` });
    closeDialog();
  };

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="contact-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDialog();
      }}
    >
      <div className="rounded-t-bar border border-b-0 border-greige bg-card px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 shadow-raised md:rounded-frame md:border-b md:px-7 md:pb-7 md:pt-6">
        <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-9 rounded-full bg-greige md:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="contact-sheet-title" className="t-h3">
              Contact
            </h2>
            <p className="mt-1 text-[0.875rem] text-muted">Un seul interlocuteur, du devis aux clés.</p>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Fermer"
            className="press -mr-2 -mt-1 grid h-11 w-11 flex-none place-items-center rounded-full text-ink"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <Link
          to={CTA.to}
          onClick={act(EVENTS.QUOTE_CTA)}
          className="press mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-btn bg-ink text-[1rem] font-semibold text-ivory transition-colors duration-hover ease-out hover:bg-ink/85"
        >
          {CTA.label}
          <Arrow size={15} />
        </Link>
        <p className="mt-2.5 text-center text-[max(12px,0.8125rem)] text-muted">{CTA.note}</p>

        <ul className="mt-4 divide-y divide-greige border-t border-greige">
          {BRAND.founders.map((f) => (
            <li key={f.tel}>
              <ContactRow
                href={`tel:${f.tel}`}
                icon={PhoneIcon}
                label={`Appeler ${f.name}`}
                detail={f.number}
                onClick={act(EVENTS.PHONE_CLICK)}
              />
            </li>
          ))}
          <li>
            <ContactRow
              href={whatsappUrl()}
              external
              icon={WhatsappIcon}
              label="WhatsApp"
              detail="Envoyer un message et des photos"
              onClick={act(EVENTS.WHATSAPP_CLICK)}
            />
          </li>
          <li>
            <ContactRow
              href={`mailto:${BRAND.email}`}
              icon={MailIcon}
              label="E-mail"
              detail={EMAIL_DISPLAY}
              onClick={act(EVENTS.EMAIL_CLICK)}
            />
          </li>
        </ul>
      </div>
    </dialog>
  );
}
