import { Link, Navigate, useParams } from 'react-router-dom';
import BeforeAfter from '@/components/sections/BeforeAfter';
import CTASection from '@/components/sections/CTASection';
import { Arrow, ArrowCircle, Container } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { LEGACY_SLUGS, getProject, isPortrait, landscapeOf, projectSiblings } from '@/data/projects';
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
  const portrait = isPortrait(project);
  const { cover } = project;

  return (
    <>
      <header className="pb-section pt-[calc(88px+clamp(1.5rem,0.5rem+3vw,3.5rem))]">
        <Container>
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
            <div className="lg:col-span-5">
              <Link
                to="/realisations"
                className="tap group inline-flex items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-hover ease-out hover:text-ink"
              >
                <Arrow
                  size={13}
                  className="rotate-180 transition-transform duration-hover ease-out group-hover:-translate-x-0.5"
                />
                Toutes les réalisations
              </Link>
              <Reveal as="h1" className="t-h1 mt-8 max-w-[14ch] lg:mt-12">
                {project.title}
              </Reveal>
              <Reveal as="p" delay={40} className="t-caps mt-5 text-bronze-ink">
                {facts.join(' · ')}
              </Reveal>
            </div>

            {/* Image d'ouverture : hors des apparitions, elle s'affiche dès le
                premier rendu (c'est le plus grand élément de la page). Plus
                courte que le texte, elle se cale sur le bas de la liste. */}
            <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-end">
              <div
                className={cn(
                  'relative overflow-hidden rounded-frame bg-linen',
                  portrait ? 'aspect-[4/5] lg:aspect-auto lg:h-[min(78svh,56rem)]' : 'aspect-[4/3] lg:aspect-[5/4]'
                )}
              >
                <img
                  {...imageAttrs(cover.src, '(min-width: 1024px) 54vw, 100vw')}
                  alt={cover.alt}
                  width={cover.w}
                  height={cover.h}
                  fetchpriority="high"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:row-start-2 lg:grid-cols-1 lg:self-end">
              <Reveal delay={120}>
                <h2 className="t-caps text-muted">Le lieu</h2>
                <p className="t-body mt-3 max-w-[46ch] text-ink/85">{project.description}</p>
              </Reveal>
              {project.works?.length > 0 && (
                <Reveal delay={160}>
                  <h2 className="t-caps text-muted">Notre intervention</h2>
                  <ul className="mt-3 border-b border-greige">
                    {project.works.map((w) => (
                      <li key={w} className="t-body flex items-center gap-3 border-t border-greige py-2.5 text-ink/85">
                        <span aria-hidden="true" className="h-1 w-1 flex-none rounded-full bg-bronze" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* Avant / après : seulement pour deux photos prises du même point de
          vue (aucune paire actuelle ne l'est). */}
      {project.beforeAfter && (
        <section aria-labelledby="ba-title" className="pb-section">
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
        <section aria-labelledby="gallery-title" className="pb-section">
          <Container>
            <Reveal as="h2" id="gallery-title" className="t-h2">
              Sur le chantier
            </Reveal>
            <div className="mt-block grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-8">
              {gallery.map((im, i) => {
                const wide = isWide(i, gallery.length);
                return (
                  <Reveal as="figure" key={im.src} delay={wide ? 0 : (i % 3) * 40} className={cn(wide && 'sm:col-span-2')}>
                    <div
                      className={cn(
                        'relative overflow-hidden bg-linen',
                        wide ? 'aspect-[4/3] rounded-frame sm:aspect-[16/9]' : 'aspect-[4/3] rounded-card'
                      )}
                    >
                      <img
                        {...imageAttrs(im.src, wide ? '(min-width: 1360px) 1300px, 100vw' : '(min-width: 640px) 46vw, 100vw')}
                        alt={im.alt}
                        width={im.w}
                        height={im.h}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                    {/* La légende redit l'alternative : masquée aux lecteurs d'écran. */}
                    <figcaption aria-hidden="true" className="mt-3 max-w-[60ch] text-[14px] leading-snug text-muted">
                      {im.alt}
                    </figcaption>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      <section aria-label="Pour aller plus loin" className="pb-section">
        <Container>
          <div className="grid gap-12 border-t border-greige pt-10 lg:grid-cols-12 lg:gap-x-16 lg:pt-12">
            {services.length > 0 && (
              <div className="lg:col-span-5">
                <h2 className="t-caps text-muted">Métiers mobilisés</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="press group inline-flex h-11 items-center gap-2.5 rounded-full border border-greige bg-card/60 px-5 text-[14px] font-medium transition-colors duration-hover ease-out hover:border-ink/40"
                      >
                        {s.title}
                        <Arrow
                          size={12}
                          className="text-muted transition-transform duration-hover ease-out group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {next && (
              <div className="lg:col-span-6 lg:col-start-7">
                <h2 className="t-caps text-muted">Chantier suivant</h2>
                <Link to={`/realisations/${next.slug}`} className="card-link group mt-5 flex items-center gap-5 rounded-card">
                  <div className="relative aspect-[4/3] w-28 flex-none overflow-hidden rounded-card bg-linen sm:w-36">
                    <img
                      {...imageAttrs(landscapeOf(next).src, '144px')}
                      alt=""
                      width={landscapeOf(next).w}
                      height={landscapeOf(next).h}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="t-h3">{next.title}</p>
                    <p className="t-caps mt-2 text-muted">{[next.location, next.type].filter(Boolean).join(' · ')}</p>
                  </div>
                  <ArrowCircle />
                </Link>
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
