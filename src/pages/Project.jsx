import { useState } from 'react';
import { Lightbox } from '@/components/sections/Gallery';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import BeforeAfter from '@/components/sections/BeforeAfter';
import SiblingBar from '@/components/sections/SiblingBar';
import CTASection from '@/components/sections/CTASection';
import { Container, Media, Panel, Section, SectionHeading } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { LEGACY_SLUGS, PROJECTS, getProject, projectSiblings } from '@/data/projects';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/** Une ligne de la fiche technique : intitulé à gauche, valeur en regard. */
function Spec({ label, children }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-t border-ink/10 py-3.5 first:border-t-0 first:pt-0">
      <dt className="t-label text-ink/70">{label}</dt>
      <dd className="t-body text-ink/85">{children}</dd>
    </div>
  );
}

/** Navigation éditoriale : le chantier précédent et le suivant, par leur nom. */

export default function Project() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [zoom, setZoom] = useState(null);

  if (!project) {
    // Ancienne adresse de fiche : on mène au dossier qui contient sa photo.
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/realisations/${moved}` : '/realisations'} replace />;
  }

  const { prev, next } = projectSiblings(project.slug);
  // La galerie ne répète pas la photo déjà montrée en en-tête : on ne montre
  // pas deux fois la même image sur une même page.
  const gallery = (project.images ?? []).filter((im) => im.src !== project.cover.src);

  return (
    <>
      <PageHero
        title={project.title}
        image={project.cover.src}
      />

      {/* Contexte : le récit à gauche, la fiche technique en regard à droite. */}
      <Section tone="cream">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="t-lead measure text-ink/75">{project.description}</p>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
              <Panel as="dl">
              {project.location && <Spec label="Lieu">{project.location}</Spec>}
              <Spec label="Nature">{project.type}</Spec>
              {project.year && <Spec label="Livraison">{project.year}</Spec>}
              {project.materials?.length > 0 && <Spec label="Matériaux">{project.materials.join(' · ')}</Spec>}
              {project.works?.length > 0 && (
                <div className="border-t border-ink/10 pt-4">
                  <dt className="t-label text-ink/70">Travaux réalisés</dt>
                  <dd className="mt-3">
                    <ul className="space-y-2">
                      {project.works.map((w) => (
                        <li key={w} className="t-small flex gap-2.5 text-ink/75">
                          <span aria-hidden="true" className="mt-[7px] h-1 w-1 flex-none rounded-full bg-gold" />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              </Panel>
            </Reveal>
          </div>

          {/* Avant / après, quand la comparaison existe : elle prime sur la
              galerie car c'est la preuve la plus forte. */}
          {project.beforeAfter && (
            <div className="mt-block">
              <SectionHeading title="Le même espace, avant et après." />
              <div className="mt-10 max-w-4xl">
                <BeforeAfter
                  before={project.beforeAfter.before}
                  after={project.beforeAfter.after}
                  label={project.title}
                  ratio="aspect-[16/10]"
                />
              </div>
            </div>
          )}

          {/* Galerie : les vues complémentaires, quand il y en a. La première
              en grand, les suivantes en appui. */}
          {gallery.length > 0 && (
            <div className="mt-block">
              <SectionHeading title="Sur le chantier." />
              <div className="mt-10 grid gap-8 lg:grid-cols-12">
                {gallery.map((im, i) => (
                  <button
                    key={im.src}
                    type="button"
                    onClick={() => setZoom(i)}
                    aria-label={`Agrandir la photo : ${im.alt}`}
                    className={cn('block w-full cursor-zoom-in text-left', i === 0 ? 'lg:col-span-12' : 'lg:col-span-6')}
                  >
                    <Media
                      src={im.src}
                      alt={im.alt}
                      ratio={i === 0 ? 'aspect-[16/10]' : 'aspect-[4/5]'}
                      priority={i === 0}
                    />
                  </button>
                ))}
              </div>
              <Lightbox images={gallery} index={zoom} onChange={setZoom} />
            </div>
          )}

        </Container>
      </Section>

      {/* La navigation entre chantiers quitte le corps de page pour se coller
          en bas : c'est une commande permanente, pas un paragraphe qu'on
          dépasse en défilant. */}
      <SiblingBar
        label="Chantier"
        current={project.slug}
        items={PROJECTS}
        prev={prev && { to: `/realisations/${prev.slug}`, title: prev.title }}
        next={next && { to: `/realisations/${next.slug}`, title: next.title }}
      />

      <CTASection source="project_detail" />
    </>
  );
}
