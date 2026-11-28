import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/sections/PageHeader';
import { Button, Container, Panel, Section, SectionHeading } from '@/components/ui';
import { Row } from '@/components/layout/ContactList';
import { QuoteDocIcon, SERVICE_ICONS, HouseIcon } from '@/components/ui/Icons';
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
        aside={
          <p className="t-label text-gold-light">
            {a.topic} · {readingTime(a)} min de lecture
          </p>
        }
      />
      <Section className="pt-block">
        <Container className="grid gap-5 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Sommaire" className="lg:col-span-4 xl:col-span-3">
            <Panel pad="p-6" className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <h2 className="t-label text-gold-deep">Sommaire</h2>
              <ol className="mt-4 space-y-2.5">
                {a.sections.map((s) => (
                  <li key={s.h}>
                    <a href={`#${anchor(s.h)}`} className="t-small link-line text-ink/75 hover:text-ink">
                      {s.h.replace(/^\d+\.\s*/, '')}
                    </a>
                  </li>
                ))}
              </ol>
            </Panel>
          </nav>
          <div className="lg:col-span-8 xl:col-span-8 xl:col-start-5">
            <Panel as="article" pad="p-7 sm:p-10 lg:p-12" className="prose-c">
              {a.sections.map((s) => (
                <section key={s.h}>
                  <h2 id={anchor(s.h)} className="scroll-mt-28">
                    {s.h}
                  </h2>
                  {s.body.map((b, i) => (
                    <Block key={i} b={b} />
                  ))}
                </section>
              ))}
            </Panel>
            <Panel pad="p-6 sm:p-8" className="mt-5">
              <p className="t-label text-gold-deep">Métiers liés</p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {a.services.map((sl) => (
                  <Row
                    key={sl}
                    to={`/services/${sl}`}
                    icon={SERVICE_ICONS[sl] || HouseIcon}
                    label={getService(sl)?.title}
                    compact
                  />
                ))}
              </div>
              <Button
                to="/devis"
                arrow
                className="mt-7"
                data-page-cta
                onClick={() => track(EVENTS.QUOTE_CTA, { source: `article_${a.slug}` })}
              >
                Demander un devis
              </Button>
            </Panel>
          </div>
        </Container>
      </Section>
      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <SectionHeading title="À lire aussi." />
          <Panel className="mt-block grid gap-2.5">
            {others.map((o) => (
              <Row
                key={o.slug}
                to={`/conseils/${o.slug}`}
                icon={QuoteDocIcon}
                label={o.title}
                hint={`${o.topic} · ${readingTime(o)} min`}
              />
            ))}
          </Panel>
        </Container>
      </Section>
    </>
  );
}
