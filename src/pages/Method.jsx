import PageHeader from '@/components/sections/PageHeader';
import FaqAccordion from '@/components/sections/FaqAccordion';
import { Button, Container, Panel, Section, SectionHeading, TextLink } from '@/components/ui';
import { KeyIcon, CheckIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { METHOD } from '@/data/method';
import { FAQ_GROUPS } from '@/data/faqs';

/**
 * /methode - les quatre étapes, une carte de verre chacune : ce qui se passe,
 * ce qu'on aborde ensemble, ce que vous avez en main à la fin de l'étape.
 * Aucun délai promis.
 */
export default function Method() {
  const chantier = FAQ_GROUPS.find((g) => g.id === 'chantier').items;
  return (
    <>
      <PageHeader
        title="Quatre étapes, de la visite à la livraison."
        intro="Pour savoir à chaque moment où en est votre projet, et ce qui vient ensuite."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Notre méthode' }]}
      />

      <Section className="pt-block">
        <Container>
          <ol className="space-y-5">
            {METHOD.map((m) => (
              <Reveal as="li" key={m.n}>
                <Panel pad="p-7 sm:p-10" className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-6">
                    <span className="font-display text-[3rem] leading-none text-ink/25 tabular-nums">
                      {String(m.n).padStart(2, '0')}
                    </span>
                    <h2 className="mt-4 font-display text-[1.9rem] leading-tight text-ink sm:text-[2.25rem]">
                      {m.title}
                    </h2>
                    <p className="t-body measure mt-5 text-ink/75">{m.text}</p>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="t-label text-gold-deep">Ce que nous abordons ensemble</p>
                    <ul className="mt-4 space-y-3">
                      {m.details.map((d) => (
                        <li key={d} className="t-body flex items-start gap-3 text-ink/80">
                          <CheckIcon size={18} className="mt-[3px] flex-none text-gold-light" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <p className="t-small mt-7 flex items-start gap-3 rounded-lg border border-gold/40 bg-gold/[0.08] px-4 py-3 text-ink/85">
                      <KeyIcon size={18} className="mt-[2px] flex-none text-gold-light" aria-hidden="true" />
                      <span>
                        <span className="text-ink/60">À la fin de l’étape : </span>
                        {m.youGet}
                      </span>
                    </p>
                  </div>
                </Panel>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              to="/devis"
              size="lg"
              arrow
              data-page-cta
              onClick={() => track(EVENTS.QUOTE_CTA, { source: 'method' })}
            >
              Commencer par la demande de devis
            </Button>
            <Button to="/conseils/ordre-des-travaux-renovation-complete" variant="soft" size="lg">
              L’ordre des travaux, étape par étape
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <SectionHeading title="Pendant le chantier.">
            <TextLink to="/faq" className="flex-none">
              Toutes les questions
            </TextLink>
          </SectionHeading>
          <FaqAccordion items={chantier} className="mt-block" />
        </Container>
      </Section>
    </>
  );
}
