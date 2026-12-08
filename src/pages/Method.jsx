import { HouseIcon, KeyIcon, PersonIcon, QuoteDocIcon } from '@/components/ui/Icons';
import PageHero from '@/components/sections/PageHero';
import MethodSteps from '@/components/sections/MethodSteps';
import ProjectStart from '@/components/sections/ProjectStart';
import { Container, Section } from '@/components/ui';

const RULES = [
  {
    icon: QuoteDocIcon,
    title: 'Ce qui est prévu est écrit',
    text: 'Le devis détaille les postes. Si un imprévu sort du cadre, on vous le dit avant, pas à la facture.',
  },
  {
    icon: PersonIcon,
    title: 'Un seul interlocuteur',
    text: 'Vous ne coordonnez pas cinq corps de métier. C’est notre travail, pas le vôtre.',
  },
  {
    icon: HouseIcon,
    title: 'Le chantier se déroule chez vous',
    text: 'Protection des surfaces, propreté quotidienne, remise en état. Cela fait partie du travail.',
  },
  {
    icon: KeyIcon,
    title: 'Terminé veut dire terminé',
    text: 'La livraison se fait ensemble. Tant qu’il reste une reprise, le chantier n’est pas fini.',
  },
];

export default function Method() {
  return (
    <>
      <PageHero
        title="Notre méthode."
        lead="Quatre étapes et quatre règles. À chaque moment, vous savez où en est votre chantier et qui vous répond."
      />

      <Section tone="ink">
        <Container>
          <h2 className="t-h2">Les étapes.</h2>
          <MethodSteps className="mt-block" />
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <h2 className="t-h2">Nos règles.</h2>
          <ul className="mt-block grid gap-x-12 border-t border-ink/15 sm:grid-cols-2">
            {RULES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 border-b border-ink/15 py-8">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-md bg-stone text-bronze-deep">
                  <Icon size={24} />
                </span>
                <span>
                  <h3 className="t-h3">{title}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-ink/75">{text}</p>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProjectStart source="method" />
    </>
  );
}
