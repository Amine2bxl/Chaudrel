import { NETWORKS } from '@/components/layout/SocialLinks';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/**
 * « Suivez nos chantiers » : une ligne. Le nom de chaque réseau et le pseudo,
 * en toutes lettres. Posée sous les reels, là où l'envie d'en voir plus naît.
 */
export default function FollowBand({ source, className }) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8', className)}>
      <p className="font-display text-[1.375rem] leading-[1.2]">Suivez nos chantiers.</p>
      <ul className="flex flex-wrap gap-x-7 gap-y-1">
        {NETWORKS.map(({ id, label, url, handle }) => (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Suivre Chaudrel sur ${label} (${handle})`}
              onClick={() => track(EVENTS.SOCIAL_CLICK, { network: id, source })}
              className="group inline-flex h-11 items-baseline gap-2 text-[15px]"
            >
              <span className="link-line font-semibold">{label}</span>
              <span className="text-ink/55">{handle}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
