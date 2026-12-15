import { Navigate, useParams } from 'react-router-dom';
import DetailHeader from '@/components/sections/DetailHeader';
import FaqAccordion from '@/components/sections/FaqAccordion';
import CTASection from '@/components/sections/CTASection';
import ProjectCard from '@/components/ui/ProjectCard';
import ServiceCard from '@/components/ui/ServiceCard';
import MaterialSwatch from '@/components/ui/MaterialSwatch';
import { Button, Container, Pills, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { CTA } from '@/data/site';
import { domainLabel, getService, servicesByDomain } from '@/data/services';
import { landscapeOf, projectsByDomain, projectsForService } from '@/data/projects';
import { materialsForService } from '@/data/materials';

/**
 * Anciens métiers de la V1 vers les métiers réels.
 *
 * Ces URL ont pu être indexées ou partagées : elles pointent vers le métier
 * qui couvre réellement ces travaux, plutôt que de renvoyer tout le monde sur
 * l'index. Cuisines et salles de bain ont retrouvé leur page (D-035).
 */
const LEGACY_SLUGS = {
  cuisine: 'cuisines',
  'salle-de-bain': 'salles-de-bain',
  peinture: 'finitions-interieures',
  'sols-et-revetements': 'finitions-interieures',
  menuiserie: 'finitions-interieures',
  'amenagement-interieur': 'finitions-interieures',
  electricite: 'renovation-complete',
  plomberie: 'renovation-complete',
  jardin: 'amenagement-exterieur',
  nettoyage: 'renovation-complete',
};

/**
 * Page métier : ouverture et appel prérempli, ce que nous prenons en charge,
 * les matériaux du métier, les chantiers liés (masqués s'il n'y en a pas),
 * les questions, les autres métiers du domaine, l'appel final.
 */
export default function Service() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) {
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/services/${moved}` : '/services'} replace />;
  }

  const quote = `/devis?metier=${service.slug}`;
  const materials = materialsForService(service.slug);
  const related = projectsForService(service.slug, 3);
  const domainJobs = projectsByDomain(service.domain).length;
  const siblings = servicesByDomain(service.domain).filter((s) => s.slug !== service.slug);

  return (
    <>
      <DetailHeader
        back={{ to: `/services#${service.domain}`, label: 'Nos métiers' }}
        title={service.title}
        facts={domainLabel(service.domain)}
        image={{ src: service.image, alt: service.imageAlt, w: service.imageW, h: service.imageH }}
      >
        <Reveal delay={120}>
          <p className="t-lead max-w-[38ch] text-ink/85">{service.intro}</p>
          <div className="mt-8">
            <Button
              to={quote}
              size="lg"
              arrow
              wrap
              onClick={() => track(EVENTS.QUOTE_CTA, { source: `service_${service.slug}_hero` })}
            >
              Demander un devis {service.projectOf}
            </Button>
            <p className="mt-3 text-[max(12px,0.8125rem)] text-muted">{CTA.note}</p>
          </div>
        </Reveal>
      </DetailHeader>

      {service.groups?.length > 0 && (
        <section aria-labelledby="scope-title" className="sec py-section">
          <Container>
            <Reveal as="h2" id="scope-title" className="t-h2 max-w-[20ch]">
              Ce que nous <span className="t-accent">prenons en charge</span>
            </Reveal>
            <div className="mt-block grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {service.groups.map((g, i) => (
                <Reveal key={g.title} delay={i * 40}>
                  <h3 className="t-caps text-muted">{g.title}</h3>
                  <Pills items={g.items} className="mt-3" />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Inspirations : ambiances du métier, titrées comme telles pour ne pas se
          lire comme nos chantiers (D-033, D-051). */}
      {service.gallery?.length > 0 && (
        <section aria-labelledby="gallery-title" className="sec pb-section">
          <Container>
            <h2 id="gallery-title" className="t-caps text-muted">
              Inspirations
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
              {service.gallery.map((g, i) => {
                const wide = service.gallery.length % 2 === 1 && i === 0;
                return (
                  <Reveal as="li" key={g.src} delay={(i % 2) * 40} className={wide ? 'col-span-2' : undefined}>
                    <img
                      {...imageAttrs(g.src, wide ? '(min-width: 1320px) 1320px, 100vw' : '(min-width: 1320px) 660px, 50vw')}
                      alt={g.alt}
                      width={g.w}
                      height={g.h}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'w-full rounded-card bg-linen object-cover',
                        wide ? 'aspect-[4/3] sm:aspect-[21/9]' : 'aspect-[4/5] sm:aspect-[4/3]'
                      )}
                    />
                  </Reveal>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      {materials.length > 0 && (
        <section aria-labelledby="materials-title" className="sec py-section">
          <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <h2 id="materials-title" className="t-h2">
                Les matériaux
              </h2>
              <p className="mt-3 max-w-[34ch] text-muted">Fournis par nous ou par vous.</p>
              <TextLink to="/materiaux" className="mt-6">
                Tous les matériaux
              </TextLink>
            </Reveal>
            {/* La planche prend la largeur de ses échantillons : deux
                matières ne flottent pas dans un plateau fait pour cinq. */}
            <Reveal delay={40} className="lg:col-span-8">
              <div>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:flex sm:flex-wrap sm:gap-6">
                  {materials.map((m) => (
                    <MaterialSwatch
                      key={m.id}
                      material={m}
                      nameAs="h3"
                      className="sm:w-44"
                    />
                  ))}
                </ul>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="jobs-title" className="sec py-section">
          <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <h2 id="jobs-title" className="t-h2">
                Sur nos chantiers
              </h2>
              {domainJobs > related.length && (
                <TextLink to={`/realisations?domaine=${service.domain}`} className="mt-6">
                  Tous les chantiers · {domainLabel(service.domain)}
                </TextLink>
              )}
            </Reveal>
            {/* Comme les métiers : par deux, un nombre impair ouvre sur une
                carte large. */}
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
              {related.map((p, i) => {
                const wide = related.length % 2 === 1 && i === 0;
                return (
                  <Reveal as="li" key={p.slug} delay={(i % 2) * 40} className={wide ? 'col-span-2 flex' : 'flex'}>
                    <ProjectCard
                      project={p}
                      image={landscapeOf(p, service.image)}
                      small={!wide}
                      ratio={wide ? 'aspect-[4/3] sm:aspect-[2/1]' : 'aspect-[4/5] sm:aspect-[4/3]'}
                      sizes={wide ? '(min-width: 1024px) 62vw, 100vw' : '(min-width: 1024px) 31vw, 50vw'}
                      className="w-full"
                    />
                  </Reveal>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      {service.faqs?.length > 0 && (
        <section aria-labelledby="faq-title" className="sec py-section">
          <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <Reveal as="h2" id="faq-title" className="t-h2 lg:col-span-4">
              Vos questions
            </Reveal>
            <Reveal delay={40} className="lg:col-span-8">
              <FaqAccordion items={service.faqs} />
            </Reveal>
          </Container>
        </section>
      )}

      {siblings.length > 0 && (
        <section aria-labelledby="siblings-title" className="sec py-section">
          <Container>
            <h2 id="siblings-title" className="t-caps text-muted">
              Dans le même domaine · {domainLabel(service.domain)}
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <ServiceCard service={s} small ratio="aspect-[4/3]" sizes="(min-width: 1024px) 22vw, 46vw" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CTASection source={`service_${service.slug}`} to={quote} />
    </>
  );
}
