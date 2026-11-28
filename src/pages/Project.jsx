import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import House3D from '@/components/sections/House3D';
import Gallery from '@/components/sections/Gallery';
import BeforeAfter from '@/components/sections/BeforeAfter';
import SiblingBar from '@/components/sections/SiblingBar';
import { Button, Container, Panel, Section, SectionHeading } from '@/components/ui';
import { CheckIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { LEGACY_SLUGS, PROJECTS, getProject, projectSiblings } from '@/data/projects';
import { getService } from '@/data/services';

/* Champs de la fiche détaillée, affichés seulement s'ils sont confirmés. */
const DETAILS = [
  ['need', 'Besoin initial'],
  ['constraints', 'Contraintes'],
  ['solutions', 'Solutions retenues'],
];

/**
 * Fiche chantier, dans la disposition de la PR #7 : la photo et la maquette
 * côte à côte dès l'arrivée, le récit et les travaux cochés sur leurs cartes
 * de verre, la barre des chantiers en bas. La refonte y ajoute la fiche
 * (lieu, année, métiers), le détail quand il est confirmé, la galerie avec
 * agrandissement et l'avant / après quand une vraie paire existe.
 */
export default function Project() {
  const { slug } = useParams();
  const p = getProject(slug);
  if (!p) {
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/realisations/${moved}` : '/realisations'} replace />;
  }
  const { prev, next } = projectSiblings(p.slug);
  const rest = p.images.filter((im) => im.src !== p.cover.src);
  const details = DETAILS.filter(([k]) => p[k]);
  const meta = [
    ['Type de projet', p.type],
    ['Type de bien', p.propertyType],
    ['Lieu', p.location],
    ['Année', p.year],
  ].filter(([, v]) => v);

  return (
    <>
      <PageHeader
        title={p.title}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Réalisations', to: '/realisations' }, { label: p.title }]}
      />

      {/* Côte à côte dès l'arrivée : la vraie photo et la maquette qui montre où l'on a travaillé. */}
      <section className="pt-3 sm:pt-6 lg:pt-8">
        <Container>
          <Reveal>
            <Panel pad="p-3 sm:p-4" className="grid gap-3 sm:gap-4 lg:grid-cols-2">
              <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-sand lg:aspect-[16/11]">
                <img
                  {...imageAttrs(p.cover.src, '(min-width: 1024px) 46vw, 100vw')}
                  alt={p.cover.alt}
                  width={p.cover.w}
                  height={p.cover.h}
                  fetchpriority="high"
                  decoding="async"
                  style={p.cover.position ? { objectPosition: p.cover.position } : undefined}
                  className="h-full w-full object-cover"
                />
              </div>
              <figure>
                <House3D
                  works={p.works}
                  className="[--h3-fit:40] [--h3-ratio:16/10] lg:[--h3-fit:37] lg:[--h3-ratio:16/11]"
                />
                <figcaption className="sr-only">
                  Sur la maquette : les parties de la maison touchées par ce chantier.
                </figcaption>
              </figure>
            </Panel>
          </Reveal>
        </Container>
      </section>

      {/* Le récit et la fiche à gauche, les travaux cochés à droite. */}
      <Section className="pt-6 md:pt-6 lg:pt-8">
        <Container>
          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Panel pad="p-7 sm:p-10" className="h-full">
                <p className="t-label text-gold-light">{p.services.map((s) => getService(s)?.title).join(' · ')}</p>
                <p className="t-lead measure mt-5 text-ink/85">{p.description}</p>
                {p.materials?.length > 0 && (
                  <p className="t-small mt-6 text-ink/60">Matériaux : {p.materials.join(' · ')}</p>
                )}
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/[0.09] pt-6 sm:grid-cols-4">
                  {meta.map(([k, v]) => (
                    <div key={k}>
                      <dt className="t-label text-ink/55">{k}</dt>
                      <dd className="t-small mt-1 text-ink">{v}</dd>
                    </div>
                  ))}
                  <div className="col-span-2">
                    <dt className="t-label text-ink/55">Métiers</dt>
                    <dd className="t-small mt-1 flex flex-wrap gap-x-4 gap-y-1">
                      {p.services.map((s) => (
                        <Link key={s} to={`/services/${s}`} className="link-line text-ink">
                          {getService(s)?.title}
                        </Link>
                      ))}
                    </dd>
                  </div>
                </dl>
              </Panel>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <Panel pad="p-7 sm:p-10" className="flex h-full flex-col">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-[1.5rem] leading-tight text-ink">Travaux réalisés</h2>
                  <span className="t-label flex-none tabular-nums text-gold-light">
                    {p.works.length} {p.works.length > 1 ? 'postes' : 'poste'}
                  </span>
                </div>
                <ul className="mt-5 space-y-3">
                  {p.works.map((w) => (
                    <li key={w} className="t-body flex items-start gap-3 text-ink/80">
                      <CheckIcon size={18} className="mt-[3px] flex-none text-gold-light" aria-hidden="true" />
                      {w}
                    </li>
                  ))}
                </ul>
                <Button
                  to={`/devis?metier=${p.services[0]}`}
                  arrow
                  className="mt-8 self-start lg:mt-auto"
                  data-page-cta
                  onClick={() => track(EVENTS.QUOTE_CTA, { source: 'project', project: p.slug })}
                >
                  Un projet similaire ? Devis
                </Button>
              </Panel>
            </Reveal>
          </div>

          {/* Le détail n'apparaît que confirmé par Chaudrel (aucune case vide publiée). */}
          {(details.length > 0 || p.stages.length > 0) && (
            <div className="mt-block">
              <SectionHeading title="Le projet en détail." />
              {details.length > 0 && (
                <dl className="mt-10 grid gap-5 sm:grid-cols-3">
                  {details.map(([k, label]) => (
                    <Panel key={k} pad="p-6 sm:p-8">
                      <dt className="font-display text-[1.35rem] leading-tight text-ink">{label}</dt>
                      <dd className="t-body mt-3 text-ink/75">{p[k]}</dd>
                    </Panel>
                  ))}
                </dl>
              )}
              {p.stages.length > 0 && (
                <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {p.stages.map((st, i) => (
                    <Panel as="li" key={st.title} pad="p-6">
                      <span className="font-display text-[2rem] leading-none text-ink/25 tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-3 font-display text-[1.25rem] leading-tight text-ink">{st.title}</h3>
                      <p className="t-small mt-2 text-ink/70">{st.text}</p>
                    </Panel>
                  ))}
                </ol>
              )}
            </div>
          )}

          {/* Avant / après, quand la comparaison existe : la preuve la plus forte. */}
          {p.beforeAfter && (
            <div className="mt-block">
              <SectionHeading title="Le même espace, avant et après." />
              <BeforeAfter
                before={p.beforeAfter.before}
                after={p.beforeAfter.after}
                ratio="aspect-[16/10]"
                className="mt-10 max-w-4xl"
              />
            </div>
          )}

          {rest.length > 0 && (
            <div className="mt-block">
              <SectionHeading title="Sur le chantier." />
              <p className="t-small mt-3 text-ink/60">Sélectionnez une photo pour l’agrandir.</p>
              <Gallery images={rest} className="mt-8" />
            </div>
          )}
        </Container>
      </Section>

      {/* La navigation entre chantiers se colle en bas : une commande permanente. */}
      <SiblingBar
        label="Chantier"
        current={p.slug}
        items={PROJECTS}
        prev={prev && { to: `/realisations/${prev.slug}`, title: prev.title }}
        next={next && { to: `/realisations/${next.slug}`, title: next.title }}
      />
    </>
  );
}
