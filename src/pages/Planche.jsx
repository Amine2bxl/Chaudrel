import PageHeader from '@/components/sections/PageHeader';
import FactsBand from '@/components/sections/FactsBand';
import { Button, Container, Panel, Section } from '@/components/ui';
import { AddressRow, ContactRows, Row, RowList } from '@/components/layout/ContactList';
import { CheckIcon, KeyIcon, QuoteDocIcon } from '@/components/ui/Icons';
import { imageAttrs } from '@/lib/image';
import { BRAND } from '@/data/site';
import { cn } from '@/lib/utils';

/**
 * Planche de référence du LOT 2 (noindex). Montre le système avant sa
 * généralisation : palette, bloc sous le Hero, verre fumé avec rangées sans
 * cadre, surface minérale, verre photographique, état sélectionné, et ce
 * même en-tête compact. À retirer une fois le système validé.
 */
const SWATCHES = [
  ['Charbon', 'bg-cream', '#1E1E1D', 'fond de page'],
  ['Ardoise', 'bg-bark', '#151618', 'champs profonds'],
  ['Graphite', 'bg-shell', '#292928', 'surfaces'],
  ['Ardoise claire', 'bg-slate', '#26282B', 'verre sur profond'],
  ['Gris minéral', 'bg-mineral', '#707273', 'filets, repos'],
  ['Pierre', 'bg-stone', '#B8B0A3', 'texte secondaire'],
  ['Ivoire', 'bg-ink', '#ECE7DE', 'texte'],
  ['Bronze', 'bg-gold', '#AE8A56', 'action, sélection'],
  ['Doré chaud', 'bg-gold-light', '#CDAE7E', 'détails'],
];

function Caption({ n, title, children }) {
  return (
    <div className="mb-8 max-w-[62ch]">
      <h2 className="font-display text-[1.6rem] leading-tight text-ink">
        {n}. {title}
      </h2>
      {children && <p className="t-small mt-2 text-stone">{children}</p>}
    </div>
  );
}

export default function Planche() {
  return (
    <>
      <PageHeader
        title="Planche de référence du système visuel."
        intro="Palette minérale, surfaces de verre, rangées sans cadre et bandeau compact, avant leur généralisation à toutes les pages."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Planche' }]}
      />

      <Section className="pt-[var(--header-gap)]">
        <Container>
          <Caption n={1} title="Palette minérale">
            Charbon et ardoise pour les fonds, graphite pour les surfaces, pierre et ivoire pour le texte. Le bronze ne
            sert plus qu’à l’action et à la sélection.
          </Caption>
          <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5 lg:grid-cols-9">
            {SWATCHES.map(([name, cls, hex, role]) => (
              <li key={name}>
                <span className={cn('block aspect-square rounded-[18px] border border-white/10', cls)} />
                <span className="mt-2.5 block text-[14px] font-medium text-ink">{name}</span>
                <span className="t-small block tabular-nums text-stone">{hex}</span>
                <span className="t-small block text-ink/55">{role}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <div className="pt-6">
        <Container>
          <Caption n={2} title="Bloc sous le Hero">
            Qui, quoi, où, et comment commencer : l’entreprise en une phrase, les six métiers en accès direct, deux
            façons de démarrer. Un seul panneau de verre fumé.
          </Caption>
        </Container>
      </div>
      <div className="-mt-section">
        <FactsBand />
      </div>

      <Section>
        <Container>
          <Caption n={3} title="Panneau principal : verre fumé, rangées sans cadre">
            Le panneau mord sur la photo : le flou a quelque chose à adoucir. À l’intérieur, des rangées séparées par un
            filet, sans cadre ; seule l’action est pleine.
          </Caption>
          <div className="grid items-center lg:grid-cols-12">
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-sand lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:aspect-[16/11]">
              <img
                {...imageAttrs('/photos/pf-1.webp', '(min-width: 1024px) 58vw, 100vw')}
                alt="Façade de brique sur deux niveaux, châssis anthracite neufs"
                width="1400"
                height="933"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <Panel
              pad="p-6 sm:p-9"
              radius="rounded-[28px]"
              className="relative z-[1] -mt-16 mx-3 sm:mx-6 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0"
            >
              <h3 className="font-display text-[1.6rem] leading-tight text-ink">Parlons de votre projet.</h3>
              <p className="t-body mt-3 text-stone">
                Le formulaire de devis est le plus rapide : il nous donne ce qu’il faut pour vous répondre utilement.
              </p>
              <ContactRows source="planche" className="mt-6" />
              <RowList className="border-t border-ink/[0.08]">
                <AddressRow />
              </RowList>
            </Panel>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <Caption n={4} title="Surfaces secondaires : minéral mat">
            Pour ce qui accompagne sans porter la section : listes, informations légales, aides. Ni flou, ni reflet,
            ni ombre portée ; un grain léger.
          </Caption>
          <div className="grid gap-5 lg:grid-cols-12">
            <Panel variant="mineral" pad="p-6 sm:p-8" radius="rounded-[24px]" className="lg:col-span-7">
              <h3 className="font-display text-[1.35rem] leading-tight text-ink">Avant de nous appeler</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {[
                  'la commune du chantier',
                  'les pièces ou parties concernées',
                  'quelques photos, même prises au téléphone',
                  'votre calendrier, et un budget si vous en avez un',
                ].map((t) => (
                  <li key={t} className="t-body flex items-start gap-3 text-ink/85">
                    <CheckIcon size={18} aria-hidden="true" className="mt-[3px] flex-none text-stone" />
                    {t}
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel variant="mineral" pad="p-6 sm:p-8" radius="rounded-[24px]" className="lg:col-span-5">
              <h3 className="font-display text-[1.35rem] leading-tight text-ink">Identité</h3>
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
                {[
                  ['Raison sociale', `${BRAND.legalName} ${BRAND.legalForm}`],
                  ['Fondée en', String(BRAND.founded)],
                  ['Siège', `${BRAND.address.postalCode} ${BRAND.address.city}`],
                  ['Entreprise', BRAND.vatDisplay],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="t-small text-stone">{k}</dt>
                    <dd className="t-body mt-0.5 text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <Caption n={5} title="Verre photographique">
            Sur une image seulement : plus clair, plus flou, pour laisser lire la photo derrière.
          </Caption>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand sm:aspect-[16/9]">
            <img
              {...imageAttrs('/photos/pf-4.webp', '100vw')}
              alt="Maison en brique rouge, toiture neuve en tuiles sombres et volume enduit au rez-de-chaussée"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
              style={{ objectPosition: '50% 60%' }}
              className="h-full w-full object-cover"
            />
            <Panel
              variant="photo"
              pad="p-5 sm:p-7"
              radius="rounded-[22px]"
              className="absolute inset-x-3 bottom-3 text-[#ECE7DE] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[25rem]"
            >
              <h3 className="font-display text-[1.5rem] leading-tight">Toitures et volumes</h3>
              <p className="t-small mt-2 text-[#ECE7DE]/80">Couvertures neuves, sur une maison de brique et un volume construit de neuf.</p>
              <Button to="/realisations/toitures-et-volumes" variant="soft" size="sm" arrow className="mt-5">
                Voir le chantier
              </Button>
            </Panel>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <Caption n={6} title="État sélectionné">
            La seule surface teintée de bronze : ce que le visiteur a choisi.
          </Caption>
          <Panel pad="p-3 sm:p-4" className="max-w-xl">
            <RowList>
              <Row icon={QuoteDocIcon} label="Toiture" hint="Charpente, couverture, zinguerie" className="is-selected border border-transparent" />
              <Row icon={KeyIcon} label="Façade" hint="Ravalement, isolation, crépi" />
            </RowList>
          </Panel>
        </Container>
      </Section>
    </>
  );
}
