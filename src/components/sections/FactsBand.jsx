import { Link } from 'react-router-dom';
import { Button, Container, Panel } from '@/components/ui';
import { Chip } from '@/components/layout/ContactList';
import { HouseIcon, SERVICE_ICONS } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { SERVICES } from '@/data/services';
import { BRAND } from '@/data/site';

/**
 * Le bloc sous le Hero (LOT 2). Après la promesse, le visiteur doit savoir en
 * cinq secondes qui est Chaudrel, ce que l'entreprise fait, où, et comment
 * commencer. Un seul panneau de verre fumé :
 *   - à gauche, l'entreprise en une phrase (le premier titre descriptif de la
 *     page), ce qui la distingue, et les deux façons de commencer ;
 *   - à droite, les six métiers en accès direct, séparés par des filets,
 *     chacun menant à sa page.
 * Aucun chiffre non validé : fondée en 2009, six métiers, toute la Belgique,
 * devis gratuit (docs/VERIFICATION.md). Matteo est le seul contact nommé.
 */
export default function FactsBand() {
  return (
    <section aria-labelledby="intro-title" className="relative isolate pt-section">
      {/* Une lumière derrière le panneau : le verre a quelque chose à adoucir. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(48%_60%_at_72%_42%,rgb(var(--c-gold-rgb)/0.06),transparent_72%),radial-gradient(40%_55%_at_18%_30%,rgb(255_255_255/0.05),transparent_70%)]"
      />
      <Container>
        <Reveal>
          <Panel pad="p-6 sm:p-10 lg:p-12" radius="rounded-[32px]" className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col lg:col-span-5">
              <h2 id="intro-title" className="text-balance font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1] tracking-[-0.016em] text-ink">
                Entreprise de rénovation à Schaerbeek, sur les chantiers de toute la Belgique.
              </h2>
              <p className="t-body mt-5 max-w-[44ch] text-stone">
                Fondée en {BRAND.founded}, Chaudrel rénove des maisons et des appartements de bout en bout, ou un seul
                poste. Six métiers coordonnés par la même entreprise, dans le bon ordre.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-auto lg:pt-10">
                <Button
                  to="/devis"
                  size="lg"
                  arrow
                  data-page-cta
                  onClick={() => track(EVENTS.QUOTE_CTA, { source: 'home_intro' })}
                >
                  Décrire mon projet
                </Button>
                <Button to="/contact" variant="soft" size="lg">
                  Nous contacter
                </Button>
              </div>
              <p className="t-small mt-4 text-stone/90">
                {BRAND.promises.quote} · Votre interlocuteur : {BRAND.team[0].name}
              </p>
            </div>

            <nav aria-label="Les six métiers" className="lg:col-span-7">
              <ul className="grid divide-y divide-ink/[0.08] sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                {SERVICES.map((s, i) => (
                  <li key={s.slug} className={i > 1 ? 'sm:border-t sm:border-ink/[0.08]' : undefined}>
                    <Link
                      to={`/services/${s.slug}`}
                      onClick={() => track(EVENTS.SERVICE_VIEW, { service: s.slug, source: 'home_intro' })}
                      className="group -mx-3 flex h-full items-start gap-4 rounded-[16px] px-3 py-4 transition-colors duration-200 ease-soft hover:bg-ink/[0.045] sm:py-5"
                    >
                      <Chip icon={SERVICE_ICONS[s.slug] || HouseIcon} accent compact />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 font-display text-[1.2rem] leading-tight text-ink">
                          {s.title}
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            className="flex-none text-gold-light opacity-0 transition-[opacity,transform] duration-200 ease-soft group-hover:translate-x-0.5 group-hover:opacity-100"
                          >
                            <path d="m6 2 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span className="t-small mt-1.5 block text-stone">{s.excerpt}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Panel>
        </Reveal>
      </Container>
    </section>
  );
}
