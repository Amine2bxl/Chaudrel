import { BRAND } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { FacebookIcon, InstagramIcon, TiktokIcon } from '@/components/ui/BrandIcons';

/** Comptes vérifiés (novembre 2026), glyphes en `currentColor`. */
const NETWORKS = [
  { id: 'instagram', label: 'Instagram', url: BRAND.socials.instagram, Icon: InstagramIcon },
  { id: 'tiktok', label: 'TikTok', url: BRAND.socials.tiktok, Icon: TiktokIcon },
  { id: 'facebook', label: 'Facebook', url: BRAND.socials.facebook, Icon: FacebookIcon },
];

export default function SocialLinks({ source = 'footer', className }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {NETWORKS.filter((n) => n.url).map(({ id, label, url, Icon }) => (
        <li key={id}>
          <a
            href={url}
            aria-label={`${label} (nouvel onglet)`}
            title={label}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(EVENTS.SOCIAL_CLICK, { network: id, source })}
            className="grid h-10 w-10 place-items-center rounded-full text-ink/70 ring-1 ring-inset ring-ink/15 transition-[color,box-shadow,background-color] duration-fast ease-soft hover:bg-ink/5 hover:text-ink hover:ring-ink/35"
          >
            <Icon width={17} height={17} />
          </a>
        </li>
      ))}
    </ul>
  );
}
