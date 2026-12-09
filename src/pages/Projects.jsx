import { useMemo, useState } from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import PageHero from '@/components/sections/PageHero';
import ProjectGrid from '@/components/sections/ProjectGrid';
import ProjectStart from '@/components/sections/ProjectStart';
import FollowBand from '@/components/sections/FollowBand';
import { Container, Section } from '@/components/ui';
import { PROJECTS, activeCategories, projectsByCategory } from '@/data/projects';

/** /realisations : le portfolio, filtrable par nature de travaux. */
export default function Projects() {
  const [filter, setFilter] = useState('all');
  const categories = useMemo(() => activeCategories(), []);
  const items = useMemo(() => projectsByCategory(filter), [filter]);

  return (
    <>
      <PageHero title="Nos réalisations." lead="Des chantiers livrés, photographiés sur place." />

      <Section tone="cream">
        <Container>
          <div
            role="group"
            aria-label="Filtrer les réalisations"
            className="rail -mx-5 flex gap-2 scroll-px-5 px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {[{ id: 'all', label: 'Tout' }, ...categories].map((c) => {
              const on = filter === c.id;
              return (
                <ToggleButton
                  key={c.id}
                  value={c.id}
                  selected={on}
                  onChange={() => setFilter(c.id)}
                  sx={{ flex: 'none', whiteSpace: 'nowrap' }}
                >
                  {c.label}
                </ToggleButton>
              );
            })}
          </div>
          <p className="mt-4 text-[14px] tabular-nums text-ink/60" aria-live="polite">
            {items.length} sur {PROJECTS.length} réalisations
          </p>
          <ProjectGrid projects={items} className="mt-8" />
          <FollowBand source="projects" className="mt-block border-t border-ink/10 pt-block" />
        </Container>
      </Section>

      <ProjectStart source="projects" />
    </>
  );
}
