/**
 * Matériaux - seulement ceux que `services.js` nomme dans les postes réels.
 *
 * Les photos sont des gros plans recadrés dans les images d'ambiance
 * (docs/PHOTOS.md) : elles montrent la matière, jamais un chantier. À
 * remplacer par les photos de matériaux du client dès qu'elles arrivent ; la
 * liste s'allonge alors avec les matériaux et partenaires qu'il confirme
 * (TODO_VALIDATION, docs/PLAN-REFONTE.md, question 2).
 *
 * `tone` : couleur dominante mesurée sur la photo, pour la pastille.
 * `services` : slugs des métiers où le matériau apparaît.
 */

export const MATERIAL_FAMILIES = [
  { id: 'bois', title: 'Bois' },
  { id: 'pierre', title: 'Pierre et céramique' },
  { id: 'enduits', title: 'Enduits et plâtre' },
  { id: 'facade', title: 'Briques et façade' },
  { id: 'toiture', title: 'Toiture et zinguerie' },
];

const photo = (src, alt, w, h) => ({ src, alt, w, h });

export const MATERIALS = [
  {
    id: 'parquet',
    name: 'Parquet',
    family: 'bois',
    tone: '#9E7552',
    line: 'Au sol, avec la chape, les joints et les plinthes.',
    services: ['finitions-interieures', 'renovation-complete'],
    photo: photo('/photos/mat-parquet.webp', 'Parquet à bâtons rompus au pied d’un mur enduit', 380, 285),
  },
  {
    id: 'charpente',
    name: 'Charpente bois',
    family: 'bois',
    tone: '#C08A55',
    line: 'Traditionnelle ou préfabriquée, sous la couverture.',
    services: ['toiture'],
    photo: photo('/photos/mat-charpente.webp', 'Fermes et chevrons d’une charpente en bois', 695, 521),
  },
  {
    id: 'terrasse-bois',
    name: 'Terrasse bois',
    family: 'bois',
    tone: '#806957',
    line: 'Terrasses en bois ou en béton, sur un support repris.',
    services: ['amenagement-exterieur'],
    photo: photo('/photos/mat-terrasse-bois.webp', 'Lames de terrasse en bois', 300, 225),
  },
  {
    id: 'carrelage',
    name: 'Carrelage',
    family: 'pierre',
    tone: '#C9BBA8',
    line: 'Au sol, joints compris.',
    services: ['finitions-interieures', 'cuisines', 'salles-de-bain'],
    photo: photo('/photos/mat-carrelage.webp', 'Carrelage crème à joints fins', 255, 191),
  },
  {
    id: 'dallage',
    name: 'Dallage',
    family: 'pierre',
    tone: '#6F6962',
    line: 'Revêtement extérieur, posé sur un support repris.',
    services: ['amenagement-exterieur'],
    photo: photo('/photos/mat-dallage.webp', 'Dalles de pierre grise au bord d’un bassin', 280, 196),
  },
  {
    id: 'paves',
    name: 'Pavés',
    family: 'pierre',
    tone: '#A89B8C',
    line: 'Allées et entrées de garage, bordures posées.',
    services: ['amenagement-exterieur'],
    photo: photo('/photos/mat-paves.webp', 'Pavés et bandes de gravier', 260, 190),
  },
  {
    id: 'enduit',
    name: 'Plafonnage et enduit',
    family: 'enduits',
    tone: '#CDBBA3',
    line: 'Murs et plafonds, avant la mise en peinture.',
    services: ['finitions-interieures', 'renovation-complete'],
    photo: photo('/photos/mat-enduit.webp', 'Mur enduit sous la lumière de deux appliques', 400, 300),
  },
  {
    id: 'brique',
    name: 'Briques de parement',
    family: 'facade',
    tone: '#9A6446',
    line: 'Création de façade, ravalement, joints et rejointoiement.',
    services: ['facade'],
    photo: photo('/photos/mat-brique.webp', 'Brique rouge et joints clairs', 520, 390),
  },
  {
    id: 'isolation',
    name: 'Isolation',
    family: 'facade',
    tone: '#D6CBAE',
    line: 'En façade, en toiture et derrière les cloisons.',
    services: ['facade', 'toiture', 'finitions-interieures'],
    photo: photo('/photos/mat-isolation.webp', 'Panneaux isolants fixés entre le bloc et la brique', 310, 232),
  },
  {
    id: 'ardoise',
    name: 'Ardoises',
    family: 'toiture',
    tone: '#4E535D',
    line: 'Toitures inclinées, en ardoises ou en tuiles.',
    services: ['toiture'],
    photo: photo('/photos/mat-ardoise.webp', 'Ardoises posées en rangs réguliers', 480, 360),
  },
  {
    id: 'zinguerie',
    name: 'Zinguerie',
    family: 'toiture',
    tone: '#9A9C98',
    line: 'Gouttières, corniches, chéneaux et descentes d’eau de pluie.',
    services: ['toiture'],
    photo: photo('/photos/mat-zinc.webp', 'Gouttière et naissance en zinc', 540, 405),
  },
];

const byId = (id) => MATERIALS.find((m) => m.id === id);

/**
 * Le mur éclaté de l'accueil, de l'intérieur vers la rue. Image IA détourée
 * (D-033 : une illustration, jamais un chantier). Chaque couche renvoie à un
 * poste réel de `services.js`. `pin` : repère sur l'image, en % de sa largeur
 * et de sa hauteur.
 */
export const WALL = {
  image: photo(
    '/photos/mur-en-couches-detoure.webp',
    'Vue éclatée d’un mur : plâtre, maçonnerie, panneaux isolants, brique de parement et châssis',
    742,
    853
  ),
  layers: [
    { n: '01', name: 'Plafonnage', line: byId('enduit').line, to: '/materiaux#enduits', pin: [8, 47] },
    { n: '02', name: 'Maçonnerie', line: 'Cloisons et maçonnerie, dans une rénovation complète.', to: '/services/renovation-complete', pin: [26, 61] },
    { n: '03', name: 'Isolation', line: byId('isolation').line, to: '/materiaux#facade', pin: [39, 71] },
    { n: '04', name: 'Brique de parement', line: byId('brique').line, to: '/materiaux#facade', pin: [58, 56] },
    { n: '05', name: 'Châssis', line: 'Posés dans la maçonnerie existante, raccords compris.', to: '/services/chassis-et-portes', pin: [83, 58] },
  ],
};

/** Sous le mur, une matière par famille qu'il ne montre pas : bois, pierre, toiture. */
export const BOARD = ['parquet', 'carrelage', 'zinguerie'].map(byId);

export const materialsByFamily = (id) => MATERIALS.filter((m) => m.family === id);
export const familyLabel = (id) => MATERIAL_FAMILIES.find((f) => f.id === id)?.title ?? id;

/** Matériaux d'un métier, dans l'ordre des familles. */
export const materialsForService = (slug) => MATERIALS.filter((m) => m.services.includes(slug));
