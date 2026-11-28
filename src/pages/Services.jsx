import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/sections/PageHeader";
import HouseExplorer from "@/components/sections/HouseExplorer";
import House3D, {
  CAMERAS,
  SERVICE_CAMERA,
  SERVICE_PARTS,
} from "@/components/sections/House3D";
import {
  Button,
  Container,
  Figure,
  Section,
  SectionHead,
  TextLink,
} from "@/components/ui";
import Reveal from "@/lib/reveal";
import { EVENTS, track } from "@/lib/analytics";
import { SERVICES, getService } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * /services - la maison comme outil de découverte (DD-05).
 *
 * La maquette (pointeur : clic sur une partie ou sur un repère) et la liste
 * des six métiers (clavier, lecteurs d'écran, toucher) pilotent la même
 * sélection. La fiche du métier choisi s'affiche à côté ; « Vue d'ensemble »
 * ramène la caméra sur toute la maison. Le lien direct `#toiture` ouvre un
 * métier. Sous l'explorateur, les six métiers en clair : l'alternative sans 3D.
 */
export default function Services() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const slug = window.location.hash.slice(1);
    if (getService(slug)) setSelected(slug);
  }, []);

  const select = (slug, via) => {
    setSelected(slug);
    if (slug) track(EVENTS.SERVICE_HOUSE_SELECT, { service: slug, via });
    const url = slug ? `#${slug}` : window.location.pathname;
    window.history.replaceState(window.history.state, "", url);
  };

  const s = selected && getService(selected);

  return (
    <>
      <PageHeader
        title="Six métiers, une seule maison."
        intro="Choisissez une partie de la maison sur la maquette, ou un métier dans la liste : vous voyez ce qu’il couvre et comment nous le menons."
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Services" }]}
      />

      <Section className="pt-block">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
              <HouseExplorer
                selected={selected}
                onSelect={select}
                boxClassName="[--h3-fit:30]"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="t-caption text-ink/60">
                  Cliquez sur la toiture, la façade, le jardin ou un repère.
                </p>
                <button
                  type="button"
                  onClick={() => select(null, "reset")}
                  disabled={!selected}
                  className="t-small inline-flex items-center gap-2 rounded-full px-4 py-2 text-ink/80 ring-1 ring-inset ring-ink/20 transition-[color,box-shadow,opacity] hover:text-ink hover:ring-ink/45 disabled:opacity-40"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7a5 5 0 1 0 1.5-3.6M2 1.5V4h2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Vue d’ensemble
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 id="trade-list" className="t-label text-ink/60">
              Choisir un métier
            </h2>
            <ul
              aria-labelledby="trade-list"
              className="scroll-x -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0"
            >
              {SERVICES.map((t) => {
                const on = selected === t.slug;
                return (
                  <li key={t.slug} className="flex-none">
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="trade-panel"
                      onClick={() => select(on ? null : t.slug, "list")}
                      className={cn(
                        "w-full whitespace-nowrap rounded-full px-4 py-2.5 text-left text-[14.5px] transition-[background-color,color,box-shadow] duration-200",
                        on
                          ? "bg-[color:var(--c-action)] text-white"
                          : "text-ink/80 ring-1 ring-inset ring-ink/15 hover:text-ink hover:ring-ink/35",
                      )}
                    >
                      {t.title}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div
              id="trade-panel"
              aria-live="polite"
              className="mt-8 border-t border-ink/12 pt-8"
            >
              {s ? <TradePanel key={s.slug} s={s} /> : <Overview />}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionHead
            title="Les six métiers en détail."
            intro="Chaque métier a sa page : ce que nous prenons en charge, comment nous le menons, les chantiers qui le montrent."
          />
          <ul className="mt-block grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((t, i) => (
              <Reveal as="li" key={t.slug} delay={(i % 3) * 70}>
                <Link
                  to={`/services/${t.slug}`}
                  onClick={() =>
                    track(EVENTS.SERVICE_VIEW, {
                      service: t.slug,
                      source: "services_grid",
                    })
                  }
                  className="group block"
                >
                  <TradeVisual t={t} />
                  <h3 className="t-h3 mt-5 transition-colors group-hover:text-gold-light">
                    {t.title}
                  </h3>
                  <p className="t-small mt-2 max-w-[40ch] text-ink/70">
                    {t.excerpt}
                  </p>
                  <span className="t-small mt-4 inline-flex items-center gap-2 font-medium text-ink">
                    <span className="link-line pb-0.5">
                      Découvrir le métier
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}

/** Vue d'ensemble : avant tout choix. */
function Overview() {
  return (
    <div className="enter-rise">
      <h2 className="t-h3">Toute la maison</h2>
      <p className="t-body mt-4 text-ink/75">
        De la toiture au jardin, chaque partie de la maison correspond à un
        métier. Nous pouvons en prendre un seul en charge, ou les coordonner
        tous dans une rénovation complète.
      </p>
      <p className="t-body mt-4 text-ink/75">
        Plusieurs parties de la maison sont concernées ? C’est une rénovation
        complète : un seul chantier, des métiers qui se suivent dans le bon
        ordre.
      </p>
      <TextLink to="/services/renovation-complete" className="mt-6">
        La rénovation complète
      </TextLink>
    </div>
  );
}

/** Fiche du métier choisi : titre, introduction, prestations, visuel, liens. */
function TradePanel({ s }) {
  return (
    <article className="enter-rise">
      <h2 className="t-h2">{s.title}</h2>
      <p className="t-body mt-4 text-ink/75">{s.intro}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {s.groups.slice(0, 4).map((g) => (
          <div key={g.title}>
            <h3 className="t-label text-ink/55">{g.title}</h3>
            <ul className="mt-2 space-y-1">
              {g.items.map((it) => (
                <li key={it} className="t-small flex gap-2.5 text-ink/80">
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-px w-2.5 flex-none bg-gold"
                  />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {s.image && (
        <Figure
          src={s.image.src}
          alt={s.image.alt}
          w={s.image.w}
          h={s.image.h}
          position={s.image.position}
          ratio="aspect-[16/9]"
          sizes="(min-width: 1024px) 34vw, 100vw"
          reveal={false}
          className="mt-7"
        />
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          to={`/devis?metier=${s.slug}`}
          arrow
          onClick={() =>
            track(EVENTS.QUOTE_CTA, {
              source: "services_panel",
              service: s.slug,
            })
          }
        >
          Demander un devis
        </Button>
        <TextLink to={`/services/${s.slug}`} className="sm:ml-3">
          Découvrir le métier
        </TextLink>
      </div>
    </article>
  );
}

/** Visuel d'un métier : sa vraie photo, sinon la maquette cadrée sur sa partie. */
export function TradeVisual({
  t,
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw",
}) {
  if (t.image)
    return (
      <Figure
        src={t.image.src}
        alt={t.image.alt}
        w={t.image.w}
        h={t.image.h}
        position={t.image.position}
        ratio={ratio}
        sizes={sizes}
        frameClassName="[&>img]:transition-transform [&>img]:duration-700 [&>img]:ease-soft group-hover:[&>img]:scale-[1.03]"
      />
    );
  return (
    <House3D
      live
      lit={new Set(SERVICE_PARTS[t.slug])}
      camera={CAMERAS[SERVICE_CAMERA[t.slug]]}
      style={{ "--h3-ratio": ratio === "aspect-[4/3]" ? "4 / 3" : "16 / 9" }}
    />
  );
}
