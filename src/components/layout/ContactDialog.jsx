import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from '@/lib/motion';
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
 * WhatsApp, la ligne directe, l'e-mail), les réseaux. Sans description sous
 * les libellés : tout tient à l'écran d'un coup d'œil. Le fond se fige et se voile
 * à l'ouverture ; fermeture par Échap, par le fond, ou par une action.
 */

export default function ContactDialog() {
  const { open, source, closeDialog } = useContactDialog();
  const panelRef = useRef(null);
  const restoreRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    restoreRef.current = document.activeElement;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    const panel = panelRef.current;
    panel?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeDialog();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const focusables = panel.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      body.style.overflow = prevOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, closeDialog]);

  const t = (event, extra) => () => {
    closeDialog();
    track(event, { source: `dialog:${source}`, ...extra });
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.button
            type="button"
            aria-label="Fermer"
            onClick={closeDialog}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6, transition: { duration: 0.18, ease: EASE } }}
            transition={{ duration: 0.26, ease: EASE }}
            className="relative max-h-[calc(100svh-2rem)] w-full max-w-sm overflow-y-auto rounded-lg bg-paper shadow-lift outline-none"
          >
            {/* En-tête : un titre, une croix. Rien d'autre. */}
            <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-5">
              <h2 id="contact-dialog-title" className="t-h3">
                Nous joindre
              </h2>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Fermer"
                className="-mr-1 grid h-10 w-10 flex-none place-items-center rounded-md text-ink/70 transition-colors duration-fast hover:bg-ink/5 hover:text-ink"
              >
                <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
                </svg>
              </button>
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
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
}