import { BRAND } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { FacebookColorIcon, InstagramColorIcon, TiktokColorIcon } from '@/components/ui/BrandIcons';

/** Le dernier segment de l'adresse du profil, en @pseudo. */
const handle = (url) => `@${url.split('/').filter(Boolean).pop().replace(/^@/, '')}`;

/**
 * Les comptes Chaudrel, dans l'ordre où on les suit : Instagram, TikTok,
 * Facebook. Une seule liste pour le site (pied de page, bande « Suivez nos
 * chantiers », réalisations). Un compte absent de `BRAND.socials` disparaît.
 */
export const NETWORKS = [
  { id: 'instagram', label: 'Instagram', url: BRAND.socials.instagram, Icon: InstagramColorIcon },
  { id: 'tiktok', label: 'TikTok', url: BRAND.socials.tiktok, Icon: TiktokColorIcon },
  { id: 'facebook', label: 'Facebook', url: BRAND.socials.facebook, Icon: FacebookColorIcon },
]
  .filter((n) => n.url)
  .map((n) => ({ ...n, handle: n.id === 'facebook' ? BRAND.legalName : handle(n.url) }));

/** Les comptes en toutes lettres, soulignés au survol, cible de 44 px. */
export default function SocialLinks({ source = 'footer', className }) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-5', className)}>
      {NETWORKS.map(({ id, label, url }) => (
        <li key={id}>
          <a
            href={url}
            aria-label={`${label} : suivre Chaudrel`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(EVENTS.SOCIAL_CLICK, { network: id, source })}
            className="inline-flex h-11 items-center text-[14px] font-medium"
          >
            <span className="link-line">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
