import { Link, Navigate, useParams } from 'react-router-dom';
import DetailHeader from '@/components/sections/DetailHeader';
import FaqAccordion from '@/components/sections/FaqAccordion';
import CTASection from '@/components/sections/CTASection';
import ProjectCard from '@/components/ui/ProjectCard';
import MaterialSwatch from '@/components/ui/MaterialSwatch';
import { ArrowCircle, Button, Container, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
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
        back={{ to: `/services#${service.domain}`, label: 'Savoir-faire' }}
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
              Parler de votre projet {service.projectOf}
            </Button>
            <p className="mt-3 text-[13px] text-muted">{CTA.note}</p>
          </div>
        </Reveal>
      </DetailHeader>

      {service.groups?.length > 0 && (
        <section aria-labelledby="scope-title" className="pb-section">
          <Container>
            <Reveal as="h2" id="scope-title" className="t-h2 max-w-[20ch]">
              Ce que nous <span className="t-accent">prenons en charge</span>
            </Reveal>
            <div className="mt-block grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {service.groups.map((g, i) => (
                <Reveal key={g.title} delay={i * 40}>
                  <h3 className="t-caps text-muted">{g.title}</h3>
                  <ul className="mt-3 border-b border-greige">
                    {g.items.map((item) => (
                      <li key={item} className="t-body flex items-center gap-3 border-t border-greige py-2.5 text-ink/85">
                        <span aria-hidden="true" className="h-1 w-1 flex-none rounded-full bg-bronze" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {materials.length > 0 && (
        <section aria-labelledby="materials-title" className="pb-section">
          <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <h2 id="materials-title" className="t-h2">
                Les matériaux
              </h2>
              <p className="mt-4 max-w-[34ch] text-[17px] leading-relaxed text-muted">
                Fournis par nous ou par vous : le devis sépare toujours la fourniture de la pose.
              </p>
              <TextLink to="/materiaux" className="mt-6">
                Tous les matériaux
              </TextLink>
            </Reveal>
            {/* La planche prend la largeur de ses échantillons : deux
                matières ne flottent pas dans un plateau fait pour cinq. */}
            <Reveal delay={40} className="lg:col-span-8">
              <div className="rounded-card border border-greige bg-linen p-4 sm:w-fit sm:max-w-full sm:p-6 lg:p-8">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:flex sm:flex-wrap sm:gap-6">
                  {materials.map((m) => (
                    <MaterialSwatch
                      key={m.id}
                      material={m}
                      nameAs="h3"
                      className="sm:w-40"
                      sizes="(min-width: 640px) 160px, 46vw"
                    />
                  ))}
                </ul>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="jobs-title" className="pb-section">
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
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-8">
              {related.map((p, i) => {
                const wide = related.length % 2 === 1 && i === 0;
                return (
                  <Reveal as="li" key={p.slug} delay={(i % 2) * 40} className={wide ? 'flex sm:col-span-2' : 'flex'}>
                    <ProjectCard
                      project={p}
                      image={landscapeOf(p, service.image)}
                      ratio={wide ? 'aspect-[4/3] sm:aspect-[2/1]' : 'aspect-[4/3]'}
                      sizes={wide ? '(min-width: 1024px) 62vw, 100vw' : '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw'}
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
        <section aria-labelledby="faq-title" className="pb-section">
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
        <section aria-label="Autres métiers" className="pb-section">
          <Container>
            <div className="border-t border-greige pt-10 lg:pt-12">
              <h2 className="t-caps text-muted">Dans le même domaine · {domainLabel(service.domain)}</h2>
              <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="card-link group flex items-center gap-5 rounded-card">
                      <div className="relative aspect-[4/3] w-24 flex-none overflow-hidden rounded-card bg-linen sm:w-28">
                        <img
                          {...imageAttrs(s.image, '112px')}
                          alt=""
                          width={s.imageW}
                          height={s.imageH}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="t-h4">{s.title}</p>
                        <p className="mt-1 text-[14px] leading-snug text-muted">{s.excerpt}</p>
                      </div>
                      <ArrowCircle />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      )}

      <CTASection source={`service_${service.slug}`} to={quote} />
    </>
  );
}
