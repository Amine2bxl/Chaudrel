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

/** Les icônes seules, en couleurs officielles, cible de 44 px. */
export default function SocialLinks({ source = 'footer', className }) {
  return (
    <ul className={cn('flex items-center gap-1', className)}>
      {NETWORKS.map(({ id, label, url, Icon }) => (
        <li key={id}>
          <a
            href={url}
            aria-label={`${label} : suivre Chaudrel`}
            title={label}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(EVENTS.SOCIAL_CLICK, { network: id, source })}
            className="grid h-11 w-11 place-items-center rounded-full transition-[transform,background-color] duration-fast ease-soft hover:-translate-y-px hover:bg-white/10 active:scale-[0.94]"
          >
            <Icon width={26} height={26} />
          </a>
        </li>
      ))}
    </ul>
  );
}
