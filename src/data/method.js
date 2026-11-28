/**
 * Les quatre étapes d'un projet (brief) : contact et visite, devis détaillé,
 * organisation et réalisation, livraison. Aucun délai, aucun résultat promis.
 * `short` sert à l'accueil, `text` + `details` + `youGet` à la page Méthode.
 */
export const METHOD = [
  {
    n: 1,
    title: 'Contact et visite',
    short: 'Vous décrivez le projet ; nous venons voir le lieu, mesurer et écouter.',
    text: 'Tout commence par une conversation : par le formulaire de devis, par téléphone ou sur WhatsApp. Si le projet le demande, nous venons sur place. Une rénovation se juge sur le terrain : état de la toiture et des murs, accès, contraintes du bâtiment.',
    details: [
      'Ce que vous voulez transformer, et pourquoi',
      'L’état du bâtiment, vu ensemble sur place',
      'Vos priorités : budget, calendrier, occupation du logement',
    ],
    youGet: 'Une première lecture du projet et les questions à trancher.',
  },
  {
    n: 2,
    title: 'Devis détaillé',
    short: 'Un devis poste par poste : ce qui est compris, ce qui ne l’est pas.',
    text: 'Le devis reprend chaque poste séparément : vous voyez ce que coûte chaque partie du chantier et pouvez arbitrer, phaser ou reporter. Il est gratuit et ne vous engage à rien.',
    details: ['Les travaux, poste par poste', 'Ce qui est inclus et ce qui ne l’est pas', 'Les options à décider avec vous'],
    youGet: 'Un document clair pour décider, et comparer si vous le souhaitez.',
  },
  {
    n: 3,
    title: 'Organisation et réalisation',
    short: 'L’ordre des travaux est fixé avant de commencer, puis le chantier avance.',
    text: 'Une fois le devis accepté, nous fixons ensemble l’ordre des interventions et le démarrage. Sur le chantier, les métiers se suivent pour que chaque étape protège la précédente : ce qui porte et ce qui ferme d’abord, ce qui se voit ensuite.',
    details: ['L’ordre des interventions, arrêté avant le démarrage', 'Les points d’étape pendant le chantier', 'Les décisions à prendre au bon moment (teintes, finitions)'],
    youGet: 'Un chantier dont vous connaissez la suite.',
  },
  {
    n: 4,
    title: 'Livraison',
    short: 'Nous parcourons le chantier avec vous avant de le considérer comme terminé.',
    text: 'À la fin des travaux, nous faisons le tour du chantier avec vous, pièce par pièce, et notons ensemble ce qui doit encore être repris.',
    details: ['La visite de fin de chantier, ensemble', 'Les points à reprendre, notés noir sur blanc', 'La remise des clés'],
    youGet: 'Un chantier terminé, parcouru ensemble, et les points à reprendre notés.',
  },
];
