import { useState } from 'react';
import { Link } from 'react-router-dom';
import HomeHero from '@/components/sections/HomeHero';
import CTASection from '@/components/sections/CTASection';
import ProjectCard from '@/components/ui/ProjectCard';
import { ArrowCircle, Container, Section, SectionHeading, TextLink } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { getProject } from '@/data/projects';
import { DOMAINS, servicesByDomain } from '@/data/services';
import { METHOD } from '@/data/method';
import { BOARD, familyLabel } from '@/data/materials';
import { TESTIMONIALS_VALIDATED } from '@/data/testimonials';
import Testimonials from '@/components/sections/Testimonials';

/**
 * L'accueil répond dans l'ordre aux questions d'un propriétaire qui compare :
 * qui êtes-vous, est-ce bien fait, faites-vous mon chantier, comment ça se
 * passe, avec quoi, avec qui ; puis il demande le devis.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <WhyChaudrel />
      <FeaturedProjects />
      <Domains />
      <MethodMoment />
      <MaterialBoard />
      <Founders />
      {TESTIMONIALS_VALIDATED && <Testimonials />}
      <CTASection source="home" />
    </>
  );
}

/* ---------- 2. Pourquoi Chaudrel : quatre faits validés, entre deux filets ---------- */

const FACTS = [
  { title: `Depuis ${BRAND.founded}`, text: 'Une entreprise de Schaerbeek, sur chantier dans toute la Belgique.' },
  { title: 'Un seul interlocuteur', text: 'Deux fondateurs, du premier rendez-vous à la remise des clés.' },
  { title: 'Devis poste par poste', text: 'Gratuit, sans engagement, fourniture et pose séparées.' },
  { title: BRAND.promises.responseTime, text: 'À chaque demande de devis.' },
];

function WhyChaudrel() {
  return (
    <section aria-labelledby="why-title" className="pt-section">
      <Container>
        <div className="grid gap-x-10 gap-y-8 border-y border-greige py-10 lg:grid-cols-12 lg:py-12">
          <h2 id="why-title" className="t-caps text-bronze-ink lg:col-span-3 lg:pt-2">
            Pourquoi Chaudrel
          </h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 lg:col-span-9 lg:grid-cols-4">
            {FACTS.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 40}>
                <h3 className="t-h4">{f.title}</h3>
                <p className="mt-2 max-w-[28ch] text-[15px] leading-relaxed text-muted">{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ---------- 3. Réalisations : un grand, deux moyens ---------- */

function FeaturedProjects() {
  const big = getProject('abords-et-garages');
  const right = [
    { project: getProject('facades-enduites') },
    { project: getProject('toitures-et-volumes') },
  ];

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading title="Des chantiers," accent="pas des promesses.">
            <TextLink to="/realisations">Toutes les réalisations</TextLink>
          </SectionHeading>
        </Reveal>

        <div className="mt-block grid gap-x-8 gap-y-12 lg:grid-cols-2">
          <Reveal className="flex">
            <ProjectCard
              project={big}
              ratio="aspect-[4/5] lg:aspect-square"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="w-full"
            />
          </Reveal>
          <div className="grid gap-y-12 lg:grid-rows-2 lg:gap-y-8">
            {right.map(({ project }, i) => (
              <Reveal key={project.slug} delay={(i + 1) * 40} className="flex">
                <ProjectCard
                  project={project}
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="w-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- 4. Savoir-faire : trois domaines ----------
   Sur grand écran, une seule grande image à gauche : celle du domaine que
   l'on survole ou que l'on atteint au clavier. Sur téléphone, chaque domaine
   porte la sienne. */

function Domains() {
  const [active, setActive] = useState(DOMAINS[0].id);

  return (
    <Section className="pt-0">
      <Container>
        <Reveal>
          <SectionHeading title="Du sol au toit," accent="jusqu’au jardin.">
            <TextLink to="/services">Tous les métiers</TextLink>
          </SectionHeading>
        </Reveal>

        <div className="mt-block grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="relative hidden min-h-[420px] overflow-hidden rounded-card bg-linen lg:col-span-5 lg:block">
            {DOMAINS.map((d) => (
              <img
                key={d.id}
                {...imageAttrs(d.image, '40vw')}
                alt=""
                width={d.w}
                height={d.h}
                loading="lazy"
                decoding="async"
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-opacity duration-[240ms] ease-out',
                  active === d.id ? 'opacity-100' : 'opacity-0'
                )}
              />
            ))}
          </Reveal>

          <ul className="border-t border-greige lg:col-span-7">
            {DOMAINS.map((d, i) => (
              <Reveal
                as="li"
                key={d.id}
                delay={i * 40}
                className="border-b border-greige py-7 lg:py-9"
                onMouseEnter={() => setActive(d.id)}
                onFocus={() => setActive(d.id)}
              >
                <div className="mb-5 aspect-[16/9] overflow-hidden rounded-card bg-linen lg:hidden">
                  <img
                    {...imageAttrs(d.image, '100vw')}
                    alt={d.alt}
                    width={d.w}
                    height={d.h}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3>
                  <Link
                    to={`/services#${d.id}`}
                    className="card-link group flex items-center justify-between gap-6"
                  >
                    <span
                      className={cn(
                        't-h2 transition-colors duration-hover ease-out',
                        active === d.id ? 'lg:text-ink' : 'lg:text-ink/55'
                      )}
                    >
                      {d.title}
                    </span>
                    <ArrowCircle />
                  </Link>
                </h3>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted">
                  {servicesByDomain(d.id).map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="inline-flex min-h-11 items-center transition-colors duration-hover ease-out hover:text-ink"
                      >
                        <span className="link-line">{s.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- 5. Méthode : le moment sombre ---------- */

function MethodMoment() {
  const plans = METHOD[1];
  return (
    <Section tone="charcoal">
      <Container>
        <Reveal>
          <SectionHeading title="Quatre étapes," accent="du plan aux clés.">
            <TextLink to="/methode" className="text-ivory">
              Notre méthode
            </TextLink>
          </SectionHeading>
        </Reveal>

        <div className="mt-block grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="aspect-[4/3] overflow-hidden rounded-card bg-walnut lg:col-span-5 lg:aspect-auto">
            <img
              {...imageAttrs(plans.image, '(min-width: 1024px) 40vw, 100vw')}
              alt={plans.alt}
              width={plans.w}
              height={plans.h}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[40%_50%]"
            />
          </Reveal>

          <ol className="lg:col-span-7">
            {METHOD.map((step, i) => (
              <Reveal
                as="li"
                key={step.n}
                delay={i * 40}
                className="grid grid-cols-[3rem_1fr] gap-x-5 border-t border-ivory/15 py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_1fr]"
              >
                <span aria-hidden="true" className="font-display text-[1.75rem] leading-none text-gilt">
                  {step.n}
                </span>
                <div>
                  <h3 className="t-h3">{step.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-[16px] leading-relaxed text-mist">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- 6. Planche de matériaux ---------- */

function MaterialBoard() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading title="Des matériaux" accent="choisis avec vous.">
            <TextLink to="/materiaux">Tous les matériaux</TextLink>
          </SectionHeading>
        </Reveal>

        <Reveal className="mt-block rounded-card border border-greige bg-linen p-4 sm:p-6 lg:p-8">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
            {BOARD.map((m) => (
              <li key={m.id}>
                <div className="aspect-square overflow-hidden rounded-card bg-greige shadow-soft">
                  <img
                    {...imageAttrs(m.photo.src, '(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 46vw')}
                    alt={m.photo.alt}
                    width={m.photo.w}
                    height={m.photo.h}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 flex items-center gap-2.5 text-[15px] font-medium leading-snug">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 flex-none rounded-full ring-1 ring-inset ring-ink/10"
                    style={{ backgroundColor: m.tone }}
                  />
                  {m.name}
                </p>
                <p className="t-caps mt-1.5 pl-[1.375rem] text-[11px] text-muted">{familyLabel(m.family)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-greige pt-5 text-[15px] text-muted">
            Matteo vous accompagne dans le choix des matériaux.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ---------- 7. Fondateurs ---------- */

function Founders() {
  return (
    <Section className="pt-0">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <h2 className="t-h2 max-w-[14ch]">
            Deux fondateurs, <span className="t-accent">un seul interlocuteur.</span>
          </h2>
          <TextLink to="/a-propos" className="mt-6">
            Notre histoire
          </TextLink>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
          {BRAND.founders.map((f, i) => (
            <Reveal
              as="li"
              key={f.tel}
              delay={i * 40}
              className="flex flex-col rounded-card border border-greige bg-card p-6 shadow-soft sm:p-7"
            >
              <span
                aria-hidden="true"
                className="t-h3 grid h-14 w-14 place-items-center rounded-full bg-linen text-bronze-ink"
              >
                {f.name[0]}
              </span>
              <h3 className="t-h3 mt-6">{f.name}</h3>
              <p className="mt-1.5 text-[15px] text-muted">{f.role}</p>
              <a
                href={`tel:${f.tel}`}
                aria-label={`Appeler ${f.name} au ${f.number}`}
                onClick={() => track(EVENTS.PHONE_CLICK, { source: 'home_founders' })}
                className="press mt-6 inline-flex min-h-11 w-fit items-center gap-2.5 rounded-full border border-greige px-4 text-[15px] font-medium tabular-nums transition-colors duration-hover ease-out hover:border-ink/40"
              >
                <PhoneIcon width={15} height={15} aria-hidden="true" className="text-bronze-ink" />
                {f.number}
              </a>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
