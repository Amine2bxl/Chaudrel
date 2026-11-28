import PageHeader from '@/components/sections/PageHeader';
import FaqList from '@/components/sections/FaqList';
import { Button, Container, Section, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { METHOD } from '@/data/method';
import { FAQ_GROUPS } from '@/data/faqs';

/**
 * /methode - les quatre étapes, chacune en un bloc : ce qui se passe, ce
 * qu'on aborde ensemble, ce que vous avez en main à la fin de l'étape.
 * Aucun délai promis.
 */
export default function Method() {
  const chantier = FAQ_GROUPS.find((g) => g.id === 'chantier').items;
  return (
    <>
      <PageHeader
        title="Notre méthode."
        intro="Quatre étapes, de la première conversation à la remise des clés : pour savoir à chaque moment où en est votre projet, et ce qui vient ensuite."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Notre méthode' }]}
      />

      <Section className="pt-block">
        <Container>
          <ol>
            {METHOD.map((m) => (
              <li key={m.n} className="grid gap-8 border-b border-ink/12 py-12 first:pt-0 lg:grid-cols-12 lg:gap-8 lg:py-16">
                <Reveal className="lg:col-span-1">
                  <span className="t-num block text-[3rem] font-extralight leading-none text-gold-light">{m.n}</span>
                </Reveal>
                <Reveal delay={60} className="lg:col-span-5">
                  <h2 className="t-h2">{m.title}</h2>
                  <p className="t-body mt-5 max-w-[52ch] text-ink/75">{m.text}</p>
                </Reveal>
                <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
                  <h3 className="t-label text-ink/55">Ce que nous abordons ensemble</h3>
                  <ul className="mt-4 space-y-2.5">
                    {m.details.map((d) => (
                      <li key={d} className="t-body flex gap-3 text-ink/85">
                        <span aria-hidden="true" className="mt-[0.8em] h-px w-3 flex-none bg-gold" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <p className="t-small mt-6 border-l border-gold pl-4 text-ink/80">
                    <span className="text-ink/55">À la fin de l’étape : </span>
                    {m.youGet}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button to="/devis" size="lg" arrow data-page-cta onClick={() => track(EVENTS.QUOTE_CTA, { source: 'method' })}>
              Commencer par la demande de devis
            </Button>
            <Button to="/conseils/ordre-des-travaux-renovation-complete" variant="soft" size="lg">
              L’ordre des travaux, étape par étape
            </Button>
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 className="t-h2 max-w-[12ch] lg:col-span-4">Pendant le chantier.</h2>
          <div className="lg:col-span-8">
            <FaqList items={chantier} />
            <TextLink to="/faq" className="mt-8">
              Toutes les questions fréquentes
            </TextLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
