import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import CTASection from '@/components/sections/CTASection';
import ProjectCard from '@/components/ui/ProjectCard';
import { Container, PageHeader } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { PROJECTS, isPortrait, landscapeOf, projectsByDomain } from '@/data/projects';
import { DOMAINS } from '@/data/services';
import { cn } from '@/lib/utils';

const PARAM = 'domaine';
const HALF = '(min-width: 1024px) 46vw, 100vw';

/** Les filtres : Tout, puis chaque domaine qui a au moins un chantier publié. */
const FILTERS = [
  { id: 'all', label: 'Tout', count: PROJECTS.length },
  ...DOMAINS.map((d) => ({ id: d.id, label: d.title, count: projectsByDomain(d.id).length })).filter((f) => f.count > 0),
];

/**
 * Rythme « un grand, deux petits », répété. Le grand cadre revient à un
 * chantier dont la couverture est en hauteur (elle y tient sans être
 * rognée) ; les petits prennent d'abord les chantiers photographiés en
 * largeur. Un reste de deux chantiers se partage la rangée à parts égales.
 */
function arrange(list) {
  let rest = [...list];
  const groups = [];
  while (rest.length) {
    const big = rest.find(isPortrait) ?? rest[0];
    rest = rest.filter((p) => p !== big);
    const small = [...rest.filter((p) => !isPortrait(p)), ...rest.filter(isPortrait)].slice(0, 2);
    rest = rest.filter((p) => !small.includes(p));
    groups.push(small.length === 1 ? { pair: [big, small[0]] } : { big, small });
  }
  return groups;
}

/**
 * /realisations : les vrais chantiers, filtrés par domaine.
 *
 * Le filtre s'écrit dans l'adresse (`?domaine=enveloppe`) sans passer par le
 * routeur : on peut partager ou rouvrir une sélection, et le changer ne
 * remonte pas la page.
 */
export default function Projects() {
  const { pathname, search } = useLocation();
  const [filter, setFilter] = useState(() => {
    const wanted = new URLSearchParams(search).get(PARAM);
    return FILTERS.some((f) => f.id === wanted) ? wanted : 'all';
  });
  const groups = useMemo(() => arrange(projectsByDomain(filter)), [filter]);
  const count = FILTERS.find((f) => f.id === filter)?.count ?? 0;

  const choose = (id) => {
    setFilter(id);
    const url = id === 'all' ? pathname : `${pathname}?${PARAM}=${id}`;
    window.history.replaceState(window.history.state, '', url);
  };

  return (
    <>
      <PageHeader title="Réalisations" className="pb-10 lg:pb-12">
        <Reveal as="p" delay={40} className="t-lead mt-6 max-w-[40ch] text-muted">
          Des chantiers réels, photographiés sur place et regroupés par nature de travaux.
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-greige pb-6">
          <div role="group" aria-label="Filtrer par domaine" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const on = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(f.id)}
                  className={cn(
                    'press inline-flex h-11 items-center gap-2.5 rounded-full border px-5 text-[0.875rem] font-medium transition-colors duration-hover ease-out',
                    on ? 'border-bronze bg-bronze text-charcoal' : 'border-greige bg-card/60 text-ink hover:border-ink/40'
                  )}
                >
                  {f.label}
                  <span className={cn('text-[0.75rem] tabular-nums', on ? 'text-charcoal/70' : 'text-muted')}>{f.count}</span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" aria-atomic="true" className="t-caps text-muted">
            {count} {count > 1 ? 'chantiers' : 'chantier'}
          </p>
        </div>
      </PageHeader>

      <section aria-label="Chantiers" className="pb-section">
        <Container>
          <div key={filter} className="space-y-12 lg:space-y-16">
            {groups.map((g, gi) =>
              g.pair ? (
                <div key={g.pair[0].slug} className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
                  {g.pair.map((p, i) => (
                    <Reveal key={p.slug} delay={i * 40} className="flex">
                      <ProjectCard
                        project={p}
                        image={landscapeOf(p)}
                        ratio="aspect-[4/3]"
                        sizes={HALF}
                        headingLevel="h2"
                        className="w-full"
                      />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <div key={g.big.slug} className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
                  <Reveal className={cn('flex', gi % 2 === 1 && 'lg:order-last')}>
                    <ProjectCard
                      project={g.big}
                      ratio={isPortrait(g.big) ? 'aspect-[4/5] lg:aspect-square' : 'aspect-[4/3] lg:aspect-square'}
                      sizes={HALF}
                      headingLevel="h2"
                      className="w-full"
                    />
                  </Reveal>
                  {g.small.length > 0 && (
                    <div className="grid gap-y-12 lg:grid-rows-2 lg:gap-y-8">
                      {g.small.map((p, i) => (
                        <Reveal key={p.slug} delay={(i + 1) * 40} className="flex">
                          <ProjectCard
                            project={p}
                            image={landscapeOf(p)}
                            ratio="aspect-[4/3]"
                            fill
                            sizes={HALF}
                            headingLevel="h2"
                            className="w-full"
                          />
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </Container>
      </section>

      <CTASection source="projects" />
    </>
  );
}
