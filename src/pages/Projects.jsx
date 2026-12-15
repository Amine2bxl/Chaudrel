import CTASection from '@/components/sections/CTASection';
import ProjectCard from '@/components/ui/ProjectCard';
import { Container } from '@/components/ui';
import PageHero from '@/components/sections/PageHero';
import Reveal from '@/lib/reveal';
import { isPortrait, landscapeOf, projectsByDomain } from '@/data/projects';
import { DOMAINS } from '@/data/services';
import { cn } from '@/lib/utils';

const HALF = '(min-width: 1024px) 46vw, 100vw';
const PAIR = '(min-width: 1024px) 46vw, 50vw';

/** Les domaines qui ont au moins un chantier publié, chacun avec ses chantiers. */
const GROUPS = DOMAINS.map((d) => ({
  ...d,
  projects: projectsByDomain(d.id),
})).filter((d) => d.projects.length > 0);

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
 * /realisations : le titre de la page, puis les vrais chantiers rangés par
 * domaine sous un intertitre en capitales (D-052). Pas de filtre : chaque
 * domaine a son ancre (#enveloppe, #exterieur), visée par /services.
 */
export default function Projects() {
  return (
    <>
      <PageHero title="Réalisations" />

      <div className="sec space-y-section pb-section">
        {GROUPS.map((d) => (
          <section key={d.id} id={d.id} aria-labelledby={`${d.id}-title`}>
            <Container>
              <Reveal as="h2" id={`${d.id}-title`} className="t-sub mb-5 sm:mb-8">
                {d.title}
              </Reveal>
              <Groups list={d.projects} />
            </Container>
          </section>
        ))}
      </div>

      <CTASection source="projects" />
    </>
  );
}

/** Les chantiers d'un domaine au rythme « un grand, deux petits ». */
function Groups({ list }) {
  // Un chantier seul prend toute la largeur, en bandeau.
  if (list.length === 1) {
    const [p] = list;
    return (
      <Reveal className="flex">
        <ProjectCard
          project={p}
          image={landscapeOf(p)}
          ratio="aspect-[4/3] sm:aspect-[21/9]"
          sizes="(min-width: 1320px) 1240px, 100vw"
          headingLevel="h3"
          className="w-full"
        />
      </Reveal>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-8 lg:space-y-16">
      {arrange(list).map((g, gi) =>
        g.pair ? (
          <div key={g.pair[0].slug} className="grid grid-cols-2 gap-3 sm:gap-8">
            {g.pair.map((p, i) => (
              <Reveal key={p.slug} delay={i * 40} className="flex">
                <ProjectCard
                  project={p}
                  image={landscapeOf(p)}
                  small="mobile"
                  ratio="aspect-[3/4] sm:aspect-[4/3]"
                  sizes={PAIR}
                  headingLevel="h3"
                  className="w-full"
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div key={g.big.slug} className="grid gap-3 sm:gap-8 lg:grid-cols-2">
            <Reveal className={cn('flex', gi % 2 === 1 && 'lg:order-last')}>
              <ProjectCard
                project={g.big}
                ratio={isPortrait(g.big) ? 'aspect-[4/5] lg:aspect-square' : 'aspect-[4/3] lg:aspect-square'}
                sizes={HALF}
                headingLevel="h3"
                className="w-full"
              />
            </Reveal>
            {g.small.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:gap-8 lg:grid-cols-1 lg:grid-rows-2">
                {g.small.map((p, i) => (
                  <Reveal key={p.slug} delay={(i + 1) * 40} className="flex">
                    <ProjectCard
                      project={p}
                      image={landscapeOf(p)}
                      small="mobile"
                      ratio="aspect-[3/4] sm:aspect-[4/3]"
                      fill
                      sizes={PAIR}
                      headingLevel="h3"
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
  );
}
