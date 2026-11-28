import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import HouseExplorer from '@/components/sections/HouseExplorer';
import House3D, { CAMERAS, SERVICE_CAMERA, SERVICE_PARTS } from '@/components/sections/House3D';
import { Button, Container, Figure, Panel, Section, TextLink } from '@/components/ui';
import { Chip, GroupLabel } from '@/components/layout/ContactList';
import { ArrowIcon, CheckIcon, HouseIcon, SERVICE_ICONS } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { imageAttrs } from '@/lib/image';
import { EVENTS, track } from '@/lib/analytics';
import { SERVICES, getService } from '@/data/services';
import { cn } from '@/lib/utils';

/**
 * /services - la maison comme outil de découverte (DD-05), dans l'identité
 * de la PR #7 : la maquette et la liste des métiers sur une carte de verre,
 * la fiche du métier choisi sur une seconde, puis les six cartes de la PR #7.
 * La maquette (pointeur) et la liste (clavier, lecteurs d'écran, toucher)
 * pilotent la même sélection ; `#toiture` ouvre directement un métier.
 */
export default function Services() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.slice(1);
      if (getService(slug)) setSelected(slug);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const select = (slug, via) => {
    setSelected(slug);
    if (slug) track(EVENTS.SERVICE_HOUSE_SELECT, { service: slug, via });
    window.history.replaceState(window.history.state, '', slug ? `#${slug}` : window.location.pathname);
  };

  const s = selected && getService(selected);

  return (
    <>
      <PageHeader
        title="Six métiers, une seule maison."
        intro="Choisissez une partie de la maison sur la maquette, ou un métier dans la liste : vous voyez ce qu’il couvre et comment nous le menons."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Services' }]}
      />

      <Section className="relative isolate pt-10 lg:pt-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(40%_45%_at_35%_40%,rgb(var(--c-gold-rgb)/0.16),transparent)]"
        />
        <Container className="space-y-5">
          <Reveal>
            <Panel pad="p-3 sm:p-4" className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <HouseExplorer selected={selected} onSelect={select} boxClassName="[--h3-fit:30]" />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
                  <p className="t-small text-ink/65">Choisissez une partie de la maison ou un repère.</p>
                  <button
                    type="button"
                    onClick={() => select(null, 'reset')}
                    disabled={!selected}
                    className="btn-soft inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-[background-color,opacity] disabled:opacity-40"
                  >
                    Vue d’ensemble
                  </button>
                </div>
              </div>
              <div className="p-1 sm:p-2 lg:col-span-5">
                <GroupLabel>
                  <span id="trade-list">Choisir un métier</span>
                </GroupLabel>
                <ul aria-labelledby="trade-list" className="grid gap-2">
                  {SERVICES.map((t) => {
                    const on = selected === t.slug;
                    return (
                      <li key={t.slug}>
                        <button
                          type="button"
                          aria-pressed={on}
                          aria-controls="trade-panel"
                          onClick={() => select(on ? null : t.slug, 'list')}
                          className={cn(
                            'group flex w-full items-center gap-3.5 rounded-lg border px-4 py-3 text-left transition-[border-color,background-color,box-shadow] duration-200 ease-soft',
                            on
                              ? 'border-gold/60 bg-gold/[0.12]'
                              : 'border-ink/[0.09] bg-shell hover:border-ink/20 hover:shadow-soft'
                          )}
                        >
                          <Chip icon={SERVICE_ICONS[t.slug] || HouseIcon} accent compact />
                          <span className="text-[15px] font-medium text-ink">{t.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Panel>
          </Reveal>

          <div id="trade-panel" aria-live="polite">
            <Panel key={s?.slug ?? 'all'} className="rise-in">
              {s ? <TradePanel s={s} /> : <Overview />}
            </Panel>
          </div>
        </Container>
      </Section>

      <section className="pb-section">
        <Container>
          <h2 className="t-h2 mb-block max-w-[18ch] text-balance">Les six métiers en détail.</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((t, i) => (
              <Reveal as="li" key={t.slug} delay={(i % 3) * 70}>
                <Link
                  to={`/services/${t.slug}`}
                  onClick={() => track(EVENTS.SERVICE_VIEW, { service: t.slug, source: 'grid' })}
                  className="glass-light group flex h-full flex-col rounded-[24px] p-3 [backdrop-filter:none] [-webkit-backdrop-filter:none]"
                >
                  <TradeVisual t={t} />
                  <div className="flex flex-1 items-start gap-4 px-3 pb-3 pt-5">
                    <Chip icon={SERVICE_ICONS[t.slug] || HouseIcon} accent compact />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[1.5rem] leading-tight text-ink">{t.title}</h3>
                      <p className="t-body mt-1.5 text-ink/70">{t.excerpt}</p>
                    </div>
                    <ArrowIcon
                      size={18}
                      aria-hidden="true"
                      className="mt-1.5 flex-none text-ink/50 transition-[color,transform] duration-200 ease-soft group-hover:translate-x-0.5 group-hover:text-gold-light"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

function Overview() {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-8">
        <h2 className="t-h2 text-[1.75rem] sm:text-[2rem]">Toute la maison</h2>
        <p className="t-body mt-3 text-ink/75">
          De la toiture au jardin, chaque partie de la maison correspond à un métier. Nous pouvons en prendre un seul en
          charge, ou les coordonner tous dans une rénovation complète.
        </p>
      </div>
      <div className="lg:col-span-4 lg:text-right">
        <TextLink to="/services/renovation-complete">La rénovation complète</TextLink>
      </div>
    </div>
  );
}

/** Fiche du métier choisi : présentation et devis à gauche, postes et photo à droite. */
function TradePanel({ s }) {
  return (
    <article className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-4">
          <Chip icon={SERVICE_ICONS[s.slug] || HouseIcon} accent />
          <h2 className="t-h2 text-[1.75rem] sm:text-[2rem]">{s.title}</h2>
        </div>
        <p className="t-body mt-4 text-ink/75">{s.intro}</p>
        {s.image && (
          <Figure
            src={s.image.src}
            alt={s.image.alt}
            w={s.image.w}
            h={s.image.h}
            position={s.image.position}
            ratio="aspect-[16/10]"
            sizes="(min-width: 1024px) 36vw, 100vw"
            reveal={false}
            className="mt-6"
          />
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            to={`/devis?metier=${s.slug}`}
            arrow
            onClick={() => track(EVENTS.QUOTE_CTA, { source: 'services_panel', service: s.slug })}
          >
            Demander un devis
          </Button>
          <Button to={`/services/${s.slug}`} variant="outline">
            Découvrir le métier
          </Button>
        </div>
      </div>
      <div className="grid content-start gap-x-6 sm:grid-cols-2 lg:col-span-7">
        {s.groups.map((g) => (
          <div key={g.title}>
            <GroupLabel>{g.title}</GroupLabel>
            <ul className="space-y-2">
              {g.items.map((it) => (
                <li key={it} className="t-small flex items-start gap-2.5 text-ink/85">
                  <CheckIcon size={16} aria-hidden="true" className="mt-0.5 flex-none text-gold-light" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}

/** Visuel d'un métier : sa vraie photo, sinon la maquette cadrée sur sa partie. */
export function TradeVisual({ t }) {
  if (t.image)
    return (
      <div className="aspect-[4/3] overflow-hidden rounded-[18px] bg-sand">
        <img
          {...imageAttrs(t.image.src, '(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw')}
          alt={t.image.alt}
          width={t.image.w}
          height={t.image.h}
          loading="lazy"
          decoding="async"
          style={t.image.position ? { objectPosition: t.image.position } : undefined}
          className="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
        />
      </div>
    );
  return (
    <House3D
      live
      lit={new Set(SERVICE_PARTS[t.slug])}
      camera={CAMERAS[SERVICE_CAMERA[t.slug]]}
      className="!rounded-[18px]"
    />
  );
}
