/**
 * Questions du devis - source unique, partagée par la page /devis et par
 * le bloc « Votre projet » qui clôt chaque page (une tuile touchée ouvre le
 * devis à la question suivante : /devis?projet=<slug>).
 *
 * `label` est la valeur envoyée à /api/lead : ne pas la changer sans
 * prévenir (les e-mails et le suivi s'en servent).
 * `stock: true` = photo de remplacement (licence Unsplash), jamais présentée
 * comme un chantier Chaudrel ; à remplacer par une photo réelle dès que
 * possible (docs/AUDIT-REFONTE.md, section 5).
 */

export const PROJECT_TYPES = [
  {
    slug: 'renovation-complete',
    label: 'Rénovation complète',
    image: '/photos/chantier-interieur.webp',
    alt: 'Pièce mise à nu, plafond ouvert, en pleine rénovation',
    stock: true,
  },
  {
    slug: 'finitions-interieures',
    label: 'Finitions intérieures',
    image: '/photos/interieur-cuisine.webp',
    alt: 'Cuisine claire rénovée, plan de travail et grande fenêtre',
    stock: true,
  },
  {
    slug: 'amenagement-exterieur',
    label: 'Aménagement extérieur',
    image: '/photos/maison-brique.webp',
    alt: 'Maison en brique, allée neuve en asphalte et garages',
  },
  {
    slug: 'toiture',
    label: 'Toiture',
    image: '/photos/pf-4.webp',
    alt: 'Toiture neuve en tuiles sombres sur une maison en brique',
  },
  {
    slug: 'facade',
    label: 'Façade',
    image: '/photos/facade-garages.webp',
    alt: 'Volume enduit gris clair et portes de garage, façade en brique',
  },
  {
    slug: 'chassis-et-portes',
    label: 'Châssis et portes',
    image: '/photos/pf-2.webp',
    alt: 'Façade en brique rouge, châssis et porte anthracite',
  },
  {
    slug: 'piscine',
    label: 'Piscine',
    image: '/photos/piscine-jardin.webp',
    alt: 'Piscine creusée dans un jardin, maison au fond',
    stock: true,
  },
  { slug: 'autre', label: 'Autre', image: null, alt: '' },
];

export const projectTypeBySlug = (slug) => PROJECT_TYPES.find((t) => t.slug === slug);
export const projectTypeByLabel = (label) => PROJECT_TYPES.find((t) => t.label === label);

export const PROPERTY_TYPES = ['Maison', 'Appartement', 'Commerce', 'Autre'];
export const SURFACE_OPTIONS = ['Moins de 50 m²', '50 à 100 m²', '100 à 150 m²', 'Plus de 150 m²', 'Je ne sais pas encore'];
export const TIMELINE_OPTIONS = ['Dès que possible', 'Dans 1 à 3 mois', 'Dans 3 à 6 mois', 'Plus tard', 'Pas encore de date'];
export const BUDGET_OPTIONS = [
  'Moins de 10 000 €',
  '10 000 à 30 000 €',
  '30 000 à 80 000 €',
  'Plus de 80 000 €',
  'Je préfère en discuter',
];
export const CONTACT_PREFS = ['Un appel', 'WhatsApp', 'E-mail'];

/**
 * Province d'un code postal belge, d'après les tranches de bpost.
 * Renvoie le nom tel qu'il figure dans src/data/belgium.js, ou null.
 */
const POSTAL_RANGES = [
  [1000, 1299, 'Bruxelles-Capitale'],
  [1300, 1499, 'Brabant wallon'],
  [1500, 1999, 'Brabant flamand'],
  [2000, 2999, 'Anvers'],
  [3000, 3499, 'Brabant flamand'],
  [3500, 3999, 'Limbourg'],
  [4000, 4999, 'Liège'],
  [5000, 5999, 'Namur'],
  [6000, 6599, 'Hainaut'],
  [6600, 6999, 'Luxembourg'],
  [7000, 7999, 'Hainaut'],
  [8000, 8999, 'Flandre-Occidentale'],
  [9000, 9999, 'Flandre-Orientale'],
];

export function provinceFromPostal(code) {
  const s = String(code ?? '').trim();
  if (!/^\d{4}$/.test(s)) return null;
  const n = Number(s);
  return POSTAL_RANGES.find(([lo, hi]) => n >= lo && n <= hi)?.[2] ?? null;
}

/** Récapitulatif en texte, pour WhatsApp et l'e-mail de repli. */
export function quoteSummary(d) {
  return [
    `Travaux : ${d.projectType || '-'}`,
    d.propertyType && `Bien : ${d.propertyType}`,
    d.surface && `Surface : ${d.surface}`,
    d.timeline && `Échéance : ${d.timeline}`,
    d.budget && `Budget : ${d.budget}`,
    d.postalCode && `Lieu : ${d.postalCode}${d.province ? `, ${d.province}` : ''}`,
    d.description && `\n${d.description}`,
  ]
    .filter(Boolean)
    .join('\n');
}

/** Catégorie de réalisation → type de projet du devis (pour « Un projet similaire »). */
const CATEGORY_TO_TYPE = {
  menuiseries: 'chassis-et-portes',
  facade: 'facade',
  toiture: 'toiture',
  exterieur: 'amenagement-exterieur',
  'gros-oeuvre': 'renovation-complete',
};
export const quoteSlugForCategories = (categories = []) =>
  CATEGORY_TO_TYPE[categories.find((c) => CATEGORY_TO_TYPE[c])] ?? null;
