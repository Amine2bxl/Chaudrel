import { Link, Navigate, useParams } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import ProjectGrid from '@/components/sections/ProjectGrid';
import FaqAccordion from '@/components/sections/FaqAccordion';
import ProjectStart from '@/components/sections/ProjectStart';
import { ArrowIcon, Button, Container, Section, SectionHead } from '@/components/ui';
import { EVENTS, track } from '@/lib/analytics';
import { SERVICES, getService } from '@/data/services';
import { projectsForTags } from '@/data/projects';

/**
 * Anciens métiers de la V1 vers les métiers réels : ces URL ont pu être
 * indexées ou partagées, elles mènent au métier qui couvre ces travaux.
 */
const LEGACY_SLUGS = {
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

export default function Service() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) {
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/services/${moved}` : '/services'} replace />;
  }

  const related = projectsForTags(service.projectTags || [], 3);
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero title={`${service.title}.`} lead={service.intro} image={service.image}>
        <Button
          to={`/devis?projet=${service.slug}`}
          size="lg"
          arrow
          onClick={() => track(EVENTS.QUOTE_CTA, { source: `service_${service.slug}_hero` })}
        >
          Estimer ce projet
        </Button>
      </PageHero>

      {service.groups?.length > 0 && (
        <Section tone="stone">
          <Container>
            <h2 className="t-h2">Ce que nous faisons.</h2>
            <div className="mt-block grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {service.groups.map((g) => (
                <div key={g.title} className="border-t border-ink/20 pt-6">
                  <h3 className="t-h3 uppercase">{g.title}</h3>
                  <ul className="mt-5 grid gap-2.5">
                    {g.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[16px] text-ink/80">
                        <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 flex-none rounded-full bg-bronze" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {related.length > 0 && (
        <Section>
          <Container>
            <SectionHead title="Sur le chantier." lead="Des réalisations de ce type, photographiées sur place." />
            <ProjectGrid projects={related} className="mt-block" />
          </Container>
        </Section>
      )}

      {service.faqs?.length > 0 && (
        <Section tone={related.length > 0 ? 'stone' : 'paper'}>
          <Container className="grid gap-10 lg:grid-cols-12">
            <h2 className="t-h2 lg:col-span-4">Vos questions.</h2>
            <FaqAccordion items={service.faqs} className="lg:col-span-8" />
          </Container>
        </Section>
      )}

      <Section>
        <Container>
          <h2 className="t-h3 uppercase">Nos autres métiers</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group inline-flex h-12 items-center gap-3 rounded-md border border-ink/15 px-4 text-[15px] font-semibold transition-[border-color,background-color,transform] duration-200 ease-soft hover:-translate-y-px hover:border-ink/40 hover:bg-ink/[0.03] active:scale-[0.97]"
                >
                  {s.title}
                  <ArrowIcon size={12} className="transition-transform duration-300 ease-soft group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProjectStart source={`service_${service.slug}`} />
    </>
  );
}
