import PageHero from '@/components/sections/PageHero';
import ProjectStart from '@/components/sections/ProjectStart';
import { Button, Container, Photo, Section } from '@/components/ui';
import { PhoneIcon } from '@/components/ui/BrandIcons';
import { EVENTS, track } from '@/lib/analytics';
import { BRAND } from '@/data/site';
import { STORY } from '@/data/home';


export default function About() {
  const [lead] = BRAND.founders;
  const [phone] = BRAND.phones;
  return (
    <>
      <PageHero
        title="Notre histoire."
        lead={`Une entreprise de rénovation fondée à ${BRAND.address.city} en ${BRAND.founded}, dirigée aujourd’hui par ${BRAND.founders[0].name}.`}
        image="/photos/pf-1.webp"
        imageAlt="Façade de brique sur deux niveaux, châssis anthracite neufs"
      />

      <Section tone="beige">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <p className="font-display text-[1.75rem] leading-[1.12] sm:text-[2.25rem] lg:col-span-6 lg:text-[2.75rem]">
            {STORY.quote}
          </p>
          <div className="t-body space-y-6 text-ink/80 lg:col-span-5 lg:col-start-8">
            <p>
              {STORY.text} C’est ce qui permet de tenir la qualité sans multiplier les intermédiaires.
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

      <Section tone="cream">
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="t-label text-bronze-deep">Votre interlocuteur</h2>
            <p className="mt-5 font-display text-[3rem] leading-none sm:text-[4rem]">{lead.name}</p>
            <p className="mt-3 text-[15px] font-semibold text-ink/70">
              {lead.role} · depuis {BRAND.founded}
            </p>
            <p className="t-body mt-6 max-w-[40ch] text-ink/80">
              Le dessin, les matériaux, le chantier et la relation avec vous : une seule personne, du premier rendez-vous
              à la remise des clés.
            </p>
            <Button
              href={`tel:${phone.tel}`}
              size="lg"
              icon={PhoneIcon}
              className="mt-9 tabular-nums"
              onClick={() => track(EVENTS.PHONE_CLICK, { source: 'about' })}
            >
              {phone.number}
            </Button>
          </div>
          {/* TODO_VALIDATION : remplacer par une vraie photo de Matteo sur chantier. */}
          <Photo
            src="/photos/ba-terrasse-apres.webp"
            alt="Extension de plain-pied, baies vitrées aluminium d'angle"
            className="aspect-[4/3] rounded-xl lg:col-span-7"
            sizes="(min-width: 1024px) 58vw, 100vw"
            reveal
          />
        </Container>
      </Section>

      <ProjectStart source="about" />
    </>
  );
}
