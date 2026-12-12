import CTASection from '@/components/sections/CTASection';
import ServiceCard from '@/components/ui/ServiceCard';
import { Container, PageHeader, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { DOMAINS, servicesByDomain } from '@/data/services';
import { projectsByDomain } from '@/data/projects';
import { cn } from '@/lib/utils';

const HALF = '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw';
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
      <PageHeader title="Savoir-faire" className="pb-10 lg:pb-12">
        <Reveal as="p" delay={40} className="t-lead mt-6 max-w-[40ch] text-muted">
          Neuf métiers en trois domaines, et un seul interlocuteur pour coordonner le chantier.
        </Reveal>
        <nav aria-label="Domaines" className="mt-10 border-b border-greige pb-6">
          <ul className="flex flex-wrap gap-2">
            {domains.map((d) => (
              <li key={d.id}>
                <a
                  href={`#${d.id}`}
                  className="press inline-flex h-11 items-center gap-2.5 rounded-full border border-greige bg-card/60 px-5 text-[0.875rem] font-medium transition-colors duration-hover ease-out hover:border-ink/40"
                >
                  {d.title}
                  <span className="text-[0.75rem] tabular-nums text-muted">{d.services.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="space-y-section pb-section">
        {domains.map((d) => {
          const odd = d.services.length % 2 === 1;
          return (
            <section key={d.id} id={d.id} aria-labelledby={`${d.id}-title`}>
              <Container>
                <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                      <Reveal as="h2" id={`${d.id}-title`} className="t-h2">
                        {d.title}
                      </Reveal>
                      <Reveal as="p" delay={40} className="mt-4 max-w-[32ch] text-[1.0625rem] leading-relaxed text-muted">
                        {d.line}
                      </Reveal>
                      {d.jobs > 0 && (
                        <Reveal delay={80} className="mt-6">
                          <TextLink to={`/realisations?domaine=${d.id}`}>Voir les chantiers</TextLink>
                        </Reveal>
                      )}
                    </div>
                  </div>

                  <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-8">
                    {d.services.map((s, i) => {
                      const wide = odd && i === 0;
                      return (
                        <Reveal as="li" key={s.slug} delay={(i % 2) * 40} className={cn('flex', wide && 'sm:col-span-2')}>
                          <ServiceCard
                            service={s}
                            ratio={wide ? 'aspect-[4/3] sm:aspect-[2/1]' : 'aspect-[4/3]'}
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
