/**
 * Source unique du SEO : titres, descriptions, canonical, Open Graph,
 * hreflang et données structurées de chaque route. Utilisé par <Seo>
 * (navigation dans le site) et par scripts/prerender.js (HTML statique).
 *
 * Lancement en français (fr-BE). Pour ajouter le néerlandais ou l'anglais
 * (DD-12) : routes préfixées /nl/, /en/, et une entrée par langue dans
 * `alternates` (voir build()).
 */

import { BRAND, SITE_URL } from '@/data/site';
import { PROJECTS, getProject } from '@/data/projects';
import { SERVICES, getService } from '@/data/services';
import { FAQS } from '@/data/faqs';
import { ARTICLES, getArticle } from '@/data/articles';

const DEFAULT_OG = `${SITE_URL}/og-image.jpg`;
const abs = (p) => (p?.startsWith('http') ? p : `${SITE_URL}${p || ''}`);
const BUSINESS_ID = `${SITE_URL}/#business`;

/* ---------------- JSON-LD réutilisables ---------------- */

export const localBusinessLd = () => ({
  '@context': 'https://schema.org',
  '@type': ['GeneralContractor', 'HomeAndConstructionBusiness'],
  '@id': BUSINESS_ID,
  name: BRAND.legalName,
  alternateName: BRAND.name,
  description:
    'Entreprise de rénovation basée à Schaerbeek, active dans toute la Belgique : rénovation complète, finitions intérieures, aménagement extérieur, toiture, façade et piscine.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/chaudrel-logo.jpg`,
  image: DEFAULT_OG,
  ...(BRAND.phones.length ? { telephone: BRAND.phones.map((p) => p.tel) } : {}),
  email: BRAND.email,
  vatID: BRAND.vat,
  foundingDate: String(BRAND.founded),
  address: {
    '@type': 'PostalAddress',
    streetAddress: BRAND.address.street,
    postalCode: BRAND.address.postalCode,
    addressLocality: BRAND.address.city,
    addressRegion: BRAND.address.region,
    addressCountry: BRAND.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: BRAND.address.geo.lat, longitude: BRAND.address.geo.lng },
  areaServed: [{ '@type': 'Country', name: 'Belgique' }, ...BRAND.areaServed.map((name) => ({ '@type': 'City', name }))],
  sameAs: Object.values(BRAND.socials),
  // `openingHours` absent tant que les horaires ne sont pas confirmés (PENDING.hours).
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Métiers de la rénovation',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}/services/${s.slug}` },
    })),
  },
});

const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

const crumbs = (...items) => breadcrumbLd([{ name: 'Accueil', path: '/' }, ...items]);

const faqLd = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/* ---------------- Métadonnées par route ---------------- */

const STATIC = {
  '/': {
    title: 'Chaudrel Rénovation | Entreprise de rénovation en Belgique',
    description:
      'Rénovation complète de maisons et d’appartements, toiture, façade, finitions intérieures, aménagement extérieur et piscine. Schaerbeek, toute la Belgique. Devis gratuit.',
    image: abs('/photos/maison-brique.webp'),
    priority: '1.0',
    ld: () => [
      localBusinessLd(),
      { '@context': 'https://schema.org', '@type': 'WebSite', url: `${SITE_URL}/`, name: BRAND.legalName, inLanguage: 'fr-BE' },
    ],
  },
  '/services': {
    title: 'Nos six métiers de la rénovation | Chaudrel',
    description:
      'Rénovation complète, finitions intérieures, aménagement extérieur, toiture, façade et piscine : explorez la maison en 3D et découvrez chaque métier.',
    priority: '0.9',
    ld: () => [
      crumbs({ name: 'Services', path: '/services' }),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: SERVICES.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE_URL}/services/${s.slug}`,
          name: s.title,
        })),
      },
    ],
  },
  '/realisations': {
    title: 'Réalisations : nos chantiers en photos | Chaudrel',
    description:
      'Toitures, façades, châssis, portes et abords : des chantiers réalisés par Chaudrel Rénovation en Belgique, décrits pour ce que montrent les photos.',
    priority: '0.9',
    ld: () => [
      crumbs({ name: 'Réalisations', path: '/realisations' }),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE_URL}/realisations/${p.slug}`,
          name: p.title,
        })),
      },
    ],
  },
  '/methode': {
    title: 'Notre méthode : de la visite à la livraison | Chaudrel',
    description:
      'Contact et visite, devis détaillé poste par poste, organisation du chantier, livraison : les quatre étapes d’un projet avec Chaudrel Rénovation.',
    ld: () => [crumbs({ name: 'Notre méthode', path: '/methode' })],
  },
  '/a-propos': {
    title: 'À propos : entreprise de rénovation à Schaerbeek | Chaudrel',
    description: `Entreprise familiale de rénovation fondée en ${BRAND.founded}, siège à Schaerbeek : ses responsables, sa façon de travailler et sa zone d’intervention, toute la Belgique.`,
    ld: () => [localBusinessLd(), crumbs({ name: 'À propos', path: '/a-propos' })],
  },
  '/contact': {
    title: 'Contact : téléphone, WhatsApp, adresse | Chaudrel',
    description:
      'Téléphone, WhatsApp, e-mail et adresse du siège à Schaerbeek. Pour un projet, demandez un devis gratuit en ligne.',
    ld: () => [
      crumbs({ name: 'Contact', path: '/contact' }),
      { '@context': 'https://schema.org', '@type': 'ContactPage', url: `${SITE_URL}/contact`, about: { '@id': BUSINESS_ID } },
    ],
  },
  '/conseils': {
    title: 'Conseils pour rénover sa maison | Chaudrel',
    description:
      'Préparer une demande de devis, lire un devis, comprendre l’ordre des travaux, choisir pour sa toiture ou sa façade : des repères concrets pour les propriétaires.',
    ld: () => [crumbs({ name: 'Conseils', path: '/conseils' })],
  },
  '/faq': {
    title: 'Questions fréquentes sur la rénovation | Chaudrel',
    description:
      'Devis gratuit, déroulement du chantier, matériaux, permis, zone d’intervention : les réponses aux questions qu’on nous pose le plus souvent.',
    ld: () => [faqLd(FAQS), crumbs({ name: 'Questions fréquentes', path: '/faq' })],
  },
  '/devis': {
    title: 'Demander un devis de rénovation gratuit | Chaudrel',
    description:
      'Décrivez votre projet en quelques étapes : type de travaux, lieu, calendrier, photos. Gratuit et sans engagement, partout en Belgique.',
    priority: '0.9',
    ld: () => [crumbs({ name: 'Demander un devis', path: '/devis' })],
  },
  '/mentions-legales': {
    title: 'Mentions légales | Chaudrel Rénovation',
    description: 'Éditeur du site, hébergement, assurance et informations légales de Chaudrel Rénovation SRL.',
    priority: '0.2',
    ld: () => [],
  },
  '/confidentialite': {
    title: 'Politique de confidentialité | Chaudrel Rénovation',
    description:
      'Données collectées par le formulaire de devis, finalités, sous-traitants, durées de conservation et exercice de vos droits.',
    priority: '0.2',
    ld: () => [],
  },
  '/planche': {
    title: 'Planche de référence | Chaudrel',
    description: 'Planche de validation du système visuel (usage interne).',
    robots: 'noindex, nofollow',
    ld: () => [],
  },
  '/liens': {
    title: 'Tous nos liens | Chaudrel Rénovation',
    description: 'Devis gratuit, WhatsApp, téléphone, réalisations et réseaux sociaux de Chaudrel Rénovation.',
    // Page de passage depuis les bios réseaux : indexée, elle concurrencerait l'accueil.
    robots: 'noindex, follow',
    ld: () => [],
  },
};

export function metaFor(pathname = '/') {
  const path = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';

  if (STATIC[path]) {
    const m = STATIC[path];
    return build({ ...m, path, ld: m.ld() });
  }

  const project = path.match(/^\/realisations\/([^/]+)$/);
  if (project) {
    const p = getProject(project[1]);
    if (p)
      return build({
        path,
        title: `${p.title} : ${p.type.toLowerCase()}${p.location ? ` à ${p.location}` : ''} | Chaudrel`,
        description: p.summary,
        image: abs(p.cover.src),
        priority: '0.7',
        ld: [
          crumbs({ name: 'Réalisations', path: '/realisations' }, { name: p.title, path }),
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: p.title,
            description: p.description,
            image: p.images.map((im) => ({ '@type': 'ImageObject', contentUrl: abs(im.src), caption: im.alt })),
            about: p.type,
            ...(p.location ? { locationCreated: { '@type': 'Place', name: p.location } } : {}),
            ...(p.year ? { dateCreated: String(p.year) } : {}),
            creator: { '@id': BUSINESS_ID },
          },
        ],
      });
  }

  const service = path.match(/^\/services\/([^/]+)$/);
  if (service) {
    const s = getService(service[1]);
    if (s)
      return build({
        path,
        title: s.seo.title,
        description: s.seo.description,
        image: s.image ? abs(s.image.src) : undefined,
        priority: '0.9',
        ld: [
          crumbs({ name: 'Services', path: '/services' }, { name: s.title, path }),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: s.title,
            serviceType: s.title,
            description: s.intro,
            provider: { '@id': BUSINESS_ID },
            areaServed: { '@type': 'Country', name: 'Belgique' },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: s.title,
              itemListElement: s.groups.flatMap((g) => g.items).map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
            },
            url: abs(path),
          },
          ...(s.faqs?.length ? [faqLd(s.faqs)] : []),
        ],
      });
  }

  const article = path.match(/^\/conseils\/([^/]+)$/);
  if (article) {
    const a = getArticle(article[1]);
    if (a)
      return build({
        path,
        title: `${a.title} | Chaudrel`,
        description: a.excerpt,
        type: 'article',
        priority: '0.6',
        ld: [
          crumbs({ name: 'Conseils', path: '/conseils' }, { name: a.title, path }),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: a.title,
            description: a.excerpt,
            inLanguage: 'fr-BE',
            mainEntityOfPage: abs(path),
            author: { '@id': BUSINESS_ID },
            publisher: { '@id': BUSINESS_ID },
            about: a.services.map((sl) => getService(sl)?.title).filter(Boolean),
          },
        ],
      });
  }

  return build({
    path,
    title: 'Page introuvable | Chaudrel',
    description: 'Cette page n’existe pas ou a été déplacée.',
    robots: 'noindex, follow',
    ld: [],
  });
}

function build({ path, title, description, image, robots, type = 'website', priority = '0.7', ld = [] }) {
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;
  return {
    path,
    title,
    description,
    canonical,
    image: image || DEFAULT_OG,
    type,
    priority,
    robots: robots || 'index, follow, max-image-preview:large',
    // Une seule langue aujourd'hui ; les versions nl/en s'ajouteront ici.
    alternates: [
      { hreflang: 'fr-BE', href: canonical },
      { hreflang: 'x-default', href: canonical },
    ],
    jsonLd: ld,
  };
}

/** Toutes les routes à pré-rendre (build statique + sitemap). */
export function allRoutes() {
  return [
    ...Object.keys(STATIC),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PROJECTS.map((p) => `/realisations/${p.slug}`),
    ...ARTICLES.map((a) => `/conseils/${a.slug}`),
  ];
}

/**
 * llms.txt : résumé lisible par les assistants de recherche, généré au build
 * depuis les mêmes données que le site (aucune dérive possible).
 */
export function llmsTxt() {
  const u = (p) => `${SITE_URL}${p}`;
  const team = BRAND.team.map((m) => m.name).join(', ');
  return [
    `# ${BRAND.legalName}`,
    '',
    `> Entreprise de rénovation fondée en ${BRAND.founded}, siège à Schaerbeek (Bruxelles), active dans toute la Belgique.`,
    '> Rénovation complète de maisons et d’appartements, et six métiers : rénovation complète, finitions intérieures, aménagement extérieur, toiture, façade, piscine.',
    `> ${BRAND.promises.quote}.`,
    '',
    '## Métiers',
    ...SERVICES.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}) : ${s.excerpt} Prestations : ${s.groups.flatMap((g) => g.items).join(', ')}.`),
    '',
    '## Méthode',
    '1. Contact et visite',
    '2. Devis détaillé, poste par poste',
    '3. Organisation et réalisation',
    '4. Livraison, visite de fin de chantier ensemble',
    '',
    '## Réalisations',
    ...PROJECTS.map((p) => `- [${p.title}](${u(`/realisations/${p.slug}`)}) : ${p.summary}`),
    '',
    '## Conseils',
    ...ARTICLES.map((a) => `- [${a.title}](${u(`/conseils/${a.slug}`)}) : ${a.excerpt}`),
    '',
    '## Contact',
    `- Demande de devis en ligne : ${u('/devis')}`,
    ...BRAND.phones.map((p) => `- Téléphone (${p.name}) : ${p.number}`),
    `- E-mail : ${BRAND.email.toLowerCase()}`,
    `- Adresse : ${BRAND.address.street}, ${BRAND.address.postalCode} ${BRAND.address.city}, Belgique`,
    `- Page contact : ${u('/contact')}`,
    '',
    '## Entreprise',
    `- ${BRAND.legalName} ${BRAND.legalForm}, numéro d’entreprise ${BRAND.vatDisplay}`,
    `- Responsables : ${team}`,
    `- Zone d’intervention : ${BRAND.zone}`,
    `- À propos : ${u('/a-propos')} · Questions fréquentes : ${u('/faq')}`,
    '',
  ].join('\n');
}
