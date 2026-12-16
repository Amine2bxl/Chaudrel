import { Link, Navigate, useParams } from 'react-router-dom';
import BeforeAfter from '@/components/sections/BeforeAfter';
import DetailHeader from '@/components/sections/DetailHeader';
import CTASection from '@/components/sections/CTASection';
import { Container } from '@/components/ui';
import Zig, { ZIG, ZigPart, ZigPhoto } from '@/components/sections/Zig';
import ProjectCard from '@/components/ui/ProjectCard';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { LEGACY_SLUGS, getProject, landscapeOf, projectSiblings } from '@/data/projects';
import { domainLabel, getService } from '@/data/services';
import { cn, sentence } from '@/lib/utils';

/**
 * Fiche chantier (D-054) : la même structure que les pages métier, en
 * zigzag. L'ouverture (titre, faits, une phrase ; la couverture à droite),
 * notre intervention (une photo à gauche ; les travaux, les matériaux),
 * sur le chantier (le lieu ; les autres photos à droite, chacune à son
 * format et légendée), puis les métiers mobilisés et le chantier suivant.
 * Rien d'autre que ce que disent les données : ni commune ni année tant
 * qu'elles ne sont pas confirmées, ni durée, ni budget.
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
  const [first, ...rest] = gallery;
  const place = <ZigPart sub="Le lieu">{project.description}</ZigPart>;

  return (
    <>
      <DetailHeader
        back={{ to: '/realisations', label: 'Toutes les réalisations' }}
        title={project.title}
        facts={facts.join(' · ')}
        image={project.cover}
      >
        <Reveal delay={120}>
          <p className={ZIG.text}>{project.summary}</p>
        </Reveal>
      </DetailHeader>

      <Zig flip labelledBy="works-title" visual={first && <ZigPhoto {...first} />} className="seam">
        <h2 id="works-title" className={ZIG.title}>
          Notre intervention
        </h2>
        <div className="mt-6 space-y-5">
          {/* Sans autres photos, le lieu se lit ici plutôt que seul plus bas. */}
          {rest.length === 0 && place}
          {project.works?.length > 0 && <ZigPart sub="Les travaux">{sentence(project.works)}</ZigPart>}
          {project.materials?.length > 0 && <ZigPart sub="Les matériaux">{sentence(project.materials)}</ZigPart>}
        </div>
      </Zig>

      {rest.length > 0 && (
        <Zig
          labelledBy="site-title"
          visual={
            <ul className={cn('gap-3 sm:gap-4 lg:ml-auto', rest.length > 1 ? 'columns-2' : 'max-w-[44rem]')}>
              {rest.map((im) => (
                <li key={im.src} className="mb-4 break-inside-avoid sm:mb-5">
                  <figure>
                    <div
                      className="relative overflow-hidden rounded-card bg-linen"
                      style={{ aspectRatio: `${im.w} / ${im.h}` }}
                    >
                      <img
                        {...imageAttrs(im.src, rest.length > 1 ? '(min-width: 1320px) 380px, (min-width: 1024px) 29vw, 50vw' : '(min-width: 1024px) 58vw, 100vw')}
                        alt=""
                        width={im.w}
                        height={im.h}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-[max(12px,0.8125rem)] leading-snug text-muted">{im.alt}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          }
        >
          <h2 id="site-title" className={ZIG.title}>
            Sur le chantier
          </h2>
          <div className="mt-6">{place}</div>
        </Zig>
      )}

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

      <section aria-label="Pour aller plus loin" className="sec seam py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-16">
            {services.length > 0 && (
              <Reveal className="lg:col-span-5">
                <h2 className={ZIG.title}>Métiers mobilisés</h2>
                <p className={cn(ZIG.sub, 'mt-3')}>{domainLabel(project.domain)}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="press chip h-11">
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {next && (
              <Reveal delay={40} className="lg:col-span-6 lg:col-start-7">
                <h2 className={ZIG.title}>Chantier suivant</h2>
                <p className={cn(ZIG.sub, 'mt-3')}>{next.type}</p>
                <ProjectCard
                  project={next}
                  image={landscapeOf(next)}
                  ratio="aspect-[16/9]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  headingLevel="p"
                  className="mt-6"
                />
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      <CTASection
        source="project_detail"
        title={'Un projet similaire\u00a0? Parlons-en.'}
        to={services[0] ? `/devis?metier=${services[0].slug}` : undefined}
      />
    </>
  );
}
