import { Link, Navigate, useParams } from "react-router-dom";
import PageHeader from "@/components/sections/PageHeader";
import House3D, {
  CAMERAS,
  SERVICE_CAMERA,
  SERVICE_PARTS,
} from "@/components/sections/House3D";
import FaqList from "@/components/sections/FaqList";
import {
  ArrowGlyph,
  Button,
  Container,
  Figure,
  PhotoSlot,
  Section,
  SectionHead,
  TextLink,
} from "@/components/ui";
import Reveal from "@/lib/reveal";
import { EVENTS, track } from "@/lib/analytics";
import { SERVICES, getService } from "@/data/services";
import { projectsForTags } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Anciens métiers de la V1 (découpage par pièce ou par corps de métier) vers
 * le métier qui couvre réellement ces travaux. Redirigés aussi en 301 par
 * vercel.json.
 */
export const LEGACY_SERVICE_SLUGS = {
  cuisine: "finitions-interieures",
  "salle-de-bain": "finitions-interieures",
  peinture: "finitions-interieures",
  "sols-et-revetements": "finitions-interieures",
  menuiserie: "finitions-interieures",
  "amenagement-interieur": "finitions-interieures",
  electricite: "renovation-complete",
  plomberie: "renovation-complete",
  jardin: "amenagement-exterieur",
  nettoyage: "renovation-complete",
};

export default function Service() {
  const { slug } = useParams();
  const s = getService(slug);
  if (!s) {
    const to = LEGACY_SERVICE_SLUGS[slug];
    return <Navigate to={to ? `/services/${to}` : "/services"} replace />;
  }
  const projects = projectsForTags(s.projectTags, 3);
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHeader
        title={s.title}
        intro={s.intro}
        crumbs={[
          { label: "Accueil", to: "/" },
          { label: "Services", to: "/services" },
          { label: s.title },
        ]}
        actions={
          <>
            <Button
              to={`/devis?metier=${s.slug}`}
              size="lg"
              arrow
              data-page-cta
              onClick={() =>
                track(EVENTS.QUOTE_CTA, {
                  source: "service_header",
                  service: s.slug,
                })
              }
            >
              Demander un devis
            </Button>
            <Button
              {...(projects.length
                ? { href: "#chantiers" }
                : { to: "/realisations" })}
              variant="soft"
              size="lg"
            >
              Voir les réalisations
            </Button>
          </>
        }
      />

      {/* Le métier en image : la vraie photo et, à côté, la partie de la
          maison qu'il touche sur la maquette. Sans photo, la maquette prend la
          grande place et l'emplacement « Photo à venir » la petite. */}
      <Section className="pt-block">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {s.image ? (
            <Figure
              src={s.image.src}
              alt={s.image.alt}
              w={s.image.w}
              h={s.image.h}
              position={s.image.position}
              priority
              ratio="aspect-[4/3]"
              sizes="(min-width: 1024px) 56vw, 100vw"
              caption={s.image.alt}
              className="lg:col-span-7"
            />
          ) : (
            <figure className="lg:col-span-7">
              <Model slug={s.slug} />
              <figcaption className="t-caption mt-3 text-ink/60">
                Sur la maquette : la partie de la maison que touche ce métier.
              </figcaption>
            </figure>
          )}
          <div className="lg:col-span-5">
            {s.image ? (
              <figure>
                <Model slug={s.slug} />
                <figcaption className="t-caption mt-3 text-ink/60">
                  Sur la maquette : la partie de la maison que touche ce métier.{" "}
                  <Link
                    to={`/services#${s.slug}`}
                    className="link-under text-ink/80"
                  >
                    Explorer la maison
                  </Link>
                </figcaption>
              </figure>
            ) : (
              <PhotoSlot ratio="aspect-[4/3]" subject={s.missingPhoto} />
            )}
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHead title="Ce que nous prenons en charge." />
          <div
            className={cn(
              "mt-block grid gap-x-8 gap-y-10 sm:grid-cols-2",
              s.groups.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
            )}
          >
            {s.groups.map((g, i) => (
              <Reveal
                key={g.title}
                delay={i * 70}
                className="border-t border-ink/25 pt-5"
              >
                <h3 className="t-h4">{g.title}</h3>
                <ul className="mt-4 space-y-2">
                  {g.items.map((it) => (
                    <li key={it} className="t-small flex gap-3 text-ink/80">
                      <span
                        aria-hidden="true"
                        className="mt-[0.75em] h-px w-3 flex-none bg-gold"
                      />
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="t-h2 max-w-[12ch]">Comment nous l’abordons.</h2>
              <p className="t-body mt-5 max-w-[36ch] text-ink/70">
                Ce qui se passe sur le chantier, dans l’ordre, et pourquoi.
              </p>
            </Reveal>
          </div>
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {s.approach.map((a, i) => (
              <Reveal
                as="li"
                key={a.title}
                delay={(i % 2) * 80}
                className="border-t border-ink/15 pt-6"
              >
                <h3 className="t-h4">{a.title}</h3>
                <p className="t-body mt-3 text-ink/75">{a.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {projects.length > 0 && (
        <Section id="chantiers" className="pt-0">
          <Container>
            <div className="border-t border-ink/12 pt-section">
              <SectionHead
                title="Sur nos chantiers."
                intro="Des réalisations où ce métier est intervenu, décrites pour ce que montrent les photos."
                aside={
                  <TextLink to="/realisations">
                    Toutes les réalisations
                  </TextLink>
                }
              />
              <ul className="mt-block grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => {
                  // Pas deux fois la même photo sur la page : si la couverture
                  // du chantier illustre déjà le métier, on montre une autre vue.
                  const pic =
                    p.cover.src === s.image?.src
                      ? (p.images.find((im) => im.src !== s.image.src) ??
                        p.cover)
                      : p.cover;
                  return (
                    <li key={p.slug}>
                      <Link
                        to={`/realisations/${p.slug}`}
                        onClick={() =>
                          track(EVENTS.PROJECT_VIEW, {
                            project: p.slug,
                            source: `service_${s.slug}`,
                          })
                        }
                        className="group block"
                      >
                        <Figure
                          src={pic.src}
                          alt={pic.alt}
                          w={pic.w}
                          h={pic.h}
                          position={pic.position}
                          ratio="aspect-[4/3]"
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                          frameClassName="[&>img]:transition-transform [&>img]:duration-700 [&>img]:ease-soft group-hover:[&>img]:scale-[1.03]"
                        />
                        <h3 className="t-h4 mt-4">{p.title}</h3>
                        <p className="t-caption mt-1 text-ink/60">{p.type}</p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Container>
        </Section>
      )}

      {s.faqs?.length > 0 && (
        <Section tone="deep">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 max-w-[12ch] lg:col-span-4">Vos questions.</h2>
            <div className="lg:col-span-8">
              <FaqList items={s.faqs} />
              <TextLink to="/faq" className="mt-8">
                Toutes les questions fréquentes
              </TextLink>
            </div>
          </Container>
        </Section>
      )}

      <Section className="pb-0">
        <Container>
          <h2 className="t-label text-ink/60">Les autres métiers</h2>
          <ul className="mt-5 grid border-t border-ink/12 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li
                key={o.slug}
                className="border-b border-ink/12 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0"
              >
                <Link
                  to={`/services/${o.slug}`}
                  onClick={() =>
                    track(EVENTS.SERVICE_VIEW, {
                      service: o.slug,
                      source: `service_${s.slug}`,
                    })
                  }
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="t-h4 transition-colors group-hover:text-gold-light">
                    {o.title}
                  </span>
                  <ArrowGlyph className="text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-gold-light" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}

function Model({ slug }) {
  return (
    <House3D
      live
      lit={new Set(SERVICE_PARTS[slug])}
      camera={CAMERAS[SERVICE_CAMERA[slug]]}
    />
  );
}
