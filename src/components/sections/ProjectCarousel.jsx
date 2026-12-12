import { Link } from 'react-router-dom';
import { Container, SectionHeading, TextLink } from '@/components/ui';
import Reveal from '@/lib/reveal';
import { EVENTS, track } from '@/lib/analytics';
import { imageAttrs } from '@/lib/image';
import { cn } from '@/lib/utils';
import { ArrowIcon } from '@/components/ui/Icons';

/* Grille symétrique : trois colonnes égales, même cadre pour toutes les
   photos. Une dernière rangée incomplète se centre (une ou deux cartes),
   jamais calée à gauche. Sur 6 colonnes, chaque carte en prend 2 ; sur
   tablette, 4 colonnes et 2 par carte. */
const SIZES_CARD = '(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw';

function centerClass(i, count) {
  const lgRest = count % 3;
  const smRest = count % 2;
  return cn(
    smRest === 1 && i === count - 1 && 'sm:col-start-2',
    lgRest !== 0 && i === count - lgRest && (lgRest === 1 ? 'lg:col-start-3' : 'lg:col-start-2'),
    // `sm:col-start-2` ne doit pas survivre au passage à 6 colonnes.
    smRest === 1 && i === count - 1 && !(lgRest !== 0 && i === count - lgRest) && 'lg:col-start-auto'
  );
}

/**
 * Les chantiers, en grille symétrique : trois photos de même cadre par
 * rangée, la nature des travaux et le titre dessous. La photo se découvre
 * une fois à l'apparition, puis avance très légèrement au survol ; rien ne
 * bouge au défilement.
 *
 * Le nom `ProjectCarousel` est conservé : c'est l'unique façon d'afficher
 * des chantiers (accueil, /realisations, pages métier).
 */
export default function ProjectCarousel({
  projects = [],
  sectionLabel = 'Nos chantiers',
  title = '',
  link,
}) {
  if (!projects.length) return null;

  return (
    <section aria-label={sectionLabel} className="py-section">
      <Container>
        {title && (
          <SectionHeading title={title} className="mb-block">
            {link && (
              <TextLink to={link.to} className="flex-none">
                {link.label}
              </TextLink>
            )}
          </SectionHeading>
        )}

        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-8">
          {projects.map((p, i) => {
            const to = `/realisations/${p.slug}`;
            return (
              <li key={p.slug} className={cn('sm:col-span-2', centerClass(i, projects.length))}>
                <Link
                  to={to}
                  onClick={() => track(EVENTS.PROJECT_VIEW, { project: p.slug, source: 'grid' })}
                  className="group block"
                >
                  <Reveal from="veil" className="aspect-[4/5] overflow-hidden rounded-lg bg-sand">
                    {/* Le volet anime ce bloc ; le survol anime la photo : deux transform séparés. */}
                    <div className="h-full w-full">
                      <img
                        {...imageAttrs(p.cover.src, SIZES_CARD)}
                        alt={p.cover.alt}
                        width={p.cover.w}
                        height={p.cover.h}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
                      />
                    </div>
                  </Reveal>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <p className="t-label text-gold-deep">{p.type}</p>
                      <h3 className="mt-2.5 font-display text-[1.5rem] leading-tight text-ink">{p.title}</h3>
                      {p.location && <p className="t-small mt-1 text-ink/70">{p.location}</p>}
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 grid h-11 w-11 flex-none place-items-center rounded border border-ink/15 text-ink/70 transition-[border-color,color,transform] duration-200 ease-soft group-hover:border-gold group-hover:text-gold-deep group-active:scale-95"
                    >
                      <ArrowIcon
                        size={18}
                        className="transition-transform duration-200 ease-soft group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
