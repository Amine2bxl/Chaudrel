import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { Container, Figure, Section } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { PROJECTS } from '@/data/projects';
import { SERVICES, getService } from '@/data/services';
import { cn } from '@/lib/utils';

/* Mise en page de la grille : largeurs alternées par rangée (sur 12 colonnes),
   pour que la galerie se lise comme une planche, pas comme un tableau. */
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6'];

/**
 * /realisations - la galerie des chantiers, filtrable par métier. Chaque
 * fiche décrit ce que montrent ses photos. Le filtre se partage par l'URL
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
        title="Nos réalisations."
        intro="Des chantiers menés par Chaudrel : toitures, façades, châssis, abords. Chaque fiche décrit ce que montrent les photos, sans rien y ajouter."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Réalisations' }]}
      />

      <Section className="pt-10">
        <Container>
          <div
            role="group"
            aria-label="Filtrer par métier"
            className="scroll-x -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {[{ slug: 'all', title: 'Tous les chantiers' }, ...trades].map((t) => {
              const on = filter === t.slug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(t.slug)}
                  className={cn(
                    'flex-none whitespace-nowrap rounded-full px-4 py-2.5 text-[14.5px] transition-[background-color,color,box-shadow] duration-200',
                    on
                      ? 'bg-[color:var(--c-action)] text-white'
                      : 'text-ink/80 ring-1 ring-inset ring-ink/15 hover:text-ink hover:ring-ink/35'
                  )}
                >
                  {t.title}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="t-caption mt-4 text-ink/55">
            {items.length} chantier{items.length > 1 ? 's' : ''}
            {filter !== 'all' && ` · ${getService(filter)?.title}`}
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-14 lg:grid-cols-12">
            {items.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 2) * 80} className={SPANS[i % SPANS.length]}>
                <Link
                  to={`/realisations/${p.slug}`}
                  onClick={() => track(EVENTS.PROJECT_VIEW, { project: p.slug, source: 'gallery' })}
                  className="group block"
                >
                  <Figure
                    src={p.cover.src}
                    alt={p.cover.alt}
                    w={p.cover.w}
                    h={p.cover.h}
                    position={p.cover.position}
                    ratio="aspect-[4/3] lg:aspect-auto lg:h-[clamp(20rem,32vw,30rem)]"
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    priority={i < 2}
                    frameClassName="[&>img]:transition-transform [&>img]:duration-700 [&>img]:ease-soft group-hover:[&>img]:scale-[1.03]"
                  />
                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h2 className="t-h3 transition-colors group-hover:text-gold-light">{p.title}</h2>
                    <span className="t-caption text-ink/55">
                      {p.images.length} photo{p.images.length > 1 ? 's' : ''}
                      {p.location && ` · ${p.location}`}
                      {p.year && ` · ${p.year}`}
                    </span>
                  </div>
                  <p className="t-small mt-2 max-w-[60ch] text-ink/70">{p.summary}</p>
                  <p className="t-caption mt-3 text-gold-light">
                    {p.services.map((slug) => getService(slug)?.title).join(' · ')}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
