import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { ArrowGlyph, Button, Container, Section } from '@/components/ui';
import { EVENTS, track } from '@/lib/analytics';
import { ARTICLES, getArticle, readingTime } from '@/data/articles';
import { getService } from '@/data/services';

const anchor = (h) =>
  h
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function Block({ b }) {
  if (typeof b === 'string') return <p>{b}</p>;
  if (b.list)
    return (
      <ul>
        {b.list.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    );
  return (
    <ol>
      {b.steps.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </ol>
  );
}

/** /conseils/:slug - un article en mode lecture : sommaire, sections, métiers liés. */
export default function Article() {
  const { slug } = useParams();
  const a = getArticle(slug);
  useEffect(() => {
    if (a) track(EVENTS.ARTICLE_VIEW, { article: a.slug });
  }, [a]);
  if (!a) return <Navigate to="/conseils" replace />;
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        title={a.title}
        intro={a.intro}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Conseils', to: '/conseils' }, { label: a.title }]}
        aside={<p className="t-caption text-ink/55">{a.topic} · {readingTime(a)} min de lecture</p>}
      />
      <Section className="pt-block">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Sommaire" className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <h2 className="t-label text-ink/55">Sommaire</h2>
              <ol className="mt-4 space-y-2.5 border-l border-ink/15 pl-4">
                {a.sections.map((s) => (
                  <li key={s.h}>
                    <a href={`#${anchor(s.h)}`} className="t-small link-under text-ink/75 hover:text-ink">
                      {s.h.replace(/^\d+\.\s*/, '')}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="prose-c lg:col-span-7 lg:col-start-5">
            {a.sections.map((s) => (
              <section key={s.h}>
                <h2 id={anchor(s.h)}>{s.h}</h2>
                {s.body.map((b, i) => (
                  <Block key={i} b={b} />
                ))}
              </section>
            ))}
            <div className="!mt-14 border-t border-ink/15 pt-8">
              <p className="t-small text-ink/65">Métiers liés</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {a.services.map((sl) => (
                  <li key={sl} className="!m-0 !p-0 before:!hidden">
                    <Link to={`/services/${sl}`} className="t-small link-under text-ink">
                      {getService(sl)?.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button to="/devis" arrow className="mt-8" data-page-cta onClick={() => track(EVENTS.QUOTE_CTA, { source: `article_${a.slug}` })}>
                Demander un devis
              </Button>
            </div>
          </article>
        </Container>
      </Section>
      <Section tone="paper">
        <Container>
          <h2 className="t-h2">À lire aussi.</h2>
          <ul className="mt-block border-t border-ink/20">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-ink/20">
                <Link to={`/conseils/${o.slug}`} className="group flex items-center justify-between gap-6 py-6">
                  <span className="t-h3 transition-colors group-hover:text-gold-light">{o.title}</span>
                  <ArrowGlyph className="flex-none text-ink/50 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
