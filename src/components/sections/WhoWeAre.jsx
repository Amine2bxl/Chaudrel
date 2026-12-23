import { BRAND, CTA } from '@/data/site';
import { Button, Container, Section, TextLink } from '@/components/ui';
import { PersonIcon, PinIcon, ToolsIcon } from '@/components/ui/BrandIcons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';

const m = BRAND.founders[0];

/* Trois réponses aux trois questions d'un premier visiteur. Faits confirmés
   seulement : D-035 (neuf métiers), D-036 (Matteo dessine), D-043 (seul
   contact), zone et siège (site.js). */
const FACTS = [
  {
    icon: ToolsIcon,
    title: 'Ce que nous faisons',
    text: 'Neuf métiers, une seule entreprise à appeler : rénovation complète, finitions, cuisines, salles de bain, façade, toiture, châssis, aménagement extérieur et piscine.',
    link: { to: '/services', label: 'Voir les métiers' },
  },
  {
    icon: PersonIcon,
    title: 'Qui vous répond',
    text: `${m.name}. Il dessine vos plans et croquis, choisit les matériaux avec vous et reste votre seul contact jusqu’à la remise des clés.`,
    link: { href: `tel:${m.tel}`, label: `Appeler ${m.name}` },
  },
  {
    icon: PinIcon,
    title: 'Où nous travaillons',
    text: `Dans toute la Belgique : Bruxelles et les dix provinces. Siège : ${BRAND.address.street}, ${BRAND.address.city}.`,
    link: { to: '/#zone', label: 'Voir la carte' },
  },
];

/** Qui nous sommes (D-055) : juste après le hero, avant tout argument. */
export default function WhoWeAre() {
  return (
    <Section aria-labelledby="who-title" className="seam pt-section">
      <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 id="who-title" className="t-h2 max-w-[16ch] text-balance">
            Une entreprise bruxelloise, <span className="t-accent">depuis {BRAND.founded}.</span>
          </h2>
          <p className="t-lead mt-5 max-w-[46ch] text-ink/85">
            Chaudrel a commencé par les finitions : sols, cloisons, plafonnage, peinture. Aujourd’hui, nous prenons en
            charge la maison entière, du gros œuvre au jardin.
          </p>
          <p className="t-lead mt-3 max-w-[46ch] text-ink/85">
            Vous n’avez pas à chercher un plombier, un carreleur et un couvreur : nous coordonnons tous les
            intervenants.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to={CTA.to} size="lg" arrow onClick={() => track(EVENTS.QUOTE_CTA, { source: 'home_who' })}>
              {CTA.label}
            </Button>
            <TextLink to="/a-propos">Notre entreprise</TextLink>
          </div>
        </Reveal>

        <ul className="grid gap-8 lg:col-span-6 lg:col-start-7 lg:gap-9">
          {FACTS.map(({ icon: Icon, title, text, link }, i) => (
            <Reveal as="li" key={title} delay={i * 40} className="flex gap-4 sm:gap-6">
              <Icon aria-hidden="true" className="mt-0.5 size-6 flex-none text-gilt" />
              <div>
                <h3 className="t-h3">{title}</h3>
                <p className="t-body mt-1.5 max-w-[56ch] text-ink/80">{text}</p>
                <TextLink {...link} className="mt-2.5 text-bronze-ink">
                  {link.label}
                </TextLink>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
