import { Link, Navigate, useParams } from 'react-router-dom';
import BeforeAfter from '@/components/sections/BeforeAfter';
import DetailHeader from '@/components/sections/DetailHeader';
import CTASection from '@/components/sections/CTASection';
import { Container, Pills } from '@/components/ui';
import ProjectCard from '@/components/ui/ProjectCard';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { LEGACY_SLUGS, getProject, landscapeOf, projectSiblings } from '@/data/projects';
import { domainLabel, getService } from '@/data/services';
import { cn } from '@/lib/utils';

/**
 * Galerie : une vue large, puis deux côte à côte, répété. Un reste de deux
 * vues se partage la rangée plutôt que de laisser une moitié seule.
 */
function isWide(i, n) {
  const paired = n % 3 === 2 ? n - 2 : n;
  return i < paired && i % 3 === 0;
}

/**
 * Fiche chantier : la photo d'ouverture, une ligne de faits, « Le lieu » et
 * « Notre intervention », la galerie, les métiers mobilisés, le chantier
 * suivant, l'appel. Rien d'autre que ce que disent les données : ni commune
 * ni année tant qu'elles ne sont pas confirmées, ni durée, ni budget.
 */
export default function Project() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    // Ancienne adresse de fiche : on mène au dossier qui contient sa photo.
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/realisations/${moved}` : '/realisations'} replace />;
  }

  const { next } = projectSiblings(project.slug);
  const services = (project.services ?? []).map(getService).filter(Boolean);
  const facts = [project.location, project.type, domainLabel(project.domain), project.year].filter(Boolean);
  // La galerie ne répète pas la photo d'ouverture.
  const gallery = (project.images ?? []).filter((im) => im.src !== project.cover.src);

  return (
    <>
      <DetailHeader
        back={{ to: '/realisations', label: 'Toutes les réalisations' }}
        title={project.title}
        facts={facts.join(' · ')}
        image={project.cover}
      >
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
          <Reveal delay={120}>
            <h2 className="t-caps text-muted">Le lieu</h2>
            <p className="t-body mt-3 max-w-[46ch] text-ink/85">{project.description}</p>
          </Reveal>
          {project.works?.length > 0 && (
            <Reveal delay={160}>
              <h2 className="t-caps text-muted">Notre intervention</h2>
              <Pills items={project.works} className="mt-3" />
            </Reveal>
          )}
        </div>
      </DetailHeader>

      {/* Avant / après : seulement pour deux photos prises du même point de
          vue (aucune paire actuelle ne l'est). */}
      {project.beforeAfter && (
        <section aria-labelledby="ba-title" className="sec py-section">
          <Container>
            <h2 id="ba-title" className="t-h2">
              Avant, <span className="t-accent">après.</span>
            </h2>
            <BeforeAfter
              before={project.beforeAfter.before}
              after={project.beforeAfter.after}
              label={project.title}
              ratio="aspect-[3/2]"
              className="mt-block max-w-5xl"
            />
          </Container>
        </section>
      )}

      {gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="sec py-section">
          <Container>
            <Reveal as="h2" id="gallery-title" className="t-h2">
              Sur le chantier
            </Reveal>
            <div className="mt-block grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
              {gallery.map((im, i) => {
                const wide = isWide(i, gallery.length);
                return (
                  <Reveal key={im.src} delay={wide ? 0 : (i % 3) * 40} className={cn(wide && 'col-span-2')}>
                    <div
                      className={cn(
                        'relative overflow-hidden bg-linen',
                        wide ? 'aspect-[4/3] rounded-frame sm:aspect-[16/9]' : 'aspect-[4/5] rounded-card sm:aspect-[4/3]'
                      )}
                    >
                      <img
                        {...imageAttrs(im.src, wide ? '(min-width: 1360px) 1300px, 100vw' : '(min-width: 1360px) 650px, 50vw')}
                        alt={im.alt}
                        width={im.w}
                        height={im.h}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      <section aria-label="Pour aller plus loin" className="sec py-section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
            {services.length > 0 && (
              <div className="lg:col-span-5">
                <h2 className="t-caps text-muted">Métiers mobilisés</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="press inline-flex h-10 items-center rounded-full border border-ink/15 px-4 text-[0.875rem] transition-colors duration-hover ease-out hover:border-gilt/60 hover:bg-gilt/[0.08]"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {next && (
              <div className="lg:col-span-6 lg:col-start-7">
                <h2 className="t-caps text-muted">Chantier suivant</h2>
                <ProjectCard
                  project={next}
                  image={landscapeOf(next)}
                  ratio="aspect-[16/9]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  headingLevel="p"
                  className="mt-5"
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      <CTASection
        source="project_detail"
        title={'Un projet similaire ? Parlons-en.'}
        to={services[0] ? `/devis?metier=${services[0].slug}` : undefined}
      />
    </>
  );
}
