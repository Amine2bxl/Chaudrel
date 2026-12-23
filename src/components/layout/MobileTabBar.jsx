import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CTA } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { useContactDialog } from '@/lib/contactDialog';
import { cn } from '@/lib/utils';
import { QuoteIcon } from '@/components/ui/BrandIcons';
import { TabContactIcon, TabHomeIcon, TabProjectsIcon, TabSkillsIcon } from '@/components/ui/Icons';

const TABS = [
  { label: 'Accueil', to: '/', icon: TabHomeIcon, end: true },
  // Même ordre que la barre du haut ; « Métiers » seul faute de place.
  { label: 'Métiers', to: '/services', icon: TabSkillsIcon },
  { label: 'Réalisations', to: '/realisations', icon: TabProjectsIcon },
];

const FIELD = 'input, textarea, select, [contenteditable="true"]';

function TabFace({ icon: Icon, label, active }) {
  return (
    <>
      <Icon active={active} size={24} />
      <span className={cn('text-[0.6875rem] leading-none', active ? 'font-semibold text-ink' : 'font-medium text-muted')}>
        {label}
      </span>
      <span
        aria-hidden="true"
        className={cn('h-1 w-1 rounded-full', active ? 'bg-bronze-deep' : 'bg-transparent')}
      />
    </>
  );
}

const TAB_CLASS =
  'press flex h-full w-full flex-col items-center justify-center gap-[0.3125rem] rounded-[1.125rem] pt-1.5 text-ink';

/**
 * Barre d'onglets du téléphone : flottante, à 12 px des bords, au-dessus de
 * la zone sûre. Elle s'efface quand un champ de formulaire a le focus, pour
 * laisser la place au clavier.
 */
export default function MobileTabBar() {
  const { open, openDialog } = useContactDialog();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const onFocusIn = (e) => setTyping(Boolean(e.target.closest?.(FIELD)));
    const onFocusOut = () => setTyping(false);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <nav
      aria-label="Navigation rapide"
      data-hidden={typing}
      className="tabbar fixed inset-x-3 z-40 lg:hidden"
      style={{ bottom: 'calc(12px + env(safe-area-inset-bottom))' }}
    >
      <ul className="grid h-16 grid-cols-5 rounded-bar border border-greige bg-card p-1 shadow-raised">
        {TABS.map((tab, i) => (
          <li key={tab.to} className={i === 2 ? 'order-3' : undefined}>
            <NavLink to={tab.to} end={tab.end} className={TAB_CLASS} tabIndex={typing ? -1 : undefined}>
              {({ isActive }) => <TabFace icon={tab.icon} label={tab.label} active={isActive} />}
            </NavLink>
          </li>
        ))}
        {/* Le devis au milieu, sous le pouce, sur toutes les pages (D-055). */}
        <li className="order-2 p-0.5">
          <Link
            to={CTA.to}
            onClick={() => track(EVENTS.QUOTE_CTA, { source: 'tabbar' })}
            className="press btn-bronze flex h-full w-full flex-col items-center justify-center gap-1 rounded-[1rem]"
            tabIndex={typing ? -1 : undefined}
          >
            <QuoteIcon width={20} height={20} />
            <span className="text-[0.6875rem] font-semibold leading-none">Devis</span>
          </Link>
        </li>
        <li className="order-4">
          <button
            type="button"
            onClick={() => openDialog('tabbar')}
            aria-haspopup="dialog"
            aria-expanded={open}
            className={TAB_CLASS}
            tabIndex={typing ? -1 : undefined}
          >
            <TabFace icon={TabContactIcon} label="Contact" active={open} />
          </button>
        </li>
      </ul>
    </nav>
  );
}
