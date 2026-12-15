import CTASection from '@/components/sections/CTASection';
import ProjectCard from '@/components/ui/ProjectCard';
import { Container } from '@/components/ui';
import PageHero from '@/components/sections/PageHero';
import Reveal from '@/lib/reveal';
import { projectsByDomain } from '@/data/projects';
import { DOMAINS } from '@/data/services';

/** Les domaines qui ont au moins un chantier publié, chacun avec ses chantiers. */
const GROUPS = DOMAINS.map((d) => ({
  ...d,
  projects: projectsByDomain(d.id),
})).filter((d) => d.projects.length > 0);

/**
 * /realisations : le titre de la page, puis les vrais chantiers rangés par
 * domaine sous un intertitre (D-052) ; le premier intertitre à droite du
 * titre (D-053). Pas de filtre : chaque domaine a son ancre (#enveloppe,
 * #exterieur), visée par /services.
 *
 * Chaque photo garde le format dans lequel elle a été prise (D-053) : rangées
 * justifiées (`.just`), aucune photo recadrée ni zoomée, la bulle du nom
 * s'adapte à la carte. Ajouter un chantier dans projects.js suffit, les
 * rangées se recomposent.
 */
export default function Projects() {
  return (
    <>
      <PageHero
        title="Réalisations"
        aside={
          <h2 id={`${GROUPS[0].id}-title`} className="t-sub">
            {GROUPS[0].title}
          </h2>
        }
      />

      <div className="sec space-y-section pb-section">
        {GROUPS.map((d, di) => (
          <section key={d.id} id={d.id} aria-labelledby={`${d.id}-title`} className={di > 0 ? 'seam pt-4' : undefined}>
            <Container>
              {di > 0 && (
                <Reveal as="h2" id={`${d.id}-title`} className="t-sub mb-5 sm:mb-8">
                  {d.title}
                </Reveal>
              )}
              <ul className="just">
                {d.projects.map((p, i) => (
                  <Reveal
                    as="li"
                    key={p.slug}
                    delay={(i % 4) * 40}
                    className="flex"
                    style={{ '--r': (p.cover.w / p.cover.h).toFixed(4) }}
                  >
                    <ProjectCard
                      project={p}
                      small="mobile"
                      ratio="h-full"
                      sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 70vw"
                      headingLevel="h3"
                      className="w-full"
                    />
                  </Reveal>
                ))}
              </ul>
            </Container>
          </section>
        ))}
      </div>

      <CTASection source="projects" />
    </>
  );
}
