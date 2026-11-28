import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import House3D from '@/components/sections/House3D';
import { Container, Panel, Section, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { PROJECTS } from '@/data/projects';
import { SERVICES, getService } from '@/data/services';
import { cn } from '@/lib/utils';

/**
 * /realisations - un chantier par carte de verre, comme la PR #7 : la vraie
 * photo et la maquette qui montre où l'on a travaillé, côte à côte. Le filtre
 * est celui de la refonte (par métier) et se partage par l'URL
 * (`?metier=toiture`).
 */
export default function Projects() {
  const [filter, setFilter] = useState('all');
  const trades = useMemo(() => SERVICES.filter((s) => PROJECTS.some((p) => p.services.includes(s.slug))), []);
  const items = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.services.includes(filter));

  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get('metier');
    if (m && trades.some((t) => t.slug === m)) setFilter(m);
  }, [trades]);

  const choose = (slug) => {
    setFilter(slug);
    track(EVENTS.PROJECT_FILTER, { service: slug });
    const url = slug === 'all' ? window.location.pathname : `?metier=${slug}`;
    window.history.replaceState(window.history.state, '', url);
  };

  return (
    <>
      <PageHeader
        title="Des chantiers réels, pas des images d’archives."
        intro="Toitures, façades, châssis, abords. Chaque fiche décrit ce que montrent les photos, sans rien y ajouter."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Réalisations' }]}
      />

      <Section className="pb-0 pt-10 md:pb-0 lg:pb-0 lg:pt-14">
        <Container>
          <div
            role="group"
            aria-label="Filtrer par métier"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-b border-ink/[0.09] pb-6"
          >
            {[{ slug: 'all', title: 'Tout' }, ...trades].map((t) => {
              const on = filter === t.slug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(t.slug)}
                  className={cn(
                    'tap t-label relative pb-1 transition-colors duration-fast',
                    on ? 'text-ink' : 'text-ink/65 hover:text-ink'
                  )}
                >
                  {t.title}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-gold transition-opacity duration-fast',
                      on ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="t-small mt-4 text-center text-ink/60">
            {items.length} chantier{items.length > 1 ? 's' : ''}
            {filter !== 'all' && ` · ${getService(filter)?.title}`}
          </p>
        </Container>
      </Section>

      <section className="py-section">
        <Container className="space-y-8 lg:space-y-12">
          {items.map((p, i) => {
            const to = `/realisations/${p.slug}`;
            const view = () => track(EVENTS.PROJECT_VIEW, { project: p.slug, source: 'list' });
            return (
              <Reveal as="article" key={p.slug}>
                <Panel pad="p-3 sm:p-4" className="grid gap-x-4 lg:grid-cols-2">
                  {/* Deux cases égales : la vraie photo, la maquette qui montre où l'on a travaillé. */}
                  <Link
                    to={to}
                    onClick={view}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group block aspect-[4/3] overflow-hidden rounded-[20px] bg-sand"
                  >
                    <img
                      {...imageAttrs(p.cover.src, '(min-width: 1024px) 46vw, 100vw')}
                      alt=""
                      width={p.cover.w}
                      height={p.cover.h}
                      loading={i < 1 ? 'eager' : 'lazy'}
                      decoding="async"
                      style={p.cover.position ? { objectPosition: p.cover.position } : undefined}
                      className="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
                    />
                  </Link>
                  <House3D works={p.works} className="mt-3 sm:mt-4 lg:mt-0" />
                  {/* Sous chaque case, sa légende : le chantier à gauche, les travaux à droite. */}
                  <div className="px-2 pb-2 pt-7 sm:px-4 sm:pb-4">
                    <p className="t-label text-gold-light">
                      {[p.type, p.location, p.year, `${p.images.length} photo${p.images.length > 1 ? 's' : ''}`]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                    <h2 className="mt-3 font-display text-[1.9rem] leading-tight text-ink sm:text-[2.25rem]">
                      <Link to={to} onClick={view} className="link-line">
                        {p.title}
                      </Link>
                    </h2>
                    <p className="t-body measure mt-4 text-ink/75">{p.summary}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-7 px-2 pb-3 sm:px-4 sm:pb-5 lg:pt-7">
                    <ul aria-label="Travaux réalisés" className="flex flex-wrap gap-1.5">
                      {p.works.map((w) => (
                        <li
                          key={w}
                          className="t-small rounded-full border border-ink/[0.09] bg-shell px-3 py-1 text-ink/80"
                        >
                          {w}
                        </li>
                      ))}
                    </ul>
                    <TextLink to={to} onClick={view} className="self-start">
                      Voir le chantier
                    </TextLink>
                  </div>
                </Panel>
              </Reveal>
            );
          })}
        </Container>
      </section>
    </>
  );
}
