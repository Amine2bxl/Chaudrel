import { Link } from 'react-router-dom';
import { BRAND, whatsappUrl } from '@/data/site';
import { PROJECT_TYPES } from '@/data/quote';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs } from '@/lib/image';
import { Button, Container, Section } from '@/components/ui';
import { PhoneIcon, WhatsappIcon } from '@/components/ui/BrandIcons';

/**
 * Fin de chaque page : le devis commence ici, en un clic. Chaque type de
 * travaux ouvre le questionnaire déjà rempli à la première question
 * (`/devis?projet=…`). Pour qui préfère parler : les deux lignes directes
 * et WhatsApp. `data-page-cta` : le dock mobile s'efface quand ce bloc est
 * à l'écran.
 */
export default function ProjectStart({ source = 'page', title = 'Votre projet en une minute.' }) {
  const go = (slug) => () => track(EVENTS.QUOTE_CTA, { source: `start:${source}`, project: slug });

  return (
    <Section tone="ink" data-page-cta>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="t-h1">{title}</h2>
            <p className="t-lead mt-6 max-w-[30rem] text-paper/70">
              Choisissez vos travaux, le devis s’ouvre à la bonne question. {BRAND.promises.responseTime}.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="flex flex-wrap gap-2.5">
              {PROJECT_TYPES.map((t) => (
                <li key={t.slug}>
                  <Link
                    to={t.image ? `/devis?projet=${t.slug}` : '/devis'}
                    onClick={go(t.slug)}
                    className="group flex h-14 items-center gap-3 rounded-md border border-paper/15 bg-paper/[0.04] pl-2 pr-4 text-[15px] font-semibold text-paper transition-[background-color,border-color,transform] duration-200 ease-soft hover:-translate-y-px hover:border-bronze-light/60 hover:bg-paper/[0.08] active:scale-[0.97]"
                  >
                    {t.image ? (
                      <img
                        {...imageAttrs(t.image, '40px')}
                        alt=""
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-10 rounded-sm object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 place-items-center rounded-sm bg-paper/10 text-[18px] leading-none"
                      >
                        +
                      </span>
                    )}
                    {t.slug === 'autre' ? 'Autre projet' : t.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 border-t border-paper/15 pt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <Button to="/devis" size="lg" arrow onClick={go('cta')}>
                Estimer mon projet
              </Button>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                {BRAND.phones.map((p) => (
                  <Button
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    variant="ghostLight"
                    size="lg"
                    icon={PhoneIcon}
                    onClick={() => track(EVENTS.PHONE_CLICK, { source: `start:${source}` })}
                  >
                    {p.name}
                  </Button>
                ))}
                <Button
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghostLight"
                  size="lg"
                  icon={WhatsappIcon}
                  className="col-span-2"
                  onClick={() => track(EVENTS.WHATSAPP_CLICK, { source: `start:${source}` })}
                >
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
