import { useMemo, useState } from 'react';
import PageHero from '@/components/sections/PageHero';
import ProjectGrid from '@/components/sections/ProjectGrid';
import ProjectStart from '@/components/sections/ProjectStart';
import { Button, Container, Section } from '@/components/ui';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import { BRAND } from '@/data/site';
import { PROJECTS, activeCategories, projectsByCategory } from '@/data/projects';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/** /realisations : le portfolio, filtrable par nature de travaux. */
export default function Projects() {
  const [filter, setFilter] = useState('all');
  const categories = useMemo(() => activeCategories(), []);
  const items = useMemo(() => projectsByCategory(filter), [filter]);

  return (
    <>
      <PageHero title="Nos réalisations." lead="Des chantiers livrés, photographiés sur place. Les vidéos de chantier sont sur Instagram.">
        <Button
          href={BRAND.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="lg"
          icon={InstagramIcon}
          onClick={() => track(EVENTS.SOCIAL_CLICK, { network: 'instagram', source: 'projects' })}
        >
          Suivre sur Instagram
        </Button>
      </PageHero>

      <Section className="pt-0">
        <Container>
          <div role="group" aria-label="Filtrer les réalisations" className="rail -mx-5 flex gap-2 scroll-px-5 px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {[{ id: 'all', label: 'Tout' }, ...categories].map((c) => {
              const on = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c.id)}
                  className={cn(
                    'h-11 flex-none whitespace-nowrap rounded-md border px-4 text-[15px] font-semibold transition-[background-color,border-color,color,transform] duration-200 ease-soft active:scale-[0.97]',
                    on ? 'border-ink bg-ink text-paper' : 'border-ink/15 text-ink/75 hover:border-ink/40 hover:text-ink'
                  )}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-[14px] tabular-nums text-ink/60" aria-live="polite">
            {items.length} sur {PROJECTS.length} réalisations
          </p>
          <ProjectGrid projects={items} className="mt-8" />
        </Container>
      </Section>

      <ProjectStart source="projects" />
    </>
  );
}
