/**
 * Textes de l'accueil. Rien d'inventé : chaque fait vient de site.js,
 * PRODUCT.md (positionnement) ou de la page « Notre histoire ».
 */
import { BRAND } from './site';

export const STORY = {
  quote: 'Nous ne vendons pas des travaux. Nous livrons des lieux qui fonctionnent.',
  text: `${BRAND.founders[0].name} est sur les chantiers : technique, coordination, exécution. ${BRAND.founders[1].name} s’occupe du dessin, des matériaux et de la relation avec vous. À deux, ils voient passer chaque décision.`,
};

export const VISION = {
  text: 'Un studio à rafraîchir ou une maison à reprendre entièrement : la méthode ne change pas, seule la durée du chantier bouge.',
};
