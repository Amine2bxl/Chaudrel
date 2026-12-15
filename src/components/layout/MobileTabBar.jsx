import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useContactDialog } from '@/lib/contactDialog';
import { cn } from '@/lib/utils';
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
      <ul className="grid h-16 grid-cols-4 rounded-bar border border-greige bg-card/[0.92] p-1 shadow-raised backdrop-blur-md">
        {TABS.map((tab) => (
          <li key={tab.to}>
            <NavLink to={tab.to} end={tab.end} className={TAB_CLASS} tabIndex={typing ? -1 : undefined}>
              {({ isActive }) => <TabFace icon={tab.icon} label={tab.label} active={isActive} />}
            </NavLink>
          </li>
        ))}
        <li>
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
