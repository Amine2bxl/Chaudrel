import { Link } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { ArrowGlyph, Container, Section } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { ARTICLES, readingTime } from '@/data/articles';

/** /conseils - index éditorial des articles. */
export default function Advice() {
  return (
    <>
      <PageHeader
        title="Conseils."
        intro="Préparer un projet, comprendre les travaux, comparer les solutions : des repères concrets pour aborder une rénovation sereinement."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Conseils' }]}
      />
      <Section className="pt-block">
        <Container>
          <ul className="border-t border-ink/12">
            {ARTICLES.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 50} className="border-b border-ink/12">
                <Link to={`/conseils/${a.slug}`} className="group grid gap-4 py-9 lg:grid-cols-12 lg:items-baseline lg:gap-8">
                  <span className="t-caption text-ink/55 lg:col-span-2">
                    {a.topic} · {readingTime(a)} min
                  </span>
                  <span className="lg:col-span-6">
                    <span className="t-h3 block transition-colors group-hover:text-gold-light">{a.title}</span>
                  </span>
                  <span className="flex items-start justify-between gap-6 lg:col-span-4">
                    <span className="t-small text-ink/70">{a.excerpt}</span>
                    <ArrowGlyph className="mt-1 text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-gold-light" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
