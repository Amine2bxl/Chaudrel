import { Link } from 'react-router-dom';
import { BRAND } from '@/data/site';
import { ContactRows, contactItems } from '@/components/layout/ContactList';
import SocialLinks from '@/components/layout/SocialLinks';
import { ArrowGlyph } from '@/components/ui';

/**
 * /liens - destination des bios Instagram, TikTok et Facebook (noindex).
 * Une colonne pour un pouce : d'abord ce qui amène un projet (devis,
 * WhatsApp, téléphone), ensuite ce qui rassure (réalisations, métiers).
 */
const MORE = [
  { to: '/realisations', label: 'Nos réalisations' },
  { to: '/services', label: 'Nos six métiers' },
  { to: '/methode', label: 'Notre méthode' },
  { to: '/conseils', label: 'Conseils' },
];

export default function Links() {
  return (
    <div className="mx-auto w-full max-w-md px-5 pb-16 pt-[calc(var(--nav-h)+3rem)]">
      <h1 className="text-center">
        <img src="/logo-cream.svg" alt={BRAND.legalName} width="1056" height="660" className="mx-auto h-auto w-[180px]" />
      </h1>
      <p className="t-small mt-5 text-center text-ink/70">Entreprise de rénovation · Schaerbeek, toute la Belgique</p>
      <ContactRows source="links" items={contactItems('links').filter((i) => i.id !== 'mail')} className="mt-10" />
      <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
        {MORE.map((m) => (
          <li key={m.to}>
            <Link
              to={m.to}
              className="group flex items-center justify-between py-4 text-[16px] font-medium"
            >
              {m.label}
              <ArrowGlyph className="text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-gold-light" />
            </Link>
          </li>
        ))}
      </ul>
      <SocialLinks source="links" className="mt-10 justify-center" />
    </div>
  );
}
