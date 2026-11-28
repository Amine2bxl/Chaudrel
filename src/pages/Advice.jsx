import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { Container, Panel, Section } from '@/components/ui';
import { ArrowIcon } from '@/components/ui/Icons';
import Reveal from '@/lib/reveal';
import { ARTICLES, readingTime } from '@/data/articles';

/** /conseils - les articles, une carte de verre chacun. */
export default function Advice() {
  return (
    <>
      <PageHeader
        title="Des repères avant de rénover."
        intro="Préparer un projet, comprendre les travaux, comparer les solutions : des repères concrets pour aborder une rénovation sereinement."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Conseils' }]}
      />
      <Section className="pt-block">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2">
            {ARTICLES.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={(i % 2) * 80}>
                <Panel pad="p-0" className="h-full">
                  <Link to={`/conseils/${a.slug}`} className="group flex h-full flex-col p-7 sm:p-9">
                    <span className="t-label text-gold-light">
                      {a.topic} · {readingTime(a)} min
                    </span>
                    <span className="mt-4 font-display text-[1.6rem] leading-tight text-ink sm:text-[1.9rem]">
                      <span className="link-line">{a.title}</span>
                    </span>
                    <span className="t-body mt-4 flex-1 text-ink/70">{a.excerpt}</span>
                    <span className="t-label mt-7 inline-flex items-center gap-2 text-ink">
                      Lire
                      <ArrowIcon
                        size={16}
                        aria-hidden="true"
                        className="text-ink/50 transition-[color,transform] duration-200 ease-soft group-hover:translate-x-0.5 group-hover:text-gold-light"
                      />
                    </span>
                  </Link>
                </Panel>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
