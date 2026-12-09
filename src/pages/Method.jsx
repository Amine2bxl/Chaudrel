import PageHero from '@/components/sections/PageHero';
import MethodSteps from '@/components/sections/MethodSteps';
import ProjectStart from '@/components/sections/ProjectStart';
import { Container, PhotoSection, Section } from '@/components/ui';

const RULES = [
  {
    title: 'Ce qui est prévu est écrit',
    text: 'Le devis détaille les postes. Si un imprévu sort du cadre, on vous le dit avant, pas à la facture.',
  },
  {
    title: 'Un seul interlocuteur',
    text: 'Vous ne coordonnez pas cinq corps de métier. C’est notre travail, pas le vôtre.',
  },
  {
    title: 'Le chantier se déroule chez vous',
    text: 'Protection des surfaces, propreté quotidienne, remise en état. Cela fait partie du travail.',
  },
  {
    title: 'Terminé veut dire terminé',
    text: 'La livraison se fait ensemble. Tant qu’il reste une reprise, le chantier n’est pas fini.',
  },
];

export default function Method() {
  return (
    <>
      <PageHero
        title="Notre méthode."
        lead="Quatre étapes, quatre règles. Vous savez toujours où en est votre chantier."
      />

      <PhotoSection src="/photos/chantier-interieur.webp">
        <Container>
          <h2 className="t-h2">Les étapes.</h2>
          <MethodSteps className="mt-block" />
        </Container>
      </PhotoSection>

      <Section tone="cream">
        <Container>
          <h2 className="t-h2">Nos règles.</h2>
          <ul className="mt-block grid gap-x-12 border-t border-ink/15 sm:grid-cols-2">
            {RULES.map(({ title, text }) => (
              <li key={title} className="border-b border-ink/15 py-8">
                <h3 className="t-h3">{title}</h3>
                <p className="mt-2.5 max-w-[46ch] text-[16px] leading-relaxed text-ink/70">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProjectStart source="method" />
    </>
  );
}
