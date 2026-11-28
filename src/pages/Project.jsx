import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import House3D from '@/components/sections/House3D';
import Gallery from '@/components/sections/Gallery';
import BeforeAfter from '@/components/sections/BeforeAfter';
import { ArrowGlyph, Button, Container, Figure, Section, SectionHead } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { LEGACY_SLUGS, getProject, projectSiblings } from '@/data/projects';
import { getService } from '@/data/services';
import { PENDING } from '@/data/site';

/* Champs de la fiche détaillée (brief), affichés seulement s'ils sont remplis. */
const DETAILS = [
  ['need', 'Besoin initial'],
  ['constraints', 'Contraintes'],
  ['solutions', 'Solutions retenues'],
];

/**
 * Fiche chantier : ce que montrent les photos, les travaux réalisés, la
 * maquette qui tourne vers la partie traitée au défilement, la galerie
 * (agrandissement), l'avant/après quand une paire valide existe.
 */
export default function Project() {
  const { slug } = useParams();
  const p = getProject(slug);
  if (!p) {
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/realisations/${moved}` : '/realisations'} replace />;
  }
  const { prev, next } = projectSiblings(p.slug);
  const portrait = p.cover.h > p.cover.w;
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
        intro={p.summary}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Réalisations', to: '/realisations' }, { label: p.title }]}
        aside={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/15 pt-5">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="t-caption text-ink/55">{k}</dt>
                <dd className="t-small mt-0.5 text-ink">{v}</dd>
              </div>
            ))}
            <div className="col-span-2">
              <dt className="t-caption text-ink/55">Métiers</dt>
              <dd className="t-small mt-0.5 flex flex-wrap gap-x-4">
                {p.services.map((s) => (
                  <Link key={s} to={`/services/${s}`} className="link-under text-ink">
                    {getService(s)?.title}
                  </Link>
                ))}
              </dd>
            </div>
          </dl>
        }
      />

      <Section className="pt-block">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Figure
            src={p.cover.src}
            alt={p.cover.alt}
            w={p.cover.w}
            h={p.cover.h}
            position={p.cover.position}
            priority
            ratio={portrait ? 'aspect-[4/5]' : 'aspect-[4/3]'}
            sizes="(min-width: 1024px) 56vw, 100vw"
            caption={p.cover.alt}
            className={portrait ? 'lg:col-span-6' : 'lg:col-span-7'}
          />
          <div className={portrait ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5'}>
            <Reveal>
              <h2 className="t-h3">Le chantier</h2>
              <p className="t-body mt-4 text-ink/80">{p.description}</p>
              <h3 className="t-label mt-8 text-ink/55">Travaux réalisés</h3>
              <ul className="mt-3 space-y-2">
                {p.works.map((w) => (
                  <li key={w} className="t-small flex gap-3 text-ink/85">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-3 flex-none bg-gold" />
                    {w}
                  </li>
                ))}
              </ul>
              {p.materials?.length > 0 && (
                <>
                  <h3 className="t-label mt-8 text-ink/55">Matériaux</h3>
                  <p className="t-small mt-3 text-ink/85">{p.materials.join(', ')}</p>
                </>
              )}
            </Reveal>
            <figure className="mt-10">
              <House3D works={p.works} />
              <figcaption className="t-caption mt-3 text-ink/60">
                Sur la maquette : les parties de la maison touchées par ce chantier.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {(details.length > 0 || p.stages.length > 0 || PENDING.showPlaceholders) && (
        <Section tone="paper">
          <Container>
            <SectionHead title="Le projet en détail." />
            {details.length > 0 ? (
              <dl className="mt-block grid gap-x-8 gap-y-10 sm:grid-cols-3">
                {details.map(([k, label]) => (
                  <div key={k} className="border-t border-ink/25 pt-5">
                    <dt className="t-h4">{label}</dt>
                    <dd className="t-body mt-3 text-ink/80">{p[k]}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="t-body mt-6 max-w-[62ch] rounded-[var(--r-photo)] border border-dashed border-ink/30 px-5 py-4 text-ink/70">
                Fiche à compléter avec Chaudrel : besoin initial, contraintes, solutions retenues, matériaux, lieu et
                année du chantier. Rien n’est publié tant que ce n’est pas confirmé.
              </p>
            )}
            {p.stages.length > 0 && (
              <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {p.stages.map((st, i) => (
                  <li key={st.title} className="border-t border-ink/25 pt-5">
                    <span className="t-num text-[1.5rem] font-light text-gold-light">{i + 1}</span>
                    <h3 className="t-h4 mt-2">{st.title}</h3>
                    <p className="t-small mt-2 text-ink/75">{st.text}</p>
                  </li>
                ))}
              </ol>
            )}
          </Container>
        </Section>
      )}

      {p.beforeAfter && (
        <Section tone="deep">
          <Container>
            <SectionHead
              title="Avant, après."
              intro="Le même lieu, du même point de vue. Faites glisser pour comparer."
            />
            <BeforeAfter before={p.beforeAfter.before} after={p.beforeAfter.after} className="mt-block" />
          </Container>
        </Section>
      )}

      {rest.length > 0 && (
        <Section>
          <Container>
            <SectionHead title="Les photos du chantier." intro="Touchez une photo pour l’agrandir." />
            <Gallery images={rest} className="mt-block" />
          </Container>
        </Section>
      )}

      <Section className={rest.length ? 'pt-0' : ''}>
        <Container>
          <div className="flex flex-col gap-6 border-t border-ink/12 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <Button
              to={`/devis?metier=${p.services[0]}`}
              size="lg"
              arrow
              data-page-cta
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'project', project: p.slug })}
            >
              Un projet similaire ? Demander un devis
            </Button>
          </div>
          <nav aria-label="Autres chantiers" className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              [prev, 'Chantier précédent', 'justify-start flex-row-reverse sm:justify-end', 'rotate-180'],
              [next, 'Chantier suivant', 'justify-between sm:justify-end sm:text-right', ''],
            ].map(
              ([x, label, align, turn]) =>
                x && (
                  <Link
                    key={label}
                    to={`/realisations/${x.slug}`}
                    onClick={() => track(EVENTS.PROJECT_VIEW, { project: x.slug, source: 'sibling' })}
                    className={`group flex items-center gap-4 border-t border-ink/12 py-5 ${align}`}
                  >
                    <span>
                      <span className="t-caption block text-ink/55">{label}</span>
                      <span className="t-h4 mt-1 block transition-colors group-hover:text-gold-light">{x.title}</span>
                    </span>
                    <ArrowGlyph className={`text-ink/40 transition-colors group-hover:text-gold-light ${turn}`} />
                  </Link>
                )
            )}
          </nav>
        </Container>
      </Section>
    </>
  );
}
