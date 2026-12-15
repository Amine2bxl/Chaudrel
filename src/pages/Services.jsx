import CTASection from '@/components/sections/CTASection';
import ServiceCard from '@/components/ui/ServiceCard';
import { Container, TextLink } from '@/components/ui';
import PageHero from '@/components/sections/PageHero';
import Reveal from '@/lib/reveal';
import { DOMAINS, servicesByDomain } from '@/data/services';
import { projectsByDomain } from '@/data/projects';
import { cn } from '@/lib/utils';

/**
 * Une rangée par domaine sur grand écran : autant de colonnes que de métiers,
 * et une proportion qui garde les rangées à hauteur voisine. Classes écrites
 * en entier pour que Tailwind les trouve.
 */
const ROW = {
  2: { cols: 'lg:grid-cols-2', ratio: 'lg:aspect-[4/3]', lg: '46vw' },
  3: { cols: 'lg:grid-cols-3', ratio: 'lg:aspect-square', lg: '31vw' },
  4: { cols: 'lg:grid-cols-4', ratio: 'lg:aspect-[3/4]', lg: '23vw' },
};

/**
 * /services : le titre de la page, puis chaque domaine sous un intertitre en
 * capitales (D-052), sans filtre ni phrase ; le premier intertitre à droite
 * du titre (D-053). Chaque domaine garde son ancre
 * (#interieur, #enveloppe, #exterieur), visée par l'accueil. Sur téléphone
 * les métiers vont par deux ; un nombre impair ouvre sur une carte large.
 */
export default function Services() {
  const domains = DOMAINS.map((d) => ({
    ...d,
    services: servicesByDomain(d.id),
    jobs: projectsByDomain(d.id).length,
  }));

  return (
    <>
      <PageHero
        title="Nos métiers"
        aside={
          <h2 id={`${domains[0].id}-title`} className="t-sub">
            {domains[0].title}
          </h2>
        }
      />

      <div className="sec space-y-section pb-section">
        {domains.map((d, di) => {
          const odd = d.services.length % 2 === 1;
          const row = ROW[d.services.length] ?? ROW[2];
          return (
            <section key={d.id} id={d.id} aria-labelledby={`${d.id}-title`} className={di > 0 ? 'seam pt-4' : undefined}>
              <Container>
                {/* Le premier intertitre est posé à droite du titre de page (D-053). */}
                {(di > 0 || d.jobs > 0) && (
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-8">
                    {di > 0 && (
                      <Reveal as="h2" id={`${d.id}-title`} className="t-sub">
                        {d.title}
                      </Reveal>
                    )}
                    {d.jobs > 0 && (
                      <Reveal delay={40}>
                        <TextLink to={`/realisations#${d.id}`}>Voir les chantiers</TextLink>
                      </Reveal>
                    )}
                  </div>
                )}

                <ul className={cn('grid grid-cols-2 gap-3 sm:gap-8', row.cols)}>
                  {d.services.map((s, i) => {
                    const wide = odd && i === 0;
                    return (
                      <Reveal
                        as="li"
                        key={s.slug}
                        delay={i * 40}
                        className={cn('flex', wide && 'col-span-2 lg:col-span-1')}
                      >
                        <ServiceCard
                          service={s}
                          small={wide ? false : 'mobile'}
                          ratio={cn(
                            wide ? 'aspect-[16/10] sm:aspect-[2/1]' : 'aspect-[3/4] sm:aspect-[4/3]',
                            row.ratio
                          )}
                          sizes={`(min-width: 1024px) ${row.lg}, ${wide ? '100vw' : '(min-width: 640px) 46vw, 50vw'}`}
                          className="w-full"
                        />
                      </Reveal>
                    );
                  })}
                </ul>
              </Container>
            </section>
          );
        })}
      </div>

      <CTASection source="services" />
    </>
  );
}
