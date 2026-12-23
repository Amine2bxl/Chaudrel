import { BRAND, VALUES } from '@/data/site';
import { Container, Section, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';

/**
 * Qui nous sommes et ce qu'on y gagne (D-056) : une phrase, puis les quatre
 * valeurs ajoutées en grand. Pas d'image : la section repose l'œil entre la
 * pièce du hero et les métiers. Faits vérifiés seulement (site.js, VALUES).
 */
export default function WhoWeAre() {
  return (
    <Section aria-labelledby="who-title" className="seam pt-section">
      <Container>
        <Reveal>
          <SectionHeading
            id="who-title"
            title="Une entreprise bruxelloise,"
            accent={`depuis ${BRAND.founded}.`}
            lead="Voici ce que vous gagnez à tout nous confier."
          >
            <TextLink to="/a-propos">Notre entreprise</TextLink>
          </SectionHeading>
        </Reveal>
        <ul className="mt-block grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 40}
              className="grid grid-cols-[6.5rem_1fr] items-baseline border-t border-ink/[0.14] py-5 sm:block sm:pb-0"
            >
              <p className="whitespace-nowrap font-display text-[2rem] leading-none text-gilt sm:text-[3rem]">{v.value}</p>
              <div className="sm:mt-4">
                <h3 className="t-h3">{v.title}</h3>
                <p className="t-body mt-1 max-w-[30ch] text-ink/80">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
