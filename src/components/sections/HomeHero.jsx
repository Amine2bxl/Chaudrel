import { BRAND, CTA } from '@/data/site';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs } from '@/lib/image';
import { Button, Container, TextLink } from '@/components/ui';

/**
 * Ouverture de l'accueil (D-034, D-037).
 *
 * Le titre et l'appel d'abord, puis le grand cadre : une pièce finie
 * (ambiance, jamais légendée comme un chantier) dont le bord bas suit une
 * courbe d'enduit, et le premier plan posé dessus. Au chargement, le cadre
 * s'ouvre depuis un léger retrait et le plan se pose ; rien d'autre ne bouge.
 */
export default function HomeHero() {
  return (
    <section className="pt-[calc(76px+clamp(1.75rem,1rem+3vw,4rem))]">
      <Container>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <h1 className="hero-text lg:col-span-7">
            <span className="t-caps block text-bronze-ink" style={{ '--i': 0 }}>
              Rénovation complète · Bruxelles et Belgique
            </span>
            <span className="t-display mt-5 block max-w-[13ch]" style={{ '--i': 1 }}>
              Du premier plan à la <span className="t-accent">dernière clé</span>.
            </span>
          </h1>

          <div className="hero-text lg:col-span-5 lg:pb-2 xl:col-span-4 xl:col-start-9">
            <p className="t-lead max-w-[38ch] text-ink/80" style={{ '--i': 2 }}>
              Alberto et Matteo rénovent maisons et appartements depuis {BRAND.founded}. Un seul interlocuteur, du premier
              croquis à la remise des clés.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ '--i': 3 }}>
              <Button to={CTA.to} size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero' })}>
                {CTA.label}
              </Button>
              <TextLink to="/realisations">Voir les réalisations</TextLink>
            </div>
            <p className="mt-3 text-[13px] text-muted" style={{ '--i': 4 }}>
              {CTA.note}
            </p>
          </div>
        </div>

        <div className="relative mt-block">
          <div className="frame-plaster hero-open aspect-[4/5] overflow-hidden rounded-frame bg-linen sm:aspect-[3/2] lg:aspect-[2.35/1]">
            <img
              {...imageAttrs('/photos/salon-moulures.webp', '(min-width: 1360px) 1280px, calc(100vw - 2.5rem)')}
              alt="Salon aux murs enduits, moulures au plafond, parquet à bâtons rompus et cheminée en marbre"
              width="1344"
              height="756"
              fetchpriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-[50%_45%]"
            />
          </div>

          {/* Le premier plan, posé sur la photo, là où la courbe descend. */}
          <div className="hero-settle absolute -bottom-5 right-[6%] w-[38%] max-w-[300px] rotate-[-1.5deg] rounded-card bg-card p-1.5 shadow-raised sm:-bottom-7 sm:w-[30%] lg:w-[22%]">
            <div className="aspect-[4/3] overflow-hidden rounded-[6px] bg-linen">
              <img
                {...imageAttrs('/photos/plans-table.webp', '(min-width: 1024px) 300px, 38vw')}
                alt="Plan d’étage déroulé sur une table en chêne, échantillons de pierre, de bois et de laiton"
                width="1344"
                height="756"
                decoding="async"
                className="h-full w-full object-cover object-[42%_50%]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
