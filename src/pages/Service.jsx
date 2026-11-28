import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
import FaqAccordion from '@/components/sections/FaqAccordion';
import House3D, { CAMERAS, SERVICE_CAMERA, SERVICE_PARTS } from '@/components/sections/House3D';
import { Button, Container, Panel, PhotoSlot, Section, SectionHeading, TextLink } from '@/components/ui';
import { Chip } from '@/components/layout/ContactList';
import { CheckIcon, HouseIcon, SERVICE_ICONS } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { SERVICES, getService } from '@/data/services';
import { projectsForService } from '@/data/projects';
import { BRAND } from '@/data/site';
import { cn } from '@/lib/utils';

/**
 * Anciens métiers de la V1 (découpage par pièce ou par corps de métier) vers
 * le métier qui couvre réellement ces travaux. Redirigés aussi en 301 par
 * vercel.json.
 */
export const LEGACY_SERVICE_SLUGS = {
  cuisine: 'finitions-interieures',
  'salle-de-bain': 'finitions-interieures',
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
 * Page métier, dans la disposition de la PR #7 : la barre des six métiers,
 * la photo et la maquette côte à côte dès l'arrivée, la carte « valeur » et
 * le devis, les postes cochés. La refonte ajoute la façon de faire, les
 * chantiers liés et les questions du métier.
 */
export default function Service() {
  const { slug } = useParams();
  const service = getService(slug);
  const tabs = useRef(null);

  // Sur mobile, la barre des métiers défile : on y amène le métier en cours.
  useEffect(() => {
    const ul = tabs.current;
    const on = ul?.querySelector('[aria-current="page"]')?.parentElement;
    if (on) ul.scrollLeft = on.offsetLeft - (ul.clientWidth - on.offsetWidth) / 2;
  }, [slug]);

  if (!service) {
    const to = LEGACY_SERVICE_SLUGS[slug];
    return <Navigate to={to ? `/services/${to}` : '/services'} replace />;
  }
  const related = projectsForService(service.slug, 3);
  const Icon = SERVICE_ICONS[service.slug] || HouseIcon;

  return (
    <>
      <PageHeader
        title={service.title}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Services', to: '/services' }, { label: service.title }]}
      />

      {/* Les six métiers, toujours visibles : on passe de l'un à l'autre en un geste. */}
      <nav aria-label="Nos métiers" className="border-b border-ink/10">
        <Container>
          <ul
            ref={tabs}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:py-4"
          >
            {SERVICES.map((s) => {
              const on = s.slug === service.slug;
              const I = SERVICE_ICONS[s.slug] || HouseIcon;
              return (
                <li key={s.slug} className="flex-none">
                  <Link
                    to={`/services/${s.slug}`}
                    aria-current={on ? 'page' : undefined}
                    className={cn(
                      't-small flex items-center gap-2 rounded-full border px-4 py-2 transition-colors duration-fast',
                      on
                        ? 'border-gold/60 bg-gold/[0.12] text-ink'
                        : 'border-ink/10 text-ink/70 hover:border-ink/25 hover:text-ink'
                    )}
                  >
                    <I size={16} className={on ? 'text-gold-light' : 'text-ink/60'} />
                    {s.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </nav>

      {/* Côte à côte dès l'arrivée : la vraie photo du métier (ou l'emplacement
          de la photo attendue) et la maquette qui montre où il intervient. */}
      <section className="pt-3 sm:pt-6 lg:pt-8">
        <Container>
          <Reveal>
            <Panel pad="p-3 sm:p-4" className="grid gap-3 sm:gap-4 lg:grid-cols-2">
              {service.image ? (
                <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-sand lg:aspect-[16/11]">
                  <img
                    {...imageAttrs(service.image.src, '(min-width: 1024px) 46vw, 100vw')}
                    alt={service.image.alt}
                    width={service.image.w}
                    height={service.image.h}
                    fetchpriority="high"
                    decoding="async"
                    style={service.image.position ? { objectPosition: service.image.position } : undefined}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <PhotoSlot ratio="aspect-[16/10] lg:aspect-[16/11]" subject={service.missingPhoto} />
              )}
              <House3D
                live
                lit={new Set(SERVICE_PARTS[service.slug] ?? [])}
                camera={CAMERAS[SERVICE_CAMERA[service.slug]]}
                className="[--h3-fit:40] [--h3-ratio:16/10] lg:[--h3-fit:37] lg:[--h3-ratio:16/11]"
              />
            </Panel>
          </Reveal>
        </Container>
      </section>

      {/* Ce qu'on y gagne et le devis à gauche ; les postes, à droite. */}
      <Section className="pt-6 md:pt-6 lg:pt-8">
        <Container className="grid gap-5 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <Panel pad="p-7 sm:p-10">
              <Chip icon={Icon} accent />
              <p className="mt-6 font-display text-[1.9rem] leading-[1.15] text-ink sm:text-[2.25rem]">
                {service.excerpt}
              </p>
              <p className="t-body mt-5 text-ink/75">{service.intro}</p>
              <Button
                to={`/devis?metier=${service.slug}`}
                size="lg"
                arrow
                className="mt-8"
                data-page-cta
                onClick={() => track(EVENTS.QUOTE_CTA, { source: `service_${service.slug}` })}
              >
                Demander un devis gratuit
              </Button>
              <p className="t-small mt-4 text-ink/60">
                {BRAND.promises.quote} · {BRAND.zone}
              </p>
            </Panel>
          </Reveal>

          <div className="grid content-start gap-5 lg:col-span-7">
            {service.groups.map((g, i) => (
              <Reveal key={g.title} delay={i * 80}>
                <Panel pad="p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-[1.5rem] leading-tight text-ink">{g.title}</h2>
                    <span className="t-label flex-none tabular-nums text-gold-light">
                      {g.items.length} {g.items.length > 1 ? 'postes' : 'poste'}
                    </span>
                  </div>
                  <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {g.items.map((item) => (
                      <li key={item} className="t-body flex items-start gap-3 text-ink/80">
                        <CheckIcon size={18} className="mt-[3px] flex-none text-gold-light" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Panel>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <SectionHeading title="Comment nous l’abordons." />
          <ol className="mt-block grid gap-5 sm:grid-cols-2">
            {service.approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 2) * 80}>
                <Panel pad="p-6 sm:p-8" className="h-full">
                  <span className="block font-display text-[2.25rem] leading-none text-ink/25 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-[1.4rem] leading-tight text-ink">{a.title}</h3>
                  <p className="t-body mt-3 text-ink/75">{a.text}</p>
                </Panel>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {related.length > 0 && (
        <ProjectCarousel
          projects={related}
          sectionLabel="Sur le chantier"
          title="Des chantiers de ce type."
          link={{ label: 'Toutes les réalisations', to: `/realisations?metier=${service.slug}` }}
        />
      )}

      {service.faqs?.length > 0 && (
        <Section className={related.length ? 'pt-0 md:pt-0 lg:pt-0' : ''}>
          <Container>
            <SectionHeading title="Vos questions.">
              <TextLink to="/faq" className="flex-none">
                Toutes les questions
              </TextLink>
            </SectionHeading>
            <FaqAccordion items={service.faqs} className="mt-block" />
          </Container>
        </Section>
      )}
    </>
  );
}
