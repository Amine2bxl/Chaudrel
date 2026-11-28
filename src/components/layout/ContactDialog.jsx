import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useContactDialog } from '@/lib/contactDialog';
import { EVENTS, track } from '@/lib/analytics';
import { AddressRow, ContactRows } from '@/components/layout/ContactList';
import SocialLinks from '@/components/layout/SocialLinks';

/**
 * Fenêtre « Nous joindre » : le choix entre le devis, WhatsApp et les deux
 * lignes directes, à portée de pouce (DD-11). `<dialog>` natif : focus
 * enfermé, Échap et fond inerte fournis par le navigateur. Feuille en bas
 * de l'écran sur mobile, centrée au-delà.
 */
export default function ContactDialog() {
  const { open, source, closeDialog } = useContactDialog();
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      track(EVENTS.CONTACT_OPEN, { source });
    }
    if (!open && d.open) d.close();
  }, [open, source]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="contact-title"
      onClose={closeDialog}
      onClick={(e) => e.target === e.currentTarget && closeDialog()}
    >
      <div className="px-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-6 sm:px-8 sm:pb-8 sm:pt-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id="contact-title" className="t-h3">
            Nous joindre
          </h2>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Fermer"
            className="-mr-2 -mt-1 grid h-10 w-10 place-items-center rounded-full text-ink/70 transition-colors hover:bg-ink/10 hover:text-ink"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <ContactRows source={`dialog_${source}`} className="mt-5" />
        <AddressRow className="mt-5" />
        <div className="mt-6 flex items-center justify-between gap-4">
          <SocialLinks source="dialog" />
          <Link to="/contact" onClick={closeDialog} className="t-small link-under text-ink/75">
            Page contact
          </Link>
        </div>
      </div>
    </dialog>
  );
}
