/**
 * Les six métiers de Chaudrel - source unique.
 *
 * Prestations reprises du site historique chaudrelrenovation.be, page par
 * page (finitions intérieures, aménagement extérieur, toiture, façade,
 * piscine), avec ses termes et ses marques (Metal Stud®, Gyproc®, EPDM®,
 * Derbigum®, Velux®). La rénovation complète réunit ces métiers.
 * ⚠️ Ne jamais ajouter une prestation que l'entreprise ne réalise pas
 *    (docs/CONTENT_INVENTORY.md).
 *
 * Champs :
 *   slug, title, excerpt   identifiant d'URL, nom, phrase de valeur
 *   intro                  deux ou trois phrases, ce que le métier couvre
 *   image                  vraie photo de chantier { src, alt, w, h, position }
 *                          ou null : la page montre alors la maquette 3D et un
 *                          emplacement « Photo à venir » (missingPhoto)
 *   part                   partie de la maquette 3D (House3D) que le métier touche
 *   groups                 prestations groupées
 *   approach               comment le travail se déroule, en points concrets
 *   faqs                   questions propres au métier
 *   projectTags            catégories de réalisations liées (projects.js)
 *   seo                    titre et description de la page
 */

export const SERVICES = [
  {
    slug: 'renovation-complete',
    title: 'Rénovation complète',
    excerpt: 'Toute la maison, de la toiture aux finitions, menée comme un seul chantier.',
    intro:
      'Quand une rénovation touche à la fois la structure, l’enveloppe et l’intérieur, tout se joue dans l’ordre des travaux et la coordination des métiers. Chaudrel prend le chantier dans son ensemble : gros œuvre, toiture, façade, finitions et abords.',
    image: {
      src: '/photos/pf-1.webp',
      alt: 'Façade de brique sur deux niveaux, châssis anthracite neufs',
      w: 1400,
      h: 933,
      position: '50% 45%',
    },
    part: 'maison',
    groups: [
      { title: 'Préparer', items: ['Démolition et préparation', 'Maçonnerie et gros œuvre', 'Extensions et volumes'] },
      { title: 'L’enveloppe', items: ['Toiture et isolation', 'Façade et parements', 'Étanchéité'] },
      { title: 'L’intérieur', items: ['Cloisons et plafonnage', 'Sols et revêtements', 'Peinture et finitions'] },
      { title: 'Les abords', items: ['Allées et terrasses', 'Entrées de garage'] },
    ],
    approach: [
      {
        title: 'Un état des lieux de toute la maison',
        text: 'La visite ne s’arrête pas à la pièce qui motive l’appel : toiture, façade, murs, sols. Ce qu’on découvre au départ coûte moins cher que ce qu’on découvre en cours de chantier.',
      },
      {
        title: 'Un devis lisible, poste par poste',
        text: 'Chaque métier a ses lignes. Vous voyez ce qui est compris, ce qui ne l’est pas, et vous pouvez phaser les travaux si le budget le demande.',
      },
      {
        title: 'Un ordre de chantier qui protège le travail fini',
        text: 'D’abord ce qui porte et ce qui ferme (structure, toiture, façade), ensuite ce qui se voit (cloisons, sols, peinture). Une finition posée trop tôt est une finition abîmée.',
      },
      {
        title: 'Les responsables au bout du fil',
        text: 'Vous échangez directement avec les responsables de l’entreprise, de la visite à la réception du chantier.',
      },
    ],
    faqs: [
      {
        q: 'Peut-on habiter le logement pendant les travaux ?',
        a: 'Cela dépend de l’ampleur du chantier et des pièces concernées. Nous en parlons à la visite, et le devis précise ce qui est possible.',
      },
      {
        q: 'Faut-il un permis ou un architecte ?',
        a: 'Pour certains travaux (structure, volume, aspect de la façade), un permis d’urbanisme, et donc un architecte, peut être obligatoire. Le service urbanisme de votre commune vous le confirme ; nous en parlons dès la visite.',
      },
    ],
    projectTags: ['gros-oeuvre'],
    seo: {
      title: 'Rénovation complète de maison en Belgique | Chaudrel',
      description:
        'Rénovation complète de maisons et d’appartements : gros œuvre, toiture, façade, finitions et abords coordonnés par une même entreprise. Devis gratuit, partout en Belgique.',
    },
  },
  {
    slug: 'finitions-interieures',
    title: 'Finitions intérieures',
    excerpt: 'Sols, cloisons, plafonds et peinture : ce que l’on voit et touche chaque jour.',
    intro:
      'Le parachèvement donne son allure à une pièce : sols, cloisons, plafonds, peinture. Nous le prenons en charge seul, sur un chantier déjà avancé, ou au sein d’une rénovation complète.',
    image: null,
    missingPhoto: 'Pièce terminée : sols, murs, plafonds et menuiseries, vue depuis l’entrée',
    part: 'interieur',
    groups: [
      { title: 'Sols', items: ['Pose de chape', 'Carrelage', 'Parquet', 'Joints', 'Plinthes et finitions'] },
      {
        title: 'Murs et plafonds',
        items: ['Ossature bois ou Metal Stud®', 'Isolation', 'Pose de cloisons', 'Pose de Gyproc®', 'Plafonnage', 'Enduisage'],
      },
      { title: 'Peinture', items: ['Préparation des surfaces', 'Mise en peinture'] },
    ],
    approach: [
      {
        title: 'Le support d’abord',
        text: 'Un sol droit commence par une chape réglée, un mur net par un enduit bien tiré. La qualité d’une finition se décide sous la finition.',
      },
      {
        title: 'Cloisons et isolation',
        text: 'Ossature bois ou métallique, isolant, plaques de plâtre, puis plafonnage : on redessine une pièce sans toucher à la structure.',
      },
      {
        title: 'Les sols',
        text: 'Carrelage ou parquet, joints et plinthes : la pose suit les calepinages et les niveaux arrêtés avec vous avant de commencer.',
      },
      {
        title: 'La peinture en dernier',
        text: 'Préparation des surfaces, puis mise en peinture, une fois la poussière des autres métiers retombée.',
      },
    ],
    faqs: [
      {
        q: 'Intervenez-vous seulement sur les finitions ?',
        a: 'Oui. Nous reprenons un chantier au stade du parachèvement comme nous menons une rénovation complète.',
      },
      {
        q: 'Qui choisit les matériaux ?',
        a: 'Vous, avec nos conseils. Le devis précise pour chaque poste ce qui relève de la fourniture et ce qui relève de la pose.',
      },
    ],
    projectTags: [],
    seo: {
      title: 'Finitions intérieures : sols, cloisons, plafonnage, peinture | Chaudrel',
      description:
        'Parachèvement intérieur : chape, carrelage, parquet, cloisons Metal Stud® et Gyproc®, plafonnage, enduisage, peinture. Partout en Belgique, devis gratuit.',
    },
  },
  {
    slug: 'amenagement-exterieur',
    title: 'Aménagement extérieur',
    excerpt: 'Du terrassement à la terrasse finie, allées et annexes comprises.',
    intro:
      'Nous préparons le terrain, posons les revêtements et montons les structures : allées, entrées de garage, terrasses, annexes. Un extérieur tient dans le temps grâce à ce qu’on ne voit plus une fois la pose finie.',
    image: {
      src: '/photos/maison-brique.webp',
      alt: 'Grande maison en brique rouge, allée neuve en asphalte devant les garages',
      w: 1000,
      h: 1333,
      position: '50% 72%',
    },
    part: 'abords',
    groups: [
      { title: 'Le terrain', items: ['Terrassement', 'Nivellement', 'Préparation de terrain'] },
      {
        title: 'Les revêtements',
        items: ['Pavage', 'Dallage', 'Pose de bordures', 'Céramiques extérieures', 'Allées et entrées de garage'],
      },
      { title: 'Terrasses et structures', items: ['Terrasses en béton ou en bois', 'Annexes', 'Vérandas', 'Pergolas', 'Carports', 'Abris de jardin'] },
    ],
    approach: [
      {
        title: 'Lire le terrain',
        text: 'Pentes, nature du sol, écoulement des eaux : on regarde où l’eau ira avant de dessiner une allée ou une terrasse.',
      },
      {
        title: 'Terrasser et préparer',
        text: 'Terrassement, nivellement et fondation adaptés à l’usage : une allée où l’on roule ne se prépare pas comme un chemin de jardin.',
      },
      {
        title: 'Poser et border',
        text: 'Pavés, dalles, céramiques ou béton, tenus par des bordures posées droites : la pose finale est la partie visible d’un travail plus profond.',
      },
      {
        title: 'Construire au jardin',
        text: 'Annexes, vérandas, pergolas, carports et abris prolongent la maison ; ils se pensent avec elle, pas à côté.',
      },
    ],
    faqs: [
      {
        q: 'Reprenez-vous une allée existante ?',
        a: 'Oui. Selon son état, nous la démolissons et reprenons le support avant de poser le nouveau revêtement.',
      },
      {
        q: 'Une annexe ou un carport demande-t-il un permis ?',
        a: 'Souvent, selon la taille, l’emplacement et la commune. Renseignez-vous auprès du service urbanisme ; nous en parlons à la visite.',
      },
    ],
    projectTags: ['exterieur'],
    seo: {
      title: 'Aménagement extérieur : terrassement, allées, terrasses | Chaudrel',
      description:
        'Terrassement, nivellement, pavage, dallage, allées et entrées de garage, terrasses béton ou bois, annexes, vérandas, carports. Partout en Belgique.',
    },
  },
  {
    slug: 'toiture',
    title: 'Toiture',
    excerpt: 'Charpente, couverture, étanchéité et zinguerie, en rénovation comme en neuf.',
    intro:
      'Toitures inclinées et toitures plates, en rénovation comme en construction. Nous reprenons la charpente, la couverture, l’isolation, les fenêtres de toit et l’évacuation des eaux.',
    image: {
      src: '/photos/pf-4.webp',
      alt: 'Maison en brique rouge sous une toiture neuve en tuiles sombres',
      w: 1400,
      h: 933,
      position: '50% 40%',
    },
    part: 'toit',
    groups: [
      { title: 'Charpente', items: ['Charpente traditionnelle', 'Charpente préfabriquée', 'Cheminée'] },
      {
        title: 'Couverture',
        items: [
          'Toiture inclinée en tuiles ou ardoises',
          'Toiture plate en EPDM® ou Derbigum®',
          'Velux® et fenêtres de toit',
          'Étanchéité',
          'Isolation',
        ],
      },
      { title: 'Zinguerie', items: ['Gouttières', 'Corniches', 'Chéneaux', 'Descentes d’eau de pluie'] },
    ],
    approach: [
      {
        title: 'Voir avant de chiffrer',
        text: 'Une toiture se juge sur place : état de la charpente, des tuiles ou de la membrane, des raccords et de la zinguerie.',
      },
      {
        title: 'La charpente',
        text: 'Traditionnelle ou préfabriquée, en réparation ou en neuf : elle porte tout le reste.',
      },
      {
        title: 'Couvrir et isoler',
        text: 'Tuiles ou ardoises sur une pente, EPDM® ou Derbigum® sur un toit plat, isolation et fenêtres de toit posées dans le même mouvement.',
      },
      {
        title: 'Mener l’eau',
        text: 'Gouttières, corniches, chéneaux et descentes : une toiture étanche doit aussi évacuer l’eau loin des murs.',
      },
    ],
    faqs: [
      {
        q: 'Faites-vous les réparations ponctuelles ?',
        a: 'Oui, comme les réfections complètes. Nous passons voir la toiture avant de chiffrer quoi que ce soit.',
      },
      {
        q: 'Peut-on isoler en refaisant la couverture ?',
        a: 'C’est le bon moment : la toiture est ouverte. Nous en parlons à la visite et le devis présente l’isolation comme un poste distinct.',
      },
    ],
    projectTags: ['toiture'],
    seo: {
      title: 'Toiture : charpente, couverture, toit plat, zinguerie | Chaudrel',
      description:
        'Charpente, tuiles et ardoises, toiture plate EPDM® ou Derbigum®, Velux®, isolation, gouttières et corniches. Rénovation et construction, partout en Belgique.',
    },
  },
  {
    slug: 'facade',
    title: 'Façade',
    excerpt: 'Création, ravalement, isolation, crépi et rejointoiement.',
    intro:
      'La façade protège la maison autant qu’elle la montre. Nous la créons sur une construction, la ravalons quand elle a vieilli, l’isolons et reprenons ses joints.',
    image: {
      src: '/photos/svc-piscine.webp',
      alt: 'Façade enduite gris clair, châssis anthracite et porte de garage, en fin de chantier',
      w: 1200,
      h: 900,
      position: '62% 50%',
    },
    part: 'facade',
    groups: [
      { title: 'Traitement', items: ['Création de façade', 'Ravalement', 'Isolation de façade'] },
      { title: 'Parements et finitions', items: ['Briques de parement', 'Crépi', 'Cimentage', 'Étanchéité', 'Joints et rejointoiement'] },
    ],
    approach: [
      {
        title: 'Diagnostiquer le mur',
        text: 'Joints creusés, enduit fissuré, humidité, briques abîmées : le traitement dépend de ce que le mur raconte.',
      },
      {
        title: 'Ravaler ou rejointoyer',
        text: 'Nettoyer, réparer, refaire les joints : souvent assez pour qu’une façade en brique retrouve sa tenue.',
      },
      {
        title: 'Isoler par l’extérieur',
        text: 'L’isolation change l’épaisseur des murs et le parement. Nous présentons les options avant de décider : crépi, briquettes ou brique.',
      },
      {
        title: 'Finir',
        text: 'Crépi, cimentage, étanchéité et raccords autour des baies : le dernier geste qui fait qu’une façade tient et se regarde.',
      },
    ],
    faqs: [
      {
        q: 'L’isolation de façade change-t-elle l’aspect de la maison ?',
        a: 'Oui : elle épaissit les murs et remplace le parement visible. Nous en parlons avant, avec les options possibles.',
      },
      {
        q: 'Faut-il une autorisation pour modifier une façade ?',
        a: 'Un changement d’aspect visible depuis la rue peut nécessiter un permis d’urbanisme. Votre commune vous le confirme ; nous en parlons à la visite.',
      },
    ],
    projectTags: ['facade', 'menuiseries'],
    seo: {
      title: 'Façade : ravalement, isolation, crépi, rejointoiement | Chaudrel',
      description:
        'Création et rénovation de façade : ravalement, isolation, briques de parement, crépi, cimentage, étanchéité et rejointoiement. Partout en Belgique, devis gratuit.',
    },
  },
  {
    slug: 'piscine',
    title: 'Piscine',
    excerpt: 'Le gros œuvre d’une piscine, du terrassement aux contours finis.',
    intro:
      'Une piscine tient d’abord à son gros œuvre. Nous creusons, maçonnons, étanchéifions et finissons les contours, pour un bassin construit sur place ou posé.',
    image: null,
    missingPhoto: 'Bassin terminé avec ses contours, et une vue du gros œuvre (coffrage, maçonnerie)',
    part: 'piscine',
    groups: [
      { title: 'Gros œuvre', items: ['Terrassement', 'Maçonnerie', 'Pose ou construction du bassin'] },
      { title: 'Finitions', items: ['Étanchéité', 'Contours', 'Raccords et finitions'] },
    ],
    approach: [
      {
        title: 'Implanter',
        text: 'Emplacement, accès des engins, niveaux du terrain : une piscine se place avant de se creuser.',
      },
      {
        title: 'Creuser et maçonner',
        text: 'Terrassement, puis maçonnerie du bassin, ou pose d’un bassin préfabriqué selon le projet.',
      },
      {
        title: 'Rendre étanche',
        text: 'L’étanchéité se soigne une fois : c’est elle qui fait durer le bassin.',
      },
      {
        title: 'Finir les contours',
        text: 'Margelles, plage et raccords avec le jardin : la piscine rejoint l’aménagement extérieur.',
      },
    ],
    faqs: [
      {
        q: 'Construisez-vous toute la piscine ?',
        a: 'Nous réalisons le terrassement, le gros œuvre, la maçonnerie, l’étanchéité, les contours et les finitions. La partie technique (filtration, traitement de l’eau) se précise à la visite.',
      },
    ],
    projectTags: [],
    seo: {
      title: 'Piscine : terrassement, gros œuvre, étanchéité, contours | Chaudrel',
      description:
        'Construction de piscine : terrassement, gros œuvre, maçonnerie, pose ou construction du bassin, étanchéité, contours et finitions. Partout en Belgique.',
    },
  },
];

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);

/** Tous les postes d'un métier, à plat. */
export const serviceItems = (service) => (service.groups ?? []).flatMap((g) => g.items);

/** Le métier qui couvre une catégorie de réalisation. */
export const serviceForCategory = (cat) => SERVICES.find((s) => s.projectTags.includes(cat));
