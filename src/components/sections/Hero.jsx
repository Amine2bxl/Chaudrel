import { Button } from '@/components/ui';
import { HouseIcon, PersonIcon, QuoteDocIcon } from '@/components/ui/Icons';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { BRAND } from '@/data/site';
import { HERO } from '@/data/visuals';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs, SIZES } from '@/lib/image';

/**
 * Hero - une photo plein cadre, la promesse au centre, quatre faits en pied.
 *
 * Composition symétrique : titre, phrase et actions centrés ; les quatre
 * faits vérifiés (docs/VERIFICATION.md) séparés par des filets verticaux.
 * Le bas de la photo se fond dans le fond beige de la page (`photo-dissolve`) :
 * pas de bord net entre l'image et la suite.
 *
 * Entrée unique au chargement : la photo se pose (léger recul d'échelle), le
 * texte monte. Rien ne bouge au défilement, rien ne tourne à l'arrêt.
 *
 * La photo est une image d'ambiance (data/visuals.js) : elle ne montre pas un
 * chantier Chaudrel et n'est jamais légendée comme tel.
 */
export default function Hero() {
  const years = new Date().getFullYear() - BRAND.founded;
  const facts = [
    { icon: HouseIcon, value: `Depuis ${BRAND.founded}`, label: `${years} ans de chantiers` },
    { icon: PersonIcon, value: 'Un interlocuteur', label: `${BRAND.founders[0].name} ou ${BRAND.founders[1].name}` },
    { icon: QuoteDocIcon, value: 'Devis gratuit', label: 'Sans engagement' },
    { icon: PhoneIcon, value: BRAND.promises.responseTime, label: 'Téléphone, WhatsApp, e‑mail' },
  ];

  return (
    <section aria-label="Chaudrel Rénovation" className="relative isolate">
      <div
        className="on-dark relative flex h-[100svh] min-h-[620px] flex-col items-center justify-center overflow-hidden px-5 text-cream md:min-h-[680px]"
        style={{ '--dissolve': '14vh' }}
      >
        <div aria-hidden="true" className="photo-dissolve absolute inset-0 -z-10">
          <img
            {...imageAttrs(HERO.src, SIZES.full)}
            alt=""
            width={HERO.w}
            height={HERO.h}
            fetchpriority="high"
            decoding="async"
            className="photo-in h-full w-full object-cover"
          />
          {/* Voile chaud : plus dense en haut (barre de navigation) et au
              centre (le titre), il laisse respirer les bords de la photo. */}
          <div className="absolute inset-0 bg-gradient-to-b from-bark/60 via-bark/25 to-bark/55" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_45%,rgb(var(--c-bark-rgb)/0.45),transparent_75%)]" />
        </div>

        <div className="flex max-w-4xl flex-col items-center text-center md:-mt-[8vh]">
          <h1 className="rise-in t-display text-balance" style={{ animationDelay: '150ms' }}>
            Du premier plan à la dernière clé.
          </h1>
          <p className="rise-in t-lead mt-6 max-w-[42ch] text-balance text-cream/85" style={{ animationDelay: '300ms' }}>
            Façades, toitures, châssis et rénovations complètes. {BRAND.zoneLong}.
          </p>
          <div
            data-page-cta
            className="rise-in mt-9 flex w-full max-w-[22rem] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row"
            style={{ animationDelay: '450ms' }}
          >
            <Button to="/devis" size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero' })}>
              Demander un devis gratuit
            </Button>
            <Button to="/realisations" variant="outlineLight" size="lg">
              Nos réalisations
            </Button>
          </div>
        </div>

        {/* Les faits, en pied de photo à partir de la tablette. */}
        <Facts facts={facts} className="absolute inset-x-0 bottom-[calc(14vh+0.5rem)] hidden md:grid" />
      </div>

      {/* Sur téléphone, les faits suivent la photo, sur le beige. */}
      <Facts facts={facts} className="-mt-[6vh] grid px-5 pb-4 md:hidden" light />
    </section>
  );
}

function Facts({ facts, className, light = false }) {
  return (
    <dl
      className={`rise-in mx-auto w-full max-w-5xl grid-cols-2 gap-y-8 md:grid-cols-4 ${className}`}
      style={{ animationDelay: '600ms' }}
    >
      {facts.map((f, i) => (
        <div
          key={f.value}
          className={`flex flex-col items-center px-3 text-center ${
            i % 2 === 1 ? (light ? 'border-l border-ink/15' : 'border-l border-cream/25') : ''
          } ${i === 2 ? (light ? '' : 'md:border-l md:border-cream/25') : ''}`}
        >
          <f.icon width={22} height={22} aria-hidden="true" className={light ? 'text-gold-deep' : 'text-gold-light'} />
          <dt className={`mt-3 font-display text-[1.25rem] leading-tight lg:text-[1.5rem] ${light ? 'text-ink' : ''}`}>
            {f.value}
          </dt>
          <dd className={`t-label mt-2 ${light ? 'text-ink/70' : 'text-cream/75'}`}>{f.label}</dd>
        </div>
      ))}
    </dl>
  );
}
