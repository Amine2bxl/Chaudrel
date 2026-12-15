import { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '@/components/sections/CTASection';
import MaterialSwatch from '@/components/ui/MaterialSwatch';
import { Container, Pills, Section } from '@/components/ui';
import PageHero from '@/components/sections/PageHero';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { BRAND } from '@/data/site';
import { getService } from '@/data/services';
import { MATERIALS, MATERIAL_FAMILIES, materialsByFamily } from '@/data/materials';

const matteo = BRAND.founders.find((f) => f.name === 'Matteo');

/* Ce que dit déjà le site, rien de plus : fourniture au choix, devis
   séparé (questions des métiers), un seul interlocuteur. */
const CHOICE = ['Fournis par nous ou par vous', 'Fourniture et pose séparées', 'Un seul interlocuteur'];

const FAMILIES = MATERIAL_FAMILIES.map((f) => ({ ...f, count: materialsByFamily(f.id).length })).filter((f) => f.count);

/**
 * /materiaux : la matériauthèque. Onze échantillons modélisés en 3D, qui
 * tournent sous la main, filtrés par famille ; le fragment de l'adresse
 * (`#facade`, lien du mur de l'accueil) choisit la famille. Puis Matteo, qui
 * accompagne le choix (D-032).
 */
export default function Materials() {
  const [family, setFamily] = useState('all');

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (FAMILIES.some((f) => f.id === id)) setFamily(id);
  }, []);

  const pick = (id) => {
    setFamily(id);
    window.history.replaceState(null, '', id === 'all' ? window.location.pathname : `#${id}`);
  };

  const chips = [{ id: 'all', title: 'Tout', count: MATERIALS.length }, ...FAMILIES];

  return (
    <>
      <PageHero title="Matériaux" lead="Les matières que nous posons, en volume.">
        <p className="-mt-4 mb-6 text-[0.875rem] text-muted">
          <span className="hidden [@media(hover:hover)]:inline">Survolez un échantillon : il tourne.</span>
          <span className="[@media(hover:hover)]:hidden">Glissez le doigt sur un échantillon : il tourne.</span>
        </p>
        <div role="group" aria-label="Familles de matériaux" className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {chips.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={family === f.id}
              onClick={() => pick(f.id)}
              className={cn(
                'press inline-flex h-10 flex-none items-center gap-2 rounded-full px-4 text-[0.875rem] font-medium ring-1 ring-inset transition-colors duration-hover ease-out',
                family === f.id
                  ? 'bg-ink text-ivory ring-ink'
                  : 'bg-ink/[0.06] text-ink/85 ring-ink/[0.08] hover:bg-ink/[0.1]'
              )}
            >
              {f.title}
              <span className={cn('text-[0.75rem] tabular-nums', family === f.id ? 'text-ivory/70' : 'text-muted')}>
                {f.count}
              </span>
            </button>
          ))}
        </div>
      </PageHero>

      <section aria-label="Échantillons" className="sec pb-section">
        <Container>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10">
            {MATERIALS.map((m) => (
              <MaterialSwatch key={m.id} material={m} nameAs="h2" hidden={family !== 'all' && m.family !== family}>
                <p className="mt-1 text-[0.875rem] leading-snug text-muted">{m.line}</p>
                <p className="mt-1.5 text-[0.8125rem] leading-6">
                  <span className="sr-only">Métiers : </span>
                  {m.services
                    .map(getService)
                    .filter(Boolean)
                    .map((s, i) => (
                      <Fragment key={s.slug}>
                        {i > 0 && <span aria-hidden="true" className="text-muted"> · </span>}
                        <Link to={`/services/${s.slug}`} className="link-under text-bronze-ink">
                          {s.title}
                        </Link>
                      </Fragment>
                    ))}
                </p>
              </MaterialSwatch>
            ))}
          </ul>
        </Container>
      </section>

      <Section tone="umber" aria-labelledby="choice-title">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Les plans de Matteo et les échantillons sur la table : l'image
              d'ambiance qui dit « choisir ensemble ». */}
          <Reveal className="overflow-hidden rounded-frame lg:col-span-6">
            <img
              {...imageAttrs('/photos/plans-table.webp', '(min-width: 1024px) 46vw, 100vw')}
              alt="Plan d’étage déroulé sur une table en chêne, échantillons de pierre, de bois et de laiton"
              width="1344"
              height="756"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal as="h2" id="choice-title" className="t-h2 max-w-[14ch]">
              Choisis <span className="t-accent">avec vous.</span>
            </Reveal>
            <Reveal as="p" delay={40} className="t-lead mt-3 max-w-[40ch] text-muted">
              Matteo vous aide à choisir, plans en main.
            </Reveal>
            <Reveal delay={80}>
              <Pills items={CHOICE} className="mt-6" />
            </Reveal>
            {matteo && (
              <Reveal delay={120} className="mt-7">
                <a
                  href={`tel:${matteo.tel}`}
                  aria-label={`Appeler Matteo au ${matteo.number}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'materials_matteo' })}
                  className="press inline-flex h-12 items-center gap-2.5 rounded-btn border border-ink/25 px-6 text-[0.9375rem] font-medium transition-colors duration-hover ease-out hover:border-ink/60"
                >
                  <PhoneIcon width={16} height={16} aria-hidden="true" className="text-bronze-ink" />
                  Appeler Matteo
                  <span className="tabular-nums text-muted">{matteo.number}</span>
                </a>
              </Reveal>
            )}
          </div>
        </Container>
      </Section>

      <CTASection source="materials" />
    </>
  );
}
