/**
 * Réalisations Chaudrel - modèle de données unique.
 *
 * Ajouter un chantier = ajouter un objet dans PROJECTS. Aucun composant ni
 * aucune route à toucher : la page /realisations, les pages /realisations/[slug],
 * le sitemap, les métadonnées et les données structurées se régénèrent seuls.
 *
 * Schéma d'un projet :
 *   slug        identifiant d'URL (kebab-case, stable)
 *   title       nom du chantier
 *   type        nature, en clair (« Rénovation complète », « Cuisine sur mesure »)
 *   domain      Intérieur, Enveloppe ou Extérieur (DOMAINS de services.js),
 *               pour les filtres de /realisations
 *   categories  ids de CATEGORIES, pour les projets liés
 *   services    slugs des métiers mobilisés (services.js), le premier sert
 *               d'appel pré-rempli « Un projet similaire ? » (/devis?metier=)
 *   location    commune réelle - null tant que non confirmée (non affichée)
 *   year        année de livraison - null tant que Chaudrel ne l'a pas confirmée
 *               (TODO_VALIDATION). Affichée uniquement si renseignée.
 *   featured    mis en avant sur l'accueil et en tête de portfolio
 *   summary     une phrase, sert d'accroche et de meta description
 *   description paragraphe de contexte
 *   works       postes réellement réalisés
 *   materials   matières employées
 *   cover       image d'ouverture { src, alt, w, h }
 *   images      galerie [{ src, alt, w, h }] - alt factuels, jamais inventés
 *   beforeAfter { before, after } - uniquement pour deux photos prises du même
 *               point de vue (aucune des paires `ba-*` actuelles ne l'est)
 *
 * ⚠️ Novembre 2026 : les fiches précédentes (« Cuisine Ixelles », « Villa
 *    Tervuren », « Terrasse Woluwe »…) reprenaient des titres de la V1 et leur
 *    associaient des photos qui montraient autre chose (une porte d'entrée sous
 *    « terrasse en pierre naturelle », une façade sous « cuisine sur mesure »).
 *    Les réalisations sont donc regroupées par nature de travaux et chaque
 *    texte décrit ce que montrent les photos. `location` reste null tant que
 *    Chaudrel n'a pas confirmé la commune d'un chantier : elle n'est alors pas
 *    affichée. Les anciennes adresses redirigent (LEGACY_SLUGS, vercel.json).
 *
 * ⚠️ PHOTOS - qualité inégale, signalée à Chaudrel. `pf-2` et `pf-3` sont des
 *    portraits basse définition (900×1125) ; les `ba-*` sont en 1200×800. Une
 *    vraie série de prises de vue reste le meilleur investisement visuel du
 *    site. Aucune image n'est inventée ni remplacée par du stock.
 */

export const CATEGORIES = [
  { id: 'facade', label: 'Façade' },
  { id: 'menuiseries', label: 'Châssis' },
  { id: 'gros-oeuvre', label: 'Extension' },
  { id: 'toiture', label: 'Toiture' },
  { id: 'exterieur', label: 'Aménagement extérieur' },
];

const img = (src, alt, w, h) => ({ src, alt, w, h });

export const PROJECTS = [
  {
    slug: 'abords-et-garages',
    title: 'Aménagement extérieur',
    type: 'Aménagement extérieur',
    domain: 'exterieur',
    categories: ['exterieur'],
    services: ['amenagement-exterieur', 'chassis-et-portes'],
    location: null,
    year: null,
    featured: true,
    summary: 'Allée asphaltée devant une grande maison en brique, et une rangée de garages à portes sectionnelles.',
    description: 'Une allée neuve en asphalte, bordée de pavés, mène aux garages. Ailleurs, des portes sectionnelles blanches sur une rangée de garages en brique.',
    works: ['Allée et entrée de garage', 'Bordures', 'Portes de garage sectionnelles'],
    materials: [],
    cover: img('/photos/maison-brique.webp', 'Grande maison en brique, allée neuve en asphalte et garages', 1000, 1333),
    images: [
      img('/photos/maison-brique.webp', 'Grande maison en brique, allée neuve en asphalte et garages', 1000, 1333),
      img('/photos/ba-allee-apres.webp', 'Rangée de garages en brique, portes sectionnelles blanches', 1200, 800),
    ],
  },
  {
    slug: 'chassis-et-volets',
    title: 'Châssis',
    type: 'Châssis et portes',
    domain: 'enveloppe',
    categories: ['menuiseries', 'facade'],
    services: ['chassis-et-portes'],
    location: null,
    year: null,
    featured: true,
    summary:
      'Menuiseries anthracite et brunes posées dans des façades existantes, en brique comme en pierre, volets roulants compris.',
    description: 'Les façades gardent leur parement, les baies changent : anthracite dans la brique rouge, brun sur brique blanche, blanc dans la pierre.',
    works: ['Châssis', 'Portes', 'Volets roulants', 'Raccords de façade'],
    materials: [],
    cover: img('/photos/pf-2.webp', 'Maison en brique rouge, châssis et porte anthracite, volets roulants', 900, 1125),
    images: [
      img('/photos/pf-2.webp', 'Maison en brique rouge, châssis et porte anthracite, volets roulants', 900, 1125),
      img('/photos/pf-1.webp', 'Façade de brique sur deux niveaux, châssis anthracite neufs', 1400, 933),
      img(
        '/photos/svc-salle-de-bain.webp',
        'Brique peinte en blanc, fenêtre et porte brunes avec caissons de volets roulants',
        1200,
        900
      ),
      img(
        '/photos/ba-cuisine-avant.webp',
        "Porte d'entrée et fenêtre anthracite sur une façade de brique, pendant la pose",
        1200,
        800
      ),
      img('/photos/ba-terrasse-avant.webp', 'Maison en pierre, châssis blancs', 1200, 800),
      img('/photos/ba-allee-avant.webp', 'Volet roulant anthracite, vue rapprochée', 1200, 800),
    ],
  },
  {
    slug: 'portes-d-entree',
    title: "Portes d'entrée",
    type: 'Châssis et portes',
    domain: 'enveloppe',
    categories: ['menuiseries'],
    services: ['chassis-et-portes'],
    location: null,
    year: null,
    featured: true,
    summary: "Portes d'entrée posées dans la maçonnerie existante : vitrages, impostes et poignées droites.",
    description: 'Trois portes, trois façades : bleu nuit sur un seuil en pierre, taupe à fentes vitrées, anthracite dans la brique.',
    works: ["Portes d'entrée", 'Vitrages et impostes', 'Raccords de maçonnerie'],
    materials: [],
    cover: img('/photos/pf-3.webp', "Porte d'entrée bleu nuit à vitrages, façade de brique et seuil en pierre", 900, 1125),
    images: [
      img('/photos/pf-3.webp', "Porte d'entrée bleu nuit à vitrages, façade de brique et seuil en pierre", 900, 1125),
      img('/photos/svc-cuisine.webp', "Porte d'entrée taupe, fentes vitrées et poignée droite", 1200, 900),
      img('/photos/ba-cuisine-apres.webp', "Porte d'entrée anthracite à quatre jours carrés, dans la brique", 1200, 800),
    ],
  },
  {
    slug: 'facades-enduites',
    title: 'Façade',
    type: 'Façade',
    domain: 'enveloppe',
    categories: ['facade', 'exterieur'],
    services: ['facade', 'chassis-et-portes'],
    location: null,
    year: null,
    featured: true,
    summary: 'Volumes enduits gris clair contre la brique, menuiseries anthracite et portes de garage sectionnelles.',
    description: 'Un volume enduit gris clair entre brique sombre et colonne vitrée. Une seconde façade, toute enduite, en fin de travaux.',
    works: ['Enduit de façade', 'Portes de garage sectionnelles', "Châssis et porte d'entrée"],
    materials: [],
    cover: img(
      '/photos/facade-garages.webp',
      'Façade en brique sombre, volume enduit gris clair et deux portes de garage sectionnelles blanches',
      1920,
      1080
    ),
    images: [
      img(
        '/photos/facade-garages.webp',
        'Volume enduit gris clair, deux portes de garage sectionnelles et colonne vitrée',
        1920,
        1080
      ),
      img(
        '/photos/svc-piscine.webp',
        "Façade enduite grise, châssis anthracite, porte d'entrée vitrée et porte de garage, en fin de chantier",
        1200,
        900
      ),
    ],
  },
  {
    slug: 'toitures-et-volumes',
    title: 'Toiture',
    type: 'Toiture',
    domain: 'enveloppe',
    categories: ['toiture', 'gros-oeuvre'],
    services: ['toiture', 'facade'],
    location: null,
    year: null,
    featured: true,
    summary: 'Couvertures sombres neuves, sur une maison de brique et sur un volume construit de neuf.',
    description: 'Des tuiles sombres neuves sur une maison de brique. Un volume en brique grise, couvert, à la fin du gros œuvre.',
    works: ['Couverture', 'Rives et zinguerie', 'Volume enduit'],
    materials: [],
    cover: img(
      '/photos/pf-4.webp',
      'Maison en brique rouge, toiture neuve en tuiles sombres et volume enduit au rez-de-chaussée',
      1400,
      933
    ),
    images: [
      img(
        '/photos/pf-4.webp',
        'Maison en brique rouge, toiture neuve en tuiles sombres et volume enduit au rez-de-chaussée',
        1400,
        933
      ),
      img('/photos/svc-toiture.webp', 'Bâtiment en brique grise sous toiture sombre, abords en chantier', 1200, 900),
    ],
  },
  {
    slug: 'extensions-baies-vitrees',
    title: 'Extension',
    type: 'Gros œuvre',
    domain: 'enveloppe',
    categories: ['gros-oeuvre'],
    services: ['renovation-complete', 'chassis-et-portes', 'facade'],
    location: null,
    year: null,
    featured: false,
    summary: 'Nouveaux volumes ouverts par de grandes baies en aluminium, photographiés en cours de chantier.',
    description: 'Deux extensions de plain-pied avant les finitions : baies aluminium posées, enduit en cours.',
    works: ['Gros œuvre', 'Baies vitrées aluminium', 'Enduit'],
    materials: [],
    cover: img(
      '/photos/ba-terrasse-apres.webp',
      'Extension enduite à grandes baies vitrées aluminium, en cours de chantier',
      1200,
      800
    ),
    images: [
      img(
        '/photos/ba-terrasse-apres.webp',
        'Extension enduite à grandes baies vitrées aluminium, en cours de chantier',
        1200,
        800
      ),
      img('/photos/svc-jardin.webp', 'Extension de plain-pied, portes vitrées aluminium, avant enduit', 1200, 900),
    ],
  },
  {
    slug: 'escalier-entree-pierre-bleue',
    title: "Escalier d'entrée",
    type: 'Maçonnerie extérieure',
    domain: 'exterieur',
    categories: ['exterieur'],
    services: ['amenagement-exterieur'],
    location: 'Pétillon',
    year: null,
    featured: true,
    summary: "Une entrée en escalier habillée de pierre bleue belge, à deux pas de l'arrêt de métro Pétillon.",
    description:
      "L'accès à la maison se fait par une volée de marches entre deux murets de brique. Les marches, le palier et le mur de la cour ont été repris et habillés de pierre bleue belge, chaperon compris.",
    works: ['Reprise des marches', 'Palier et seuil en pierre bleue', 'Mur de cour en pierre bleue', 'Chaperon'],
    materials: ['Pierre bleue belge'],
    cover: img(
      '/photos/entree-escalier-pierre-bleue.webp',
      'Entrée en escalier en pierre bleue belge, marches et palier devant une porte blanche, murs de brique',
      1600,
      1200
    ),
    images: [
      img(
        '/photos/entree-escalier-pierre-bleue.webp',
        'Entrée en escalier en pierre bleue belge, marches et palier devant une porte blanche, murs de brique',
        1600,
        1200
      ),
      img(
        '/photos/mur-pierre-bleue-cour.webp',
        'Mur de cour en pierre bleue belge, chaperon et cour pavée',
        1600,
        1200
      ),
      img(
        '/photos/escalier-pierre-bleue-marches.webp',
        'Marches en pierre bleue belge, contremarches et murets de brique',
        1600,
        1200
      ),
      img(
        '/photos/escalier-pierre-bleue-seuil.webp',
        'Palier en pierre bleue devant la porte, tapis et marches descendantes',
        1600,
        1200
      ),
      img(
        '/photos/mur-pierre-bleue-chantier.webp',
        'Mur de cour en pierre bleue en cours de montage, angle et soubassement de brique',
        1200,
        1600
      ),
      img(
        '/photos/escalier-pierre-bleue-rue.webp',
        'Volée de marches en pierre bleue entre deux murets de brique, accès depuis le trottoir',
        1600,
        1200
      ),
    ],
  },
];

/**
 * Anciennes adresses → dossier qui contient leur photo d'origine. Redirigées
 * en 301 par vercel.json et côté client par la page projet.
 */
export const LEGACY_SLUGS = {
  'renovation-overijse': 'abords-et-garages',
  'residence-uccle': 'chassis-et-volets',
  'cuisine-ixelles': 'toitures-et-volumes',
  'villa-tervuren': 'chassis-et-volets',
  'terrasse-woluwe': 'portes-d-entree',
  'allee-uccle': 'abords-et-garages',
};

/* ---------- Accès ---------- */

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);

export const projectsByCategory = (id) =>
  id === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(id));

export const projectsByDomain = (id) => (id === 'all' ? PROJECTS : PROJECTS.filter((p) => p.domain === id));

export const activeCategories = () =>
  CATEGORIES.filter((c) => PROJECTS.some((p) => p.categories.includes(c.id)));

/** La couverture est-elle en hauteur ? Elle prend alors les grands cadres. */
export const isPortrait = (project) => project.cover.h > project.cover.w;

/**
 * Une photo en largeur du chantier, pour les cadres en paysage : la
 * couverture si elle l'est déjà, sinon la première vue en largeur de la
 * galerie, sinon la couverture quand même. `avoid` : une image déjà
 * montrée ailleurs sur la page, à ne pas répéter si le chantier en a une
 * autre.
 */
export const landscapeOf = (project, avoid) => {
  const views = [project.cover, ...(project.images ?? [])].filter((im) => im.w > im.h);
  return views.find((im) => im.src !== avoid) ?? views[0] ?? project.cover;
};

/** Chantiers qui ont mobilisé un métier (D-040). */
export const projectsForService = (slug, limit = 3) =>
  PROJECTS.filter((p) => p.services?.includes(slug)).slice(0, limit);

/** Nom lisible d'une catégorie. */
export const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

/**
 * Projet précédent / suivant, en boucle sur l'ordre du portfolio.
 * Sert à la navigation éditoriale en bas de chaque page projet.
 */
export const projectSiblings = (slug) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: null, next: null };
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return { prev: prev.slug === slug ? null : prev, next: next.slug === slug ? null : next };
};
