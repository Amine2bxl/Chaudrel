import CTASection from '@/components/sections/CTASection';
import ServiceCard from '@/components/ui/ServiceCard';
import { Container, TextLink } from '@/components/ui';
import PageHero from '@/components/sections/PageHero';
import Reveal from '@/lib/reveal';
import { DOMAINS, servicesByDomain } from '@/data/services';
import { projectsByDomain } from '@/data/projects';
import { cn } from '@/lib/utils';

const HALF = '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 50vw';
const WIDE = '(min-width: 1024px) 62vw, 100vw';

/**
 * /services : les neuf métiers, rangés dans leurs trois domaines.
 *
 * Chaque domaine a son ancre (#interieur, #enveloppe, #exterieur), visée par
 * l'accueil. Les métiers vont par deux ; un nombre impair ouvre sur une carte
 * large plutôt que de finir sur une carte seule.
 */
export default function Services() {
  const domains = DOMAINS.map((d) => ({ ...d, services: servicesByDomain(d.id), jobs: projectsByDomain(d.id).length }));

  return (
    <>
      <PageHero title="Nos métiers" lead="Neuf métiers, un seul interlocuteur.">
        <nav aria-label="Domaines">
          <ul className="flex flex-wrap gap-2">
            {domains.map((d) => (
              <li key={d.id}>
                <a
                  href={`#${d.id}`}
                  className="press chip"
                >
                  {d.title}
                  <span>{d.services.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="sec space-y-section py-section">
        {domains.map((d) => {
          const odd = d.services.length % 2 === 1;
          return (
            <section key={d.id} id={d.id} aria-labelledby={`${d.id}-title`}>
              <Container>
                <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                      <Reveal as="h2" id={`${d.id}-title`} className="t-h2">
                        {d.title}
                      </Reveal>
                      <Reveal as="p" delay={40} className="mt-3 max-w-[32ch] text-muted">
                        {d.line}
                      </Reveal>
                      {d.jobs > 0 && (
                        <Reveal delay={80} className="mt-4 lg:mt-6">
                          <TextLink to={`/realisations?domaine=${d.id}`}>Voir les chantiers</TextLink>
                        </Reveal>
                      )}
                    </div>
                  </div>

                  <ul className="grid grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-12 lg:col-span-8">
                    {d.services.map((s, i) => {
                      const wide = odd && i === 0;
                      return (
                        <Reveal as="li" key={s.slug} delay={(i % 2) * 40} className={cn('flex', wide && 'col-span-2')}>
                          <ServiceCard
                            service={s}
                            small={wide ? false : 'mobile'}
                            ratio={wide ? 'aspect-[16/10] sm:aspect-[2/1]' : 'aspect-[3/4] sm:aspect-[4/3]'}
                            sizes={wide ? WIDE : HALF}
                            className="w-full"
                          />
                        </Reveal>
                      );
                    })}
                  </ul>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <CTASection source="services" />
    </>
  );
}
