import { Navigate, useParams } from 'react-router-dom';
import DetailHeader from '@/components/sections/DetailHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import MaterialSwatch from '@/components/ui/MaterialSwatch';
import PhotoStrip from '@/components/ui/PhotoStrip';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { Button, Container, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { useContactDialog } from '@/lib/contactDialog';
import { cn, sentence } from '@/lib/utils';
import { BRAND, CTA } from '@/data/site';
import { DOMAINS, domainLabel, getService, servicesByDomain } from '@/data/services';
import { materialsForService } from '@/data/materials';
import { landscapeOf, projectsForService } from '@/data/projects';
import Zig, { ZIG, ZigPart, ZigPhoto } from '@/components/sections/Zig';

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

/* Image de repli de la rangée « Ce que nous prenons en charge » quand le
   métier n'a ni inspiration ni chantier photographié : les plans de Matteo,
   le début de tout projet (ambiance, jamais légendée comme un chantier). */
const PLANS = { src: '/photos/plans-table.webp', alt: '', w: 2880, h: 1620 };

/**
 * Page métier (D-054), la même pour les neuf métiers, en zigzag : chaque
 * rangée pose un texte d'un côté et une image de l'autre, en alternance, et
 * chaque texte suit le même trio titre · sous-titre · paragraphe (ZIG).
 * L'ouverture (texte, photo), ce que nous prenons en charge (image à gauche,
 * un sous-titre et une phrase par groupe de postes), les matériaux
 * (échantillons à droite), les autres métiers du domaine, un appel discret.
 */
export default function Service() {
  const { slug } = useParams();
  const service = getService(slug);
  const { openDialog } = useContactDialog();

  if (!service) {
    const moved = LEGACY_SLUGS[slug];
    return <Navigate to={moved ? `/services/${moved}` : '/services'} replace />;
  }

  const quote = `/devis?metier=${service.slug}`;
  const materials = materialsForService(service.slug);
  const domain = DOMAINS.find((d) => d.id === service.domain);
  const siblings = servicesByDomain(service.domain).filter((s) => s.slug !== service.slug);
  const gallery = service.gallery ?? [];
  // Sans inspiration : les vrais chantiers du métier, sinon les plans.
  const jobs = projectsForService(service.slug, 2)
    .map((p) => landscapeOf(p, service.image))
    .filter((im) => im.src !== service.image);

  const scopeVisual =
    gallery.length > 1 ? (
      <figure className="halo">
        <PhotoStrip
          photos={gallery}
          maxH={gallery.length > 2 ? 16 : 24}
          lead={gallery.length > 2 ? 'always' : false}
          sizes="(min-width: 1320px) 520px, (min-width: 1024px) 40vw, 70vw"
        />
        <figcaption className="t-caps mt-3 text-muted">Inspirations</figcaption>
      </figure>
    ) : gallery.length === 1 ? (
      <ZigPhoto {...gallery[0]} caption="Inspiration" />
    ) : jobs.length ? (
      <ZigPhoto {...jobs[0]} caption="Sur nos chantiers" />
    ) : (
      <ZigPhoto {...PLANS} />
    );

  return (
    <>
      <DetailHeader
        back={{ to: `/services#${service.domain}`, label: 'Nos métiers' }}
        title={service.title}
        facts={domainLabel(service.domain)}
        image={{ src: service.image, alt: service.imageAlt, w: service.imageW, h: service.imageH }}
      >
        <Reveal delay={120}>
          <p className={ZIG.text}>{service.intro}</p>
          <div className="mt-7">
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
        <Zig flip labelledBy="scope-title" visual={scopeVisual} className="seam">
          <h2 id="scope-title" className={ZIG.title}>
            Ce que nous prenons en charge
          </h2>
          <div className="mt-6 space-y-5">
            {service.groups.map((g) => (
              <ZigPart key={g.title} sub={g.title}>
                {sentence(g.items)}
              </ZigPart>
            ))}
          </div>
        </Zig>
      )}

      {materials.length > 0 && (
        <Zig
          labelledBy="materials-title"
          visual={
            <ul
              className={cn(
                'grid grid-cols-2 gap-x-4 gap-y-7 lg:ml-auto lg:max-w-[40rem]',
                materials.length > 2 && 'sm:grid-cols-3',
              )}
            >
              {materials.map((m) => (
                <MaterialSwatch key={m.id} material={m} nameAs="h3" />
              ))}
            </ul>
          }
        >
          <h2 id="materials-title" className={ZIG.title}>
            Les matériaux
          </h2>
          <p className={cn(ZIG.sub, 'mt-3')}>Fournis par nous ou par vous</p>
          <p className={cn(ZIG.text, 'mt-4')}>Le devis distingue toujours la fourniture de la pose.</p>
          <TextLink to="/materiaux" className="mt-6">
            Tous les matériaux
          </TextLink>
        </Zig>
      )}

      {siblings.length > 0 && (
        <section aria-labelledby="siblings-title" className="sec seam py-section">
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div>
                <h2 id="siblings-title" className={ZIG.title}>
                  Dans le même domaine
                </h2>
                <p className={cn(ZIG.sub, 'mt-3')}>{domain?.title}</p>
                {domain?.line && <p className={cn(ZIG.text, 'mt-4')}>{domain.line}</p>}
              </div>
              <TextLink to={`/services#${service.domain}`}>Tous les métiers</TextLink>
            </Reveal>
            <ul
              className={cn(
                'mt-block grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6',
                siblings.length === 1 && 'max-w-2xl',
                siblings.length === 2 && 'lg:max-w-[56rem]',
                siblings.length >= 3 && 'lg:grid-cols-3'
              )}
            >
              {siblings.map((s, i) => {
                const wide = siblings.length === 1 || (siblings.length === 3 && i === 0);
                return (
                  <Reveal as="li" key={s.slug} delay={i * 40} className={cn(wide && 'col-span-2 lg:col-span-1')}>
                    <ServiceCard
                      service={s}
                      small={wide ? false : 'mobile'}
                      ratio={wide ? 'aspect-[16/9] lg:aspect-[4/3]' : 'aspect-[4/3]'}
                      sizes={`(min-width: 1024px) ${siblings.length >= 3 ? '30vw' : '42vw'}, ${wide ? '100vw' : '50vw'}`}
                    />
                  </Reveal>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      {/* Appel discret (D-053) : une ligne, pas une section de plus. */}
      <section aria-label="Demander un devis" className="sec pb-section">
        <Container>
          <Reveal className="halo flex flex-col gap-5 rounded-card border border-ink/[0.1] bg-walnut/40 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
            <p className="t-h3 text-ink">Un projet {service.projectOf}&nbsp;?</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button
                to={quote}
                arrow
                onClick={() => track(EVENTS.QUOTE_CTA, { source: `service_${service.slug}_strip` })}
              >
                {CTA.label}
              </Button>
              <button
                type="button"
                onClick={() => openDialog(`service_${service.slug}`)}
                className="press group inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium"
              >
                <PhoneIcon width={16} height={16} aria-hidden="true" className="text-gilt" />
                <span className="link-line pb-0.5">Appeler {BRAND.founders[0].name}</span>
              </button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
