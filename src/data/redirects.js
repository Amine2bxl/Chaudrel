/**
 * Redirections permanentes - source unique, appliquée deux fois :
 * côté serveur par vercel.json (301, ce que voient Google et les liens
 * externes) et côté client par le routeur (navigation interne, aperçu
 * local). `tests/redirects.test.mjs` vérifie que les deux listes concordent.
 *
 * Anciennes URL du site historique www.chaudrelrenovation.be (sitemap relevé
 * le 2026-11-28), puis anciennes adresses de la V2.
 */
export const REDIRECTS = [
  ['/fr', '/'],
  ['/fr/finitions-interieures', '/services/finitions-interieures'],
  ['/fr/terrassement', '/services/amenagement-exterieur'],
  ['/fr/construction-de-toiture', '/services/toiture'],
  ['/fr/creation-er-renovation-de-facade', '/services/facade'],
  ['/fr/gros-oeuvre-piscine', '/services/piscine'],
  ['/fr/devis-entrepreneur', '/devis'],
  ['/fr/travaux-de-renovation-et-de-construction', '/realisations'],
  ['/legal/politique-mentions', '/mentions-legales'],
  ['/link', '/liens'],
  ['/links', '/liens'],
];
