import { BRAND } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { FacebookIcon, InstagramIcon, TiktokIcon, YoutubeIcon } from '@/components/ui/BrandIcons';

/**
 * Comptes Chaudrel. Glyphes en `currentColor` : ils prennent la teinte du
 * contexte. Seuls les comptes vérifiés (site.js) s'affichent.
 */
const NETWORKS = [
  { id: 'instagram', label: 'Instagram', url: BRAND.socials.instagram, Icon: InstagramIcon },
  { id: 'tiktok', label: 'TikTok', url: BRAND.socials.tiktok, Icon: TiktokIcon },
  { id: 'facebook', label: 'Facebook', url: BRAND.socials.facebook, Icon: FacebookIcon },
  { id: 'youtube', label: 'YouTube', url: BRAND.socials.youtube, Icon: YoutubeIcon },
];

export default function SocialLinks({ tone = 'ink', source = 'footer', className }) {
  const light = tone === 'light';
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {NETWORKS.filter((n) => n.url).map(({ id, label, url, Icon }) => (
        <li key={id}>
          <a
            href={url}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(EVENTS.SOCIAL_CLICK, { network: id, source })}
            className={cn(
              'press grid h-11 w-11 place-items-center rounded-full border transition-colors duration-hover ease-out',
              light
                ? 'border-ivory/20 text-ivory/75 hover:border-ivory/50 hover:text-ivory'
                : 'border-greige text-ink/75 hover:border-ink/40 hover:text-ink'
            )}
          >
            <Icon width={17} height={17} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
