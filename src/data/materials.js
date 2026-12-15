/**
 * Matériaux - seulement ceux que `services.js` nomme dans les postes réels.
 *
 * Chaque matière est un échantillon modélisé dans Blender
 * (`scripts/blender/materials.py`), rendu sous neuf angles
 * (`scripts/material-sprites.py` -> `public/photos/mat3d/<id>.webp`) : une
 * illustration de la matière, jamais un chantier (D-033). La liste s'allonge
 * avec les matériaux et partenaires que le client confirme
 * (TODO_VALIDATION, docs/PLAN-REFONTE.md, question 2).
 *
 * `services` : slugs des métiers où le matériau apparaît.
 */

export const MATERIAL_FAMILIES = [
  { id: 'bois', title: 'Bois' },
  { id: 'pierre', title: 'Pierre et céramique' },
  { id: 'enduits', title: 'Enduits et plâtre' },
  { id: 'facade', title: 'Briques et façade' },
  { id: 'toiture', title: 'Toiture et zinguerie' },
];

export const MATERIALS = [
  {
    id: 'parquet',
    name: 'Parquet',
    family: 'bois',
    line: 'Au sol, chape et plinthes comprises.',
    services: ['finitions-interieures', 'renovation-complete'],
  },
  {
    id: 'charpente',
    name: 'Charpente bois',
    family: 'bois',
    line: 'Traditionnelle ou préfabriquée.',
    services: ['toiture'],
  },
  {
    id: 'terrasse-bois',
    name: 'Terrasse bois',
    family: 'bois',
    line: 'En bois ou en béton, sur un support repris.',
    services: ['amenagement-exterieur'],
  },
  {
    id: 'carrelage',
    name: 'Carrelage',
    family: 'pierre',
    line: 'Au sol, joints compris.',
    services: ['finitions-interieures', 'cuisines', 'salles-de-bain'],
  },
  {
    id: 'dallage',
    name: 'Dallage',
    family: 'pierre',
    line: 'Dehors, sur un support repris.',
    services: ['amenagement-exterieur'],
  },
  {
    id: 'paves',
    name: 'Pavés',
    family: 'pierre',
    line: 'Allées, entrées de garage, bordures.',
    services: ['amenagement-exterieur'],
  },
  {
    id: 'enduit',
    name: 'Plafonnage et enduit',
    family: 'enduits',
    line: 'Murs et plafonds, prêts à peindre.',
    services: ['finitions-interieures', 'renovation-complete'],
  },
  {
    id: 'brique',
    name: 'Briques de parement',
    family: 'facade',
    line: 'Façades neuves, ravalement, rejointoiement.',
    services: ['facade'],
  },
  {
    id: 'isolation',
    name: 'Isolation',
    family: 'facade',
    line: 'En façade, en toiture, derrière les cloisons.',
    services: ['facade', 'toiture', 'finitions-interieures'],
  },
  {
    id: 'ardoise',
    name: 'Ardoises',
    family: 'toiture',
    line: 'Toits en pente, en ardoises ou en tuiles.',
    services: ['toiture'],
  },
  {
    id: 'zinguerie',
    name: 'Zinguerie',
    family: 'toiture',
    line: 'Gouttières, corniches, descentes d’eau.',
    services: ['toiture'],
  },
];

const byId = (id) => MATERIALS.find((m) => m.id === id);

/**
 * Le mur éclaté de l'accueil, de l'intérieur vers la rue : cinq couches
 * modélisées dans Blender (`scripts/blender/wall.py`), une image détourée par
 * couche, géométrie dans `wall-3d.json` (`scripts/wall-layers.py`). Une
 * illustration, jamais un chantier (D-033). Chaque couche renvoie à un poste
 * réel de `services.js` ; `key` = nom du rendu.
 */
export const WALL = {
  alt: 'Mur éclaté en cinq couches : plâtre, maçonnerie, isolation, brique de parement et châssis',
  layers: [
    { key: 'platre', n: '01', name: 'Plafonnage', line: 'Murs lisses, prêts à peindre.', to: '/materiaux#enduits' },
    { key: 'maconnerie', n: '02', name: 'Maçonnerie', line: 'Les murs et cloisons qui tiennent tout.', to: '/services/renovation-complete' },
    { key: 'isolation', n: '03', name: 'Isolation', line: 'Panneaux isolants, chevillés au mur.', to: '/materiaux#facade' },
    { key: 'brique', n: '04', name: 'Brique de parement', line: 'La façade que voit la rue.', to: '/materiaux#facade' },
    { key: 'chassis', n: '05', name: 'Châssis', line: 'Posé dans la baie, raccords compris.', to: '/services/chassis-et-portes' },
  ],
};

export const materialsByFamily = (id) => MATERIALS.filter((m) => m.family === id);
export const familyLabel = (id) => MATERIAL_FAMILIES.find((f) => f.id === id)?.title ?? id;

/** Matériaux d'un métier, dans l'ordre des familles. */
export const materialsForService = (slug) => MATERIALS.filter((m) => m.services.includes(slug));
