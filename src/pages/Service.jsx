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
import { cn } from '@/lib/utils';
import { BRAND, CTA } from '@/data/site';
import { domainLabel, getService, servicesByDomain } from '@/data/services';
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
 * Page métier (D-053), la même pour les neuf métiers : l'ouverture (photo au
 * vrai format, texte, devis prérempli), ce que nous prenons en charge (les
 * postes en phrases continues, à côté des photos d'inspiration), les
 * matériaux, les autres métiers du domaine, un appel discret. Plus de
 * chantiers liés ni de questions ici : ils vivent sur /realisations et /faq.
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
  const siblings = servicesByDomain(service.domain).filter((s) => s.slug !== service.slug);
  const gallery = service.gallery ?? [];
  // Une ou deux photos tiennent à côté du texte ; trois passent dessous, en bande.
  const side = gallery.length > 0 && gallery.length < 3;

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
        <section aria-labelledby="scope-title" className="sec seam py-section">
          <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className={side ? 'lg:col-span-5' : 'lg:col-span-12'}>
              <Reveal as="h2" id="scope-title" className="t-h2 max-w-[20ch]">
                Ce que nous <span className="t-accent">prenons en charge</span>
              </Reveal>
              <div
                className={cn(
                  'mt-8 grid gap-x-12 gap-y-8',
                  !side && 'sm:grid-cols-2',
                  !side && service.groups.length > 2 && 'lg:grid-cols-3'
                )}
              >
                {service.groups.map((g, i) => (
                  <Reveal key={g.title} delay={i * 40}>
                    <h3 className="t-sub">{g.title}</h3>
                    <ul className="scope-flow mt-3 max-w-[30ch] font-display text-[clamp(1.375rem,1.2rem+0.6vw,1.75rem)] leading-[1.3] text-ink">
                      {g.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Inspirations : ambiances du métier, titrées comme telles pour ne
                pas se lire comme nos chantiers (D-033, D-051). */}
            {gallery.length > 0 && (
              <Reveal
                as="figure"
                delay={80}
                className={cn('halo', side ? 'lg:col-span-7 lg:self-center' : 'lg:col-span-12')}
              >
                <PhotoStrip
                  photos={gallery}
                  maxH={side ? 26 : 19}
                  lead={gallery.length > 2}
                  sizes={
                    side
                      ? '(min-width: 1320px) 760px, (min-width: 1024px) 56vw, 100vw'
                      : '(min-width: 1024px) 40vw, 100vw'
                  }
                  className={side ? 'lg:ml-auto' : undefined}
                />
                <figcaption className={cn('t-caps mt-3 text-muted', side && 'lg:text-right')}>Inspirations</figcaption>
              </Reveal>
            )}
          </Container>
        </section>
      )}

      {materials.length > 0 && (
        <section aria-labelledby="materials-title" className="sec py-section">
          <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-4 lg:self-start">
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
            <Reveal delay={40} className="halo lg:col-span-8">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:flex sm:flex-wrap sm:gap-6">
                {materials.map((m) => (
                  <MaterialSwatch key={m.id} material={m} nameAs="h3" className="sm:w-44" />
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      )}

      {siblings.length > 0 && (
        <section aria-labelledby="siblings-title" className="sec seam py-section">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <h2 id="siblings-title" className="t-sub">
                Dans le même domaine · {domainLabel(service.domain)}
              </h2>
              <TextLink to="/services">Tous les métiers</TextLink>
            </div>
            <ul
              className={cn(
                'mt-6 grid grid-cols-2 gap-3 sm:gap-4',
                siblings.length === 1 && 'max-w-xl',
                siblings.length === 2 && 'lg:max-w-[52rem]',
                siblings.length >= 3 && 'lg:grid-cols-3'
              )}
            >
              {siblings.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.slug}
                  delay={i * 40}
                  className={cn(
                    siblings.length === 1 && 'col-span-2',
                    siblings.length === 3 && i === 0 && 'max-lg:col-span-2'
                  )}
                >
                  <ServiceCard
                    service={s}
                    small="mobile"
                    ratio={
                      siblings.length === 3 && i === 0
                        ? 'aspect-[16/9] lg:aspect-[16/10]'
                        : 'aspect-[4/3] lg:aspect-[16/10]'
                    }
                    sizes="(min-width: 1024px) 30vw, 46vw"
                  />
                </Reveal>
              ))}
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
