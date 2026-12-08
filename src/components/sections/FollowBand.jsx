import { NETWORKS } from '@/components/layout/SocialLinks';
import { ArrowIcon } from '@/components/ui';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/**
 * « Suivez nos chantiers » : un titre court et une carte par réseau (icône
 * officielle, nom, pseudo, « Suivre »). Posée sous les reels, là où l'envie
 * d'en voir plus naît. Les cartes prennent la surface du ton de la section.
 */
export default function FollowBand({ source, className }) {
  return (
    <div className={cn('grid gap-6', className)}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <h3 className="font-display text-[1.75rem] leading-[1.15] sm:text-[2rem]">Suivez nos chantiers.</h3>
        <p className="t-body text-ink/70">Les chantiers en cours, en photos et en vidéo.</p>
      </div>
      <ul className="grid gap-3 lg:grid-cols-3">
        {NETWORKS.map(({ id, label, url, handle, Icon }) => (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Suivre Chaudrel sur ${label} (${handle})`}
              onClick={() => track(EVENTS.SOCIAL_CLICK, { network: id, source })}
              className={cn(
                'group flex h-full items-center gap-4 rounded-xl bg-card p-4 pr-5 shadow-soft ring-1 ring-inset ring-ink/[0.06]',
                'transition-[transform,box-shadow] duration-200 ease-soft hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98]',
              )}
            >
              <Icon width={44} height={44} className="flex-none" />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold leading-snug">{label}</span>
                <span className="block truncate text-[13px] text-ink/65">{handle}</span>
              </span>
              <span className="flex flex-none items-center gap-1.5 text-[13px] font-semibold text-bronze-deep">
                Suivre
                <ArrowIcon
                  size={12}
                  className="transition-transform duration-300 ease-soft group-hover:translate-x-0.5"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
