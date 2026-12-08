import PageHero from '@/components/sections/PageHero';
import ProjectStart from '@/components/sections/ProjectStart';
import { Button, Container, Photo, Section } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { STORY } from '@/data/home';

/* Ce que chacun fait, tel que Chaudrel le décrit. */
const DOMAINS = {
  Alberto: 'Sur les chantiers : technique, coordination, exécution.',
  Matteo: 'Le dessin, les matériaux et la relation avec vous.',
};

export default function About() {
  return (
    <>
      <PageHero
        title="Notre histoire."
        lead={`Une entreprise de rénovation fondée à ${BRAND.address.city} en ${BRAND.founded}, dirigée par ses deux fondateurs.`}
        image="/photos/pf-1.webp"
        imageAlt="Façade de brique sur deux niveaux, châssis anthracite neufs"
      />

      <Section tone="stone">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <p className="font-display text-[1.75rem] font-bold uppercase leading-[1.02] [font-stretch:118%] sm:text-[2.25rem] lg:col-span-6 lg:text-[2.75rem]">
            {STORY.quote}
          </p>
          <div className="t-body space-y-6 text-ink/80 lg:col-span-5 lg:col-start-8">
            <p>
              {BRAND.founders[0].name} est sur les chantiers : technique, coordination, exécution. {BRAND.founders[1].name}{' '}
              s’occupe du dessin, des matériaux et de la relation avec vous. À deux, ils voient passer chaque décision :
              c’est ce qui permet de tenir la qualité sans multiplier les intermédiaires.
            </p>
            <p>
              Nous travaillons pour des particuliers et des commerces, partout en Belgique. Un studio à rafraîchir ou une
              maison à reprendre entièrement : la méthode ne change pas, seule la durée du chantier bouge.
            </p>
            <p>
              L’entreprise est enregistrée sous le numéro de TVA {BRAND.vat}, à {BRAND.address.city}, et couverte par une
              assurance responsabilité civile professionnelle.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="t-h2">Les fondateurs.</h2>
          <div className="mt-block grid gap-5 md:grid-cols-2">
            {BRAND.founders.map((f) => {
              const phone = BRAND.phones.find((p) => p.name === f.name);
              return (
                <article key={f.name} className="flex flex-col rounded-xl bg-stone p-7 sm:p-10">
                  <h3 className="font-display text-[2.5rem] font-bold uppercase leading-none [font-stretch:125%] sm:text-[3.25rem]">
                    {f.name}
                  </h3>
                  <p className="mt-3 text-[15px] font-semibold text-bronze-deep">{f.role}</p>
                  <p className="t-body mt-6 max-w-[34ch] text-ink/80">{DOMAINS[f.name]}</p>
                  {phone && (
                    <Button
                      href={`tel:${phone.tel}`}
                      variant="dark"
                      size="lg"
                      icon={PhoneIcon}
                      className="mt-10 self-start tabular-nums"
                      onClick={() => track(EVENTS.PHONE_CLICK, { source: 'about' })}
                    >
                      {phone.number}
                    </Button>
                  )}
                </article>
              );
            })}
          </div>
          {/* TODO_VALIDATION : remplacer par une vraie photo des fondateurs sur chantier. */}
          <Photo
            src="/photos/ba-terrasse-apres.webp"
            alt="Extension de plain-pied, baies vitrées aluminium d'angle"
            className="mt-5 aspect-[16/9] rounded-xl"
            sizes="(min-width: 1320px) 1224px, 100vw"
            reveal
          />
        </Container>
      </Section>

      <ProjectStart source="about" />
    </>
  );
}
