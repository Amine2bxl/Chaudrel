/**
 * Métiers Chaudrel - source unique.
 *
 * Cette liste vient du site historique chaudrelrenovation.be, page par page :
 * finitions intérieures, aménagement extérieur, toiture, façade, gros œuvre de
 * piscine. Ce sont les métiers que l'entreprise annonce elle-même, avec ses
 * termes et ses marques (Metal Stud®, Gyproc®, EPDM®, Derbigum®, Velux®).
 *
 * La version précédente affichait des services repris de la V1 - électricité,
 * plomberie, menuiserie, cuisine, salle de bain en têtes de chapitre - que le
 * site historique ne présente nulle part comme des métiers. Ces travaux
 * existent bien, mais comme postes à l'intérieur d'un chantier : ils sont
 * revenus dans les `works` là où ils apparaissent réellement.
 *
 * Décembre 2026 (D-035) : Chaudrel confirme réaliser aussi cuisines, salles
 * de bain, châssis et portes. Neuf métiers, en trois domaines (DOMAINS).
 * Les postes de ces trois métiers ne reprennent que des postes déjà cités
 * ailleurs dans ce fichier ou dans projects.js - TODO_VALIDATION du détail.
 *
 * Structure d'un métier :
 *   slug, title, domain (id de DOMAINS)
 *   image, imageAlt, imageW, imageH - photo de chantier quand elle existe,
 *           sinon image d'ambiance (docs/PHOTOS.md), jamais légendée comme
 *           un chantier
 *   excerpt (une phrase), intro (trois lignes maximum)
 *   groups  postes réels, groupés - c'est ce qui permet d'afficher la
 *           catégorie d'abord et le détail ensuite, plutôt qu'une liste de
 *           trente lignes d'entrée de jeu
 *   faqs    questions propres au métier
 *   projectOf    complément du bouton « Demander un devis … »
 *   Les réalisations d'un métier se lisent dans projects.js (`services`, D-040).
 *
 * ⚠️ Ne jamais ajouter une prestation que l'entreprise ne réalise pas
 *    (voir docs/VERIFICATION.md).
 */

export const SERVICES = [
  {
    slug: 'renovation-complete',
    title: 'Rénovation complète',
    projectOf: 'de rénovation complète',
    domain: 'interieur',
    image: '/photos/salle-a-manger-portes.webp',
    imageAlt: 'Salle à manger, double porte en bois ouverte sur un couloir en arc',
    imageW: 1376,
    imageH: 768,
    excerpt: 'Tout le chantier, un seul interlocuteur.',
    intro: 'Appartement, maison ou commerce : gros œuvre, techniques, finitions. Une seule personne, du premier rendez-vous aux clés.',
    gallery: [
      { src: '/photos/chantier-echafaudage.webp', alt: 'Rue bruxelloise vue d’en haut, une maison sous échafaudage, matériaux sur le trottoir', w: 1344, h: 756 },
      { src: '/photos/plafonnage-chantier.webp', alt: 'Pièce en cours de plafonnage : enduit frais sur la brique, tréteau et seau', w: 928, h: 1152 },
    ],
    groups: [
      {
        title: 'Le chantier',
        items: [
          'Démolition et préparation',
          'Cloisons et maçonnerie',
          'Électricité et plomberie',
          'Sols, murs et plafonds',
        ],
      },
      {
        title: 'La livraison',
        items: ['Menuiserie et aménagement', 'Finitions', 'Nettoyage de fin de chantier'],
      },
    ],
    faqs: [
      {
        q: 'Gérez-vous les différents corps de métier ?',
        a: "Oui. Nous coordonnons tous les intervenants du chantier. Vous n'avez qu'un seul interlocuteur.",
      },
      {
        q: 'Peut-on habiter le logement pendant les travaux ?',
        a: "Selon l'ampleur du chantier. Nous en parlons lors de la visite et l'indiquons dans le devis.",
      },
    ],
  },
  {
    slug: 'finitions-interieures',
    title: 'Finitions intérieures',
    projectOf: 'de finitions intérieures',
    domain: 'interieur',
    image: '/photos/chambre-enduit.webp',
    imageAlt: 'Chambre au mur enduit, deux appliques allumées, parquet foncé',
    imageW: 1344,
    imageH: 756,
    excerpt: 'Le parachèvement, du sol au plafond.',
    intro: 'Notre métier d’origine. Sols, cloisons, plafonnage, peinture : tout ce qui fait l’allure d’une pièce.',
    gallery: [
      { src: '/photos/plafonnage-chantier.webp', alt: 'Pièce en cours de plafonnage : enduit frais sur la brique, tréteau et seau', w: 928, h: 1152 },
    ],
    groups: [
      {
        title: 'Sols',
        items: ['Pose de chape', 'Carrelage', 'Parquet', 'Joints', 'Plinthes'],
      },
      {
        title: 'Murs et plafonds',
        items: [
          'Ossature bois ou Metal Stud®',
          'Isolation',
          'Pose de cloisons',
          'Pose de Gyproc®',
          'Plafonnage',
          'Enduisage',
        ],
      },
      {
        title: 'Peinture',
        items: ['Préparation des surfaces', 'Mise en peinture'],
      },
    ],
    faqs: [
      {
        q: 'Intervenez-vous seulement sur les finitions ?',
        a: "Oui, c'est possible. Nous reprenons un chantier au stade du parachèvement comme nous menons une rénovation complète.",
      },
      {
        q: 'Fournissez-vous les matériaux ?',
        a: "Nous pouvons les fournir ou poser les vôtres. Le devis distingue toujours la fourniture de la pose.",
      },
    ],
  },
  {
    slug: 'cuisines',
    title: 'Cuisines',
    projectOf: 'de cuisine',
    domain: 'interieur',
    image: '/photos/cuisine-noyer.webp',
    imageAlt: 'Cuisine en noyer, hotte enduite, piano de cuisson au centre',
    imageW: 1344,
    imageH: 756,
    excerpt: 'La pièce entière, des techniques aux finitions.',
    intro: 'Démolition, électricité, plomberie, murs, sols, finitions. Un seul interlocuteur, du plan aux clés.',
    // TODO_VALIDATION : détail des postes à confirmer par Chaudrel.
    groups: [
      {
        title: 'Le chantier',
        items: ['Démolition et préparation', 'Électricité et plomberie', 'Cloisons et maçonnerie'],
      },
      {
        title: 'Les finitions',
        items: ['Carrelage', 'Plafonnage', 'Menuiserie et aménagement', 'Mise en peinture'],
      },
    ],
    faqs: [
      {
        q: 'Fournissez-vous les matériaux ?',
        a: "Nous pouvons les fournir ou poser les vôtres. Le devis distingue toujours la fourniture de la pose.",
      },
    ],
  },
  {
    slug: 'salles-de-bain',
    title: 'Salles de bain',
    projectOf: 'de salle de bain',
    domain: 'interieur',
    image: '/photos/salle-de-bain-pierre.webp',
    imageAlt: 'Salle de bain en pierre claire, baignoire îlot sous une haute fenêtre',
    imageW: 1344,
    imageH: 756,
    excerpt: 'Démolition, plomberie, étanchéité, carrelage.',
    intro: 'Reprise du support aux joints, avec un seul interlocuteur pour tout le chantier.',
    // TODO_VALIDATION : détail des postes à confirmer par Chaudrel.
    groups: [
      {
        title: 'Le chantier',
        items: ['Démolition et préparation', 'Électricité et plomberie', 'Étanchéité'],
      },
      {
        title: 'Les finitions',
        items: ['Carrelage', 'Joints', 'Plafonnage', 'Mise en peinture'],
      },
    ],
    faqs: [
      {
        q: 'Peut-on habiter le logement pendant les travaux ?',
        a: "Selon l'ampleur du chantier. Nous en parlons lors de la visite et l'indiquons dans le devis.",
      },
    ],
  },
  {
    slug: 'facade',
    title: 'Façade',
    projectOf: 'de façade',
    domain: 'enveloppe',
    image: '/photos/facade-garages.webp',
    imageAlt: 'Façade en brique sombre, volume enduit gris clair et deux portes de garage sectionnelles',
    imageW: 1920,
    imageH: 1080,
    excerpt: 'Création, ravalement, isolation par l’extérieur.',
    intro: 'Elle protège la maison autant qu’elle la montre. Nous la créons, la ravalons, l’isolons, la rejointoyons.',
    gallery: [
      { src: '/photos/chantier-echafaudage.webp', alt: 'Rue bruxelloise vue d’en haut, une maison sous échafaudage, matériaux sur le trottoir', w: 1344, h: 756 },
    ],
    groups: [
      {
        title: 'Traitement',
        items: ['Création de façade', 'Ravalement', 'Isolation'],
      },
      {
        title: 'Parements et finitions',
        items: ['Briques de parement', 'Crépi', 'Cimentage', 'Étanchéité', 'Joints et rejointoiement'],
      },
    ],
    faqs: [
      {
        q: "L'isolation de façade change-t-elle l'aspect du bâtiment ?",
        a: "Oui, elle modifie l'épaisseur des murs et le parement. Nous en parlons avant, avec les options possibles.",
      },
    ],
  },
  {
    slug: 'toiture',
    title: 'Toiture',
    projectOf: 'de toiture',
    domain: 'enveloppe',
    image: '/photos/pf-4.webp',
    imageAlt: 'Maison en brique rouge, toiture neuve en tuiles sombres et volume enduit au rez-de-chaussée',
    imageW: 1400,
    imageH: 933,
    excerpt: 'Charpente, couverture, étanchéité, zinguerie.',
    intro: 'Toits en pente ou plats, en rénovation comme en construction, jusqu’à l’évacuation des eaux.',
    gallery: [
      { src: '/photos/charpente-toiture.webp', alt: 'Maison mitoyenne sous échafaudage, nouvelle charpente en bois sur le toit', w: 1344, h: 756 },
      { src: '/photos/toits-bruxelles.webp', alt: 'Toits d’ardoise et cheminées en brique, Bruxelles au soleil couchant', w: 1408, h: 704 },
      { src: '/photos/charpente-bois.webp', alt: 'Charpente en bois neuve vue d’en dessous, murs en brique', w: 895, h: 1120 },
    ],
    groups: [
      {
        title: 'Charpente',
        items: ['Charpente traditionnelle', 'Charpente préfabriquée', 'Cheminée'],
      },
      {
        title: 'Couverture',
        items: [
          'Toiture inclinée en tuiles ou ardoises',
          'Toiture plate en EPDM® ou Derbigum®',
          'Pose de Velux® et fenêtres de toit',
          'Étanchéité',
          'Isolation',
        ],
      },
      {
        title: 'Zinguerie',
        items: ['Gouttières', 'Corniches', 'Chéneaux', "Descentes d'eau de pluie"],
      },
    ],
    faqs: [
      {
        q: 'Faites-vous les réparations ponctuelles ?',
        a: "Oui, comme les réfections complètes. Nous passons voir la toiture avant de chiffrer quoi que ce soit.",
      },
    ],
  },
  {
    slug: 'chassis-et-portes',
    title: 'Châssis et portes',
    projectOf: 'de châssis et portes',
    domain: 'enveloppe',
    image: '/photos/pf-3.webp',
    imageAlt: "Porte d'entrée bleu nuit à vitrages, façade de brique et seuil en pierre",
    imageW: 900,
    imageH: 1125,
    excerpt: "Châssis, portes d'entrée et baies, posés dans l'existant.",
    intro: 'Portes d’entrée, baies, portes de garage : posées dans la maçonnerie existante, volets et raccords compris.',
    // Postes relevés sur les chantiers photographiés (projects.js).
    // TODO_VALIDATION : détail à confirmer par Chaudrel.
    groups: [
      {
        title: 'Menuiseries',
        items: ['Châssis', "Portes d'entrée", 'Baies vitrées aluminium', 'Portes de garage sectionnelles'],
      },
      {
        title: 'Autour de la baie',
        items: ['Volets roulants', 'Vitrages et impostes', 'Raccords de maçonnerie'],
      },
    ],
    faqs: [
      {
        q: 'Fournissez-vous les matériaux ?',
        a: "Nous pouvons les fournir ou poser les vôtres. Le devis distingue toujours la fourniture de la pose.",
      },
    ],
  },
  {
    slug: 'amenagement-exterieur',
    title: 'Aménagement extérieur',
    projectOf: 'd’aménagement extérieur',
    domain: 'exterieur',
    image: '/photos/maison-brique.webp',
    imageAlt: 'Grande maison en brique, allée neuve en asphalte et garages',
    imageW: 1000,
    imageH: 1333,
    excerpt: 'Du terrassement à la terrasse finie.',
    intro: 'Allées, terrasses, annexes. Le support est repris avant la pose : c’est ce qui fait tenir un extérieur.',
    gallery: [
      { src: '/photos/toit-terrasse.webp', alt: 'Toit-terrasse en bois, bacs plantés, toits de Bruxelles au coucher du soleil', w: 1344, h: 756 },
      { src: '/photos/carport-bois.webp', alt: 'Carport en bois accolé à une maison en brique, sol pavé', w: 1344, h: 756 },
      { src: '/photos/terrasse-pergola.webp', alt: 'Terrasse en pierre sous une pergola noire, façade arrière en brique', w: 2880, h: 1620 },
    ],
    groups: [
      {
        title: 'Terrain',
        items: ['Terrassement', 'Nivellement', 'Préparation de terrain'],
      },
      {
        title: 'Revêtements',
        items: [
          'Pavage',
          'Dallage',
          'Pose de bordures',
          'Céramiques extérieures',
          'Allées et entrées de garage',
          'Terrasses béton ou bois',
        ],
      },
      {
        title: 'Structures',
        items: ['Annexes', 'Vérandas', 'Pergolas', 'Carports', 'Abris de jardin'],
      },
    ],
    faqs: [
      {
        q: 'Reprenez-vous une allée existante ?',
        a: "Oui. Selon son état, nous la démolissons et reprenons le support avant de poser le nouveau revêtement.",
      },
    ],
  },
  {
    slug: 'piscine',
    title: 'Piscine',
    projectOf: 'de piscine',
    domain: 'exterieur',
    image: '/photos/piscine-jardin.webp',
    imageAlt: 'Piscine rectangulaire bordée de pierre, pool house enduit',
    imageW: 1344,
    imageH: 756,
    excerpt: 'Le gros œuvre, du terrassement aux finitions.',
    intro: 'Creuser, maçonner, étanchéifier, finir les contours : une piscine tient d’abord à son gros œuvre.',
    gallery: [
      { src: '/photos/piscine-crepuscule.webp', alt: 'Piscine éclairée à la tombée du jour, pool house au fond', w: 1344, h: 756 },
      { src: '/photos/margelle-piscine.webp', alt: 'Margelle en pierre bleue au bord d’une piscine', w: 895, h: 1120 },
    ],
    groups: [
      {
        title: 'Gros œuvre',
        items: ['Terrassement', 'Maçonnerie', 'Pose ou construction du bassin'],
      },
      {
        title: 'Finitions',
        items: ['Étanchéité', 'Contours', 'Raccords et finitions'],
      },
    ],
    faqs: [
      {
        q: 'Vous occupez-vous aussi de la technique ?',
        a: "Nous prenons en charge le gros œuvre et les finitions. Pour la filtration et le traitement de l'eau, nous travaillons avec un spécialiste.",
      },
    ],
  }

];

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);

/**
 * Trois domaines, pour lire les neuf métiers d'un coup d'œil (D-035).
 * Les images sont des ambiances (docs/PHOTOS.md), jamais des chantiers.
 */
export const DOMAINS = [
  {
    id: 'interieur',
    title: 'Intérieur',
    line: 'Entre les murs, du gros œuvre aux finitions.',
    image: '/photos/cuisine-noyer.webp',
    alt: 'Cuisine en noyer, hotte enduite, piano de cuisson au centre',
    w: 1344,
    h: 756,
  },
  {
    id: 'enveloppe',
    title: 'Enveloppe',
    line: 'Façade, toiture, châssis : ce qui protège la maison.',
    image: '/photos/toit-ardoise-lucarne.webp',
    alt: 'Toiture en ardoise, lucarne habillée de zinc, toits bruxellois autour',
    w: 1344,
    h: 756,
  },
  {
    id: 'exterieur',
    title: 'Extérieur',
    line: 'Les abords, du terrassement à la piscine.',
    image: '/photos/terrasse-pergola.webp',
    alt: 'Terrasse en pierre sous une pergola noire, façade arrière en brique',
    w: 1344,
    h: 756,
  },
];

export const servicesByDomain = (id) => SERVICES.filter((s) => s.domain === id);
export const domainLabel = (id) => DOMAINS.find((d) => d.id === id)?.title ?? id;

/** Tous les postes d'un métier, à plat - pour les listes courtes et le SEO. */
export const serviceItems = (service) => (service.groups ?? []).flatMap((g) => g.items);
