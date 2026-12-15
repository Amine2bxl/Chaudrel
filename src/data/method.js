/**
 * Les étapes d'un chantier Chaudrel.
 *
 * Quatre, pas sept. Les sept précédentes décrivaient notre organisation
 * interne : « premier contact », « analyse du projet » et « visite » sont trois
 * lignes dans notre agenda, mais un seul moment pour le client - celui où
 * quelqu'un vient voir. Idem pour « planification » et « travaux ». Découper
 * plus fin ne rassure pas, ça dilue : sept titres se survolent, quatre se
 * lisent.
 *
 * Rien n'a été retiré du fond, seulement du découpage.
 *
 * `short` : la ligne de l'accueil, quelques mots (D-050).
 * `icon` désigne un symbole de BrandIcons. `receive` : ce que le client a
 * en main à la fin de l'étape. `image` : ambiance (docs/PHOTOS.md), jamais
 * un chantier.
 */
export const METHOD = [
  {
    n: '01',
    title: 'Contact et visite',
    short: 'On vient voir, gratuitement.',
    icon: 'pin',
    text: 'On vient voir le lieu, mesurer, écouter. Gratuit.',
    receive: 'Une réponse sous 48 h.',
    image: '/photos/salle-a-manger-portes.webp',
    alt: 'Salle à manger, double porte en bois ouverte sur un couloir en arc',
    w: 1376,
    h: 768,
  },
  {
    n: '02',
    title: 'Plans et devis',
    short: 'Plans, croquis, devis détaillé.',
    icon: 'quote',
    // D-036 : Matteo dessine les plans et croquis. Jamais « architecte ».
    text: 'Matteo dessine plans et croquis. Le devis suit, poste par poste.',
    receive: 'Plans, croquis, devis détaillé.',
    image: '/photos/plans-table.webp',
    alt: 'Plan d’étage déroulé sur une table en chêne, échantillons de pierre, de bois et de laiton',
    w: 1344,
    h: 756,
  },
  {
    n: '03',
    title: 'Chantier',
    short: 'Dates fixées, un seul contact.',
    icon: 'tools',
    text: 'Dates et ordre des travaux fixés avant de commencer.',
    receive: 'Un planning, un seul contact.',
    image: '/photos/chantier-echafaudage.webp',
    alt: 'Rue bruxelloise vue d’en haut, une maison sous échafaudage, matériaux sur le trottoir',
    w: 1344,
    h: 756,
  },
  {
    n: '04',
    title: 'Remise des clés',
    short: 'Fini quand vous le dites.',
    icon: 'check',
    text: 'On parcourt le chantier ensemble. Fini quand vous le dites.',
    receive: 'Les clés.',
    image: '/photos/chambre-enduit.webp',
    alt: 'Chambre au mur enduit, deux appliques allumées, parquet foncé',
    w: 1344,
    h: 756,
  },
];
