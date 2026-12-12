/**
 * Emplacements d'images d'ambiance du site.
 *
 * Deux natures d'images, jamais mélangées :
 *   - les photos de chantiers réels (`/photos/…`, data/projects.js) : la
 *     preuve, toujours légendées par ce qu'elles montrent ;
 *   - les images d'ambiance (ici) : photo d'archive, texture libre de droits
 *     ou image générée par IA. Elles posent la direction artistique et ne sont
 *     JAMAIS présentées comme un chantier Chaudrel (décision D-020).
 *
 * `prompt` renvoie à docs/VISUELS-IA.md : la consigne Grok / Gemini qui
 * produira la version finale. Remplacer une image = déposer le fichier au
 * même chemin (format, ratio et taille dans ce document), rien d'autre.
 * `src: null` : l'image n'existe pas encore, la section qui l'attend ne
 * s'affiche pas (jamais de cadre vide).
 */

export const HERO = {
  src: '/photos/hero.webp',
  alt: 'Maison contemporaine à façade sombre, intérieur éclairé à la tombée du jour',
  w: 1920,
  h: 1080,
  prompt: 'A1',
};

/** Grande image d'intérieur entre deux sections de l'accueil. */
export const INTERIOR = {
  src: null,
  alt: 'Séjour rénové : parquet de chêne, murs enduits, lumière de fin de journée',
  w: 2400,
  h: 1350,
  prompt: 'A2',
};

/**
 * Planche de matières (accueil, devis). Six matières tirées des métiers
 * listés dans data/services.js, rien d'autre. Textures provisoires : Poly
 * Haven, licence CC0 (aucune attribution requise), éclairées en rasant.
 */
export const MATERIALS = [
  {
    id: 'parquet',
    src: '/visuels/matiere-parquet.webp',
    name: 'Parquet en chevrons',
    note: 'Sols : parquet, carrelage, chape',
    prompt: 'M1',
  },
  {
    id: 'brique',
    src: '/visuels/matiere-brique.webp',
    name: 'Brique de parement',
    note: 'Façades : parement, joints, rejointoiement',
    prompt: 'M2',
  },
  {
    id: 'ardoise',
    src: '/visuels/matiere-ardoise.webp',
    name: 'Ardoise',
    note: 'Toitures en tuiles ou en ardoises',
    prompt: 'M3',
  },
  {
    id: 'crepi',
    src: '/visuels/matiere-crepi.webp',
    name: 'Crépi',
    note: 'Façades : crépi, cimentage, isolation',
    prompt: 'M4',
  },
  {
    id: 'plafonnage',
    src: '/visuels/matiere-plafonnage.webp',
    name: 'Plafonnage',
    note: 'Murs et plafonds : plafonnage, enduisage',
    prompt: 'M5',
  },
  {
    id: 'dallage',
    src: '/visuels/matiere-dallage.webp',
    name: 'Dallage',
    note: 'Extérieurs : dallage, pavage, terrasses',
    prompt: 'M6',
  },
];

/**
 * Photo d'ouverture des pages intérieures. Réalisations et pages chantier
 * gardent des photos de chantiers réels ; les autres pages recevront une
 * ambiance générée (voir `prompt`). En attendant : une photo réelle, jamais
 * celle qu'une carte de la même page montre déjà.
 */
export const PAGE_HEROES = {
  realisations: { src: '/photos/pf-1.webp', prompt: null },
  services: { src: '/photos/facade-garages.webp', prompt: 'P1' },
  methode: { src: '/photos/maison-brique.webp', prompt: 'P2' },
  aPropos: { src: '/photos/pf-4.webp', prompt: 'P3' },
  faq: { src: '/photos/pf-3.webp', prompt: 'P4' },
  devis: { src: '/photos/hero.webp', prompt: 'P5' },
  autre: { src: '/photos/hero.webp', prompt: null },
};
