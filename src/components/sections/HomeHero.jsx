import { BRAND, whatsappUrl } from '@/data/site';
import { HOME_HERO } from '@/data/home';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs } from '@/lib/image';
import { useContactDialog } from '@/lib/contactDialog';
import { Button, Container } from '@/components/ui';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

/**
 * Premier écran : la promesse à gauche, un vrai chantier à droite.
 * Sur la photo, un second cadre vertical (le reel) et une bande de verre :
 * les deux fondateurs, joignables d'un geste. Sur mobile, la photo d'abord,
 * plus basse, pour que le titre et le bouton tiennent dans l'écran.
 */
export default function HomeHero() {
  const { openDialog } = useContactDialog();
  const { photo, inset } = HOME_HERO;

  return (
    <section className="relative bg-paper pb-14 pt-[5.75rem] sm:pt-28 lg:flex lg:min-h-[max(100svh,760px)] lg:items-center lg:pb-16 lg:pt-28">
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* La photo */}
        <div className="relative lg:order-2 lg:col-span-5">
          <div className="enter-frame relative aspect-[4/3] overflow-hidden rounded-xl bg-stone sm:aspect-[16/11] lg:aspect-[4/5]">
            <img
              {...imageAttrs(photo.src, '(min-width: 1024px) 40vw, 100vw')}
              alt={photo.alt}
              width="1000"
              height="1333"
              loading="eager"
              fetchpriority="high"
              decoding="sync"
              className="h-full w-full object-cover"
              style={{ objectPosition: photo.position }}
            />
            <div className="enter absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-md p-2 pl-4 glass sm:inset-x-4 sm:bottom-4" style={{ '--i': 6 }}>
              <p className="min-w-0 flex-1 text-[14px] leading-tight text-ink">
                <span className="block font-semibold">Un seul interlocuteur</span>
                <span className="text-ink/70">
                  {BRAND.founders.map((f) => f.name).join(' et ')}, fondateurs
                </span>
              </p>
              <button
                type="button"
                onClick={() => openDialog('hero_band')}
                aria-label="Joindre Alberto ou Matteo"
                className="grid h-11 w-11 flex-none place-items-center rounded-sm bg-ink text-paper transition-transform duration-200 hover:-translate-y-px active:scale-[0.94]"
              >
                <PhoneIcon width={18} height={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Le reel posé dans le cadre (grand écran seulement). */}
          <div
            className="enter absolute left-4 top-4 hidden aspect-[9/16] w-[30%] overflow-hidden rounded-lg bg-stone shadow-lift ring-[3px] ring-paper/90 lg:block"
            style={{ '--i': 4 }}
          >
            <img
              {...imageAttrs(inset.src, '14vw')}
              alt={inset.alt}
              width="900"
              height="1600"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* La promesse */}
        <div className="lg:order-1 lg:col-span-7">
          <h1 className="enter t-hero" style={{ '--i': 0 }}>
            Rénovation
            <br />
            de A à Z<span className="text-bronze">.</span>
          </h1>
          <p className="enter t-lead mt-6 max-w-[34rem] text-ink/75 lg:mt-8" style={{ '--i': 1 }}>
            {HOME_HERO.lead}
          </p>

          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ '--i': 2 }}>
            <Button to="/devis" size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'hero' })}>
              Estimer mon projet
            </Button>
            <Button
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              icon={WhatsappIcon}
              onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: 'hero' })}
            >
              Écrire sur WhatsApp
            </Button>
          </div>

          <ul className="enter mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/10 pt-6 sm:grid-cols-4 lg:mt-14" style={{ '--i': 3 }}>
            {HOME_HERO.facts.map((f) => (
              <li key={f.value}>
                <span className="block whitespace-nowrap font-display text-[1rem] font-bold uppercase leading-none [font-stretch:110%] sm:text-[1.0625rem]">{f.value}</span>
                <span className="mt-1.5 block text-[14px] text-ink/70">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
