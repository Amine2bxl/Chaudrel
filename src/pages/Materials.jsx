import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '@/components/sections/CTASection';
import MaterialSwatch from '@/components/ui/MaterialSwatch';
import { Container, PageHeader, Section } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { getService } from '@/data/services';
import { MATERIAL_FAMILIES, materialsByFamily } from '@/data/materials';

const matteo = BRAND.founders.find((f) => f.name === 'Matteo');

/* Ce que dit déjà le site, rien de plus : fourniture au choix et devis
   séparé (questions des métiers), un seul interlocuteur. */
const CHOICE = [
  { title: 'Fournis par nous ou par vous', text: 'Nous pouvons fournir les matériaux ou poser les vôtres.' },
  { title: 'Fourniture et pose séparées', text: 'Le devis les distingue, poste par poste.' },
  { title: 'Un seul interlocuteur', text: 'Du premier rendez-vous à la remise des clés.' },
];

/**
 * /materiaux : les matières que nous posons, par famille, et les métiers où
 * elles servent ; puis Matteo, qui accompagne le choix (D-032).
 * Les gros plans sont des recadrages d'ambiance (docs/PHOTOS.md), jamais
 * présentés comme un chantier.
 */
export default function Materials() {
  const families = MATERIAL_FAMILIES.map((f) => ({ ...f, items: materialsByFamily(f.id) })).filter((f) => f.items.length);

  return (
    <>
      <PageHeader title="Matériaux" className="pb-10 lg:pb-12">
        <Reveal as="p" delay={40} className="t-lead mt-6 max-w-[40ch] text-muted">
          Les matières que nous posons, famille par famille, et les métiers où elles servent.
        </Reveal>
        <nav aria-label="Familles de matériaux" className="mt-10 border-b border-greige pb-6">
          <ul className="flex flex-wrap gap-2">
            {families.map((f) => (
              <li key={f.id}>
                <a
                  href={`#${f.id}`}
                  className="press inline-flex h-11 items-center gap-2.5 rounded-full border border-greige bg-card/60 px-5 text-[14px] font-medium transition-colors duration-hover ease-out hover:border-ink/40"
                >
                  {f.title}
                  <span className="text-[12px] tabular-nums text-muted">{f.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="space-y-16 pb-section lg:space-y-20">
        {families.map((f) => (
          <section key={f.id} id={f.id} aria-labelledby={`${f.id}-title`}>
            <Container>
              <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
                <Reveal as="h2" id={`${f.id}-title`} className="t-h3 lg:col-span-3 lg:pt-6">
                  {f.title}
                </Reveal>
                <Reveal delay={40} className="rounded-card border border-greige bg-linen p-4 sm:p-6 lg:col-span-9 lg:p-8">
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:gap-x-6">
                    {f.items.map((m) => (
                      <MaterialSwatch
                        key={m.id}
                        material={m}
                        nameAs="h3"
                        ratio="aspect-[4/3]"
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 46vw"
                      >
                        <p className="mt-2 text-[14px] leading-snug text-muted sm:pl-[1.375rem]">{m.line}</p>
                        <p className="mt-2 text-[13px] leading-6 sm:pl-[1.375rem]">
                          <span className="sr-only">Métiers : </span>
                          {m.services
                            .map(getService)
                            .filter(Boolean)
                            .map((s, i) => (
                              <Fragment key={s.slug}>
                                {i > 0 && <span aria-hidden="true" className="text-taupe"> · </span>}
                                <Link to={`/services/${s.slug}`} className="link-under">
                                  {s.title}
                                </Link>
                              </Fragment>
                            ))}
                        </p>
                      </MaterialSwatch>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <Section tone="walnut" aria-labelledby="choice-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="aspect-[4/5] overflow-hidden rounded-card bg-charcoal lg:col-span-5">
            <img
              {...imageAttrs('/photos/mur-en-couches.webp', '(min-width: 1024px) 38vw, 100vw')}
              alt="Coupe d'un mur : plâtre, bloc, isolant, brique de parement et châssis"
              width="895"
              height="1120"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal as="h2" id="choice-title" className="t-h1 max-w-[12ch]">
              Choisis <span className="t-accent">avec vous.</span>
            </Reveal>
            <Reveal as="p" delay={40} className="t-lead mt-6 max-w-[40ch] text-mist">
              Matteo, cofondateur, dessine les plans et vous accompagne dans le choix des matériaux.
            </Reveal>
            <ul className="mt-10">
              {CHOICE.map((c, i) => (
                <Reveal as="li" key={c.title} delay={80 + i * 40} className="border-t border-ivory/15 py-5">
                  <h3 className="t-h4">{c.title}</h3>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-mist">{c.text}</p>
                </Reveal>
              ))}
            </ul>
            {matteo && (
              <Reveal delay={200} className="mt-6">
                <a
                  href={`tel:${matteo.tel}`}
                  aria-label={`Appeler Matteo au ${matteo.number}`}
                  onClick={() => track(EVENTS.PHONE_CLICK, { source: 'materials_matteo' })}
                  className="press inline-flex h-12 items-center gap-2.5 rounded-full border border-ivory/30 px-6 text-[15px] font-medium transition-colors duration-hover ease-out hover:border-ivory/70"
                >
                  <PhoneIcon width={16} height={16} aria-hidden="true" className="text-gilt" />
                  Appeler Matteo
                  <span className="tabular-nums text-mist">{matteo.number}</span>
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
