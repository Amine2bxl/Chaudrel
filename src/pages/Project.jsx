import { Link, Navigate, useParams } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import BeforeAfter from '@/components/sections/BeforeAfter';
import ProjectStart from '@/components/sections/ProjectStart';
import { ArrowIcon, Button, Container, Photo, Section } from '@/components/ui';
import { LEGACY_SLUGS, categoryLabel, getProject, projectSiblings } from '@/data/projects';
import { quoteSlugForCategories } from '@/data/quote';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export default function Project() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    // Ancienne adresse de fiche : on mène au dossier qui contient sa photo.
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/realisations/${moved}` : '/realisations'} replace />;
  }

  const { prev, next } = projectSiblings(project.slug);
  // Pas deux fois la même photo sur la page : la couverture est en tête.
  const gallery = (project.images ?? []).filter((im) => im.src !== project.cover.src);
  const quoteSlug = quoteSlugForCategories(project.categories);
  const specs = [
    ['Nature', project.type],
    ['Lieu', project.location],
    ['Livraison', project.year],
    ['Matériaux', project.materials?.join(' · ')],
  ].filter(([, v]) => v);

  return (
    <>
      <PageHero title={`${project.title}.`} lead={project.summary} image={project.cover.src} imageAlt={project.cover.alt}>
        <Button
          to={quoteSlug ? `/devis?projet=${quoteSlug}` : '/devis'}
          size="lg"
          arrow
          onClick={() => track(EVENTS.QUOTE_CTA, { source: `project_${project.slug}` })}
        >
          Un projet similaire
        </Button>
      </PageHero>

      <Section tone="stone">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="t-lead text-ink/80">{project.description}</p>
            {project.works?.length > 0 && (
              <>
                <h2 className="t-h3 mt-10 uppercase">Travaux réalisés</h2>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {project.works.map((w) => (
                    <li key={w} className="flex gap-3 text-[16px] text-ink/80">
                      <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 flex-none rounded-full bg-bronze" />
                      {w}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <dl className="border-t border-ink/20 lg:col-span-5">
            {specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/20 py-4">
                <dt className="text-[14px] font-semibold text-ink/60">{label}</dt>
                <dd className="text-[16px] text-ink/85">{value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/20 py-4">
              <dt className="text-[14px] font-semibold text-ink/60">Catégorie</dt>
              <dd className="text-[16px] text-ink/85">{project.categories.map(categoryLabel).join(', ')}</dd>
            </div>
          </dl>
        </Container>
      </Section>

      {(project.beforeAfter || gallery.length > 0) && (
        <Section>
          <Container>
            {project.beforeAfter && (
              <div className="mb-block">
                <h2 className="t-h2">Avant, après.</h2>
                <BeforeAfter
                  className="mt-10 max-w-5xl"
                  before={project.beforeAfter.before}
                  after={project.beforeAfter.after}
                  label={project.title}
                />
              </div>
            )}
            {gallery.length > 0 && (
              <>
                <h2 className="t-h2">Sur le chantier.</h2>
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
                  {gallery.map((im, i) => (
                    <Photo
                      key={im.src}
                      src={im.src}
                      alt={im.alt}
                      width={im.w}
                      height={im.h}
                      sizes={i === 0 ? '(min-width: 1320px) 1224px, 100vw' : '(min-width: 640px) 46vw, 100vw'}
                      className={cn(i === 0 ? 'aspect-[16/9] sm:col-span-2' : 'aspect-[4/5]', gallery.length === 2 && i === 1 && 'sm:col-span-2 sm:aspect-[16/9]')}
                    />
                  ))}
                </div>
              </>
            )}
          </Container>
        </Section>
      )}

      <nav aria-label="Autres réalisations" className="border-t border-ink/10 bg-paper">
        <Container className="grid sm:grid-cols-2">
          {[prev && { ...prev, dir: 'prev' }, next && { ...next, dir: 'next' }].filter(Boolean).map((p) => (
            <Link
              key={p.slug}
              to={`/realisations/${p.slug}`}
              className={cn(
                'group flex items-center gap-4 py-8 sm:py-10',
                p.dir === 'next' && 'justify-end text-right sm:col-start-2'
              )}
            >
              {p.dir === 'prev' && <ArrowIcon size={16} className="rotate-180 transition-transform duration-300 ease-soft group-hover:-translate-x-1" />}
              <span>
                <span className="block text-[14px] font-semibold text-ink/60">{p.dir === 'prev' ? 'Précédente' : 'Suivante'}</span>
                <span className="mt-1 block font-display text-[1.25rem] font-bold uppercase leading-none [font-stretch:115%] sm:text-[1.5rem]">
                  {p.title}
                </span>
              </span>
              {p.dir === 'next' && <ArrowIcon size={16} className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />}
            </Link>
          ))}
        </Container>
      </nav>

      <ProjectStart source="project_detail" />
    </>
  );
}
