/**
 * Textes de l'accueil. Rien d'inventé : chaque fait vient de site.js,
 * PRODUCT.md (positionnement) ou de la page « Notre histoire ».
 */
import { BRAND } from './site';

export const HOME_HERO = {
  lead: 'Façades, toitures, châssis, intérieurs. Une seule équipe coordonne tous les corps de métier, du premier rendez-vous à la remise des clés.',
  photo: {
    src: '/photos/maison-brique.webp',
    alt: 'Grande maison en brique, allée neuve en asphalte et garages',
    position: '50% 40%',
  },
  inset: {
    src: '/photos/pf-3.webp',
    alt: "Porte d'entrée bleu nuit à vitrages, façade de brique et seuil en pierre",
  },
  facts: [
    { value: `Depuis ${BRAND.founded}`, label: 'basés à Schaerbeek' },
    { value: '48 h', label: 'pour vous répondre' },
    { value: 'Gratuit', label: 'devis sans engagement' },
    { value: '10 provinces', label: 'toute la Belgique' },
  ],
};

export const STORY = {
  quote: 'Nous ne vendons pas des travaux. Nous livrons des lieux qui fonctionnent.',
  text: `${BRAND.founders[0].name} est sur les chantiers : technique, coordination, exécution. ${BRAND.founders[1].name} s’occupe du dessin, des matériaux et de la relation avec vous. À deux, ils voient passer chaque décision.`,
};

export const VISION = {
  text: 'Un studio à rafraîchir ou une maison à reprendre entièrement : la méthode ne change pas, seule la durée du chantier bouge.',
};
