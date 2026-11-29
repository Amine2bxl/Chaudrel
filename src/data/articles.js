/**
 * Conseils aux propriétaires (/conseils).
 *
 * Contenu général et utile, sans chiffre, prix, durée ni règle locale
 * affirmés : quand une réponse dépend de la commune ou de la situation, le
 * texte renvoie vers la source officielle. Aucun article écrit pour un mot-clé
 * seul.
 *
 * Bloc de contenu : chaîne = paragraphe ; { list: [...] } = liste à puces ;
 * { steps: [...] } = liste numérotée.
 */

export const ARTICLES = [
  {
    slug: 'preparer-sa-demande-de-devis',
    title: 'Préparer sa demande de devis de rénovation',
    excerpt:
      'Photos, mesures, priorités, contraintes : ce qu’il faut rassembler pour obtenir une réponse précise dès le premier échange.',
    topic: 'Préparer',
    services: ['renovation-complete', 'finitions-interieures', 'toiture', 'facade'],
    intro:
      'Une demande de devis bien préparée fait gagner du temps à tout le monde : l’entreprise comprend le projet avant de se déplacer, et la visite sert à vérifier plutôt qu’à découvrir. Voici ce qui aide vraiment.',
    sections: [
      {
        h: 'Décrire le projet en quelques phrases',
        body: [
          'Inutile d’écrire un cahier des charges. Trois informations suffisent pour commencer : ce que vous voulez changer, pourquoi, et ce qui doit absolument rester tel quel.',
          {
            list: [
              'Les pièces ou les parties du bâtiment concernées (toiture, façade, cuisine, étage entier…).',
              'L’état actuel tel que vous le voyez : fissures, humidité, éléments abîmés, installations anciennes.',
              'Le résultat attendu : rafraîchir, transformer, agrandir, isoler.',
            ],
          },
        ],
      },
      {
        h: 'Joindre des photos utiles',
        body: [
          'Quelques photos valent mieux qu’une longue description. Prenez-les de jour, en vous plaçant dans un coin de la pièce pour en montrer le maximum, puis ajoutez un gros plan des zones qui posent question.',
          {
            list: [
              'Une vue d’ensemble de chaque pièce ou façade concernée.',
              'Les détails : fissure, tache d’humidité, raccord de toiture, châssis abîmé.',
              'Pour l’extérieur : l’accès au chantier (rue, allée, jardin), utile pour organiser les livraisons.',
            ],
          },
          'Si vous disposez de plans, même anciens, joignez-les : ils donnent les dimensions et la structure du bâtiment.',
        ],
      },
      {
        h: 'Donner un ordre de grandeur',
        body: [
          'Une surface approximative et une fourchette de budget, même large, permettent de proposer des solutions réalistes. Si vous n’avez pas d’idée du budget, dites-le : c’est justement l’objet de la visite et du devis.',
          'Indiquez aussi votre calendrier : une date à respecter (emménagement, vente, location) change l’organisation du chantier.',
        ],
      },
      {
        h: 'Signaler les contraintes dès le départ',
        body: [
          {
            list: [
              'Le logement sera-t-il habité pendant les travaux ?',
              'Êtes-vous propriétaire, copropriétaire ou locataire ? Certains travaux demandent l’accord d’un tiers.',
              'Le bâtiment est-il en copropriété, mitoyen, ou situé dans une rue à accès difficile ?',
              'Des démarches administratives sont-elles déjà engagées (permis, prime, expertise) ?',
            ],
          },
        ],
      },
      {
        h: 'Préparer vos questions pour la visite',
        body: [
          'La visite est le bon moment pour poser les questions qui comptent pour vous : l’ordre des travaux, ce qui peut être conservé, les options de matériaux, la façon dont le chantier sera protégé et nettoyé. Notez-les avant : on les oublie vite une fois sur place.',
        ],
      },
    ],
  },
  {
    slug: 'lire-un-devis-de-renovation',
    title: 'Comment lire un devis de rénovation',
    excerpt:
      'Postes, quantités, fourniture et pose, options, exclusions : les points à vérifier avant de signer, et les questions à poser.',
    topic: 'Comprendre',
    services: ['renovation-complete'],
    intro:
      'Deux devis pour le même chantier peuvent afficher des montants très différents sans décrire les mêmes travaux. Avant de comparer des prix, comparez ce qui est réellement prévu. Voici comment s’y retrouver.',
    sections: [
      {
        h: 'Un poste par travail, avec sa quantité',
        body: [
          'Un devis lisible découpe le chantier en postes : démolition, maçonnerie, toiture, plafonnage, peinture… Chaque poste précise une quantité et une unité (m², mètre courant, pièce, forfait). C’est ce qui permet de vérifier que la surface ou le nombre d’éléments correspond à votre projet.',
          'Méfiez-vous d’un poste unique et global pour un chantier important : il ne permet ni de comparer, ni de comprendre ce qui est inclus.',
        ],
      },
      {
        h: 'Fourniture et pose',
        body: [
          'Pour chaque poste, vérifiez si le montant comprend les matériaux (fourniture), la main-d’œuvre (pose), ou les deux. Si vous fournissez vous-même certains matériaux, le devis doit le dire clairement.',
          'Quand une marque ou une gamme est indiquée, notez-la : deux carrelages ou deux membranes de toiture ne se valent pas forcément.',
        ],
      },
      {
        h: 'Ce qui n’est pas compris',
        body: [
          'Les exclusions sont aussi importantes que le reste. Elles portent souvent sur :',
          {
            list: [
              'l’évacuation des déchets et la location d’un conteneur ;',
              'la protection des pièces habitées et le nettoyage de fin de chantier ;',
              'les travaux découverts en cours de route (structure abîmée, humidité cachée) ;',
              'les démarches administratives et les honoraires d’architecte, s’ils sont nécessaires.',
            ],
          },
          'Un point absent du devis n’est pas forcément inclus : demandez.',
        ],
      },
      {
        h: 'Options et variantes',
        body: [
          'Un bon devis distingue la base (ce qui est indispensable) des options (ce qui améliore le résultat). Vous pouvez ainsi ajuster le budget sans tout remettre en cause, ou phaser les travaux dans le temps.',
        ],
      },
      {
        h: 'Conditions et TVA',
        body: [
          'Vérifiez la durée de validité du devis, les conditions de paiement (acompte, tranches liées à l’avancement) et le taux de TVA appliqué. En Belgique, certains travaux de rénovation dans un logement privé d’un certain âge peuvent bénéficier d’un taux réduit, sous conditions : le SPF Finances publie les règles en vigueur.',
        ],
      },
      {
        h: 'Les questions à poser avant de signer',
        body: [
          {
            steps: [
              'Qui sera sur le chantier, et qui sera mon interlocuteur ?',
              'Dans quel ordre les travaux vont-ils se dérouler ?',
              'Que se passe-t-il si un imprévu est découvert ?',
              'Comment le chantier sera-t-il protégé et nettoyé ?',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'ordre-des-travaux-renovation-complete',
    title: 'Rénovation complète : dans quel ordre se font les travaux ?',
    excerpt:
      'De la structure à la peinture, la logique d’un chantier de rénovation et pourquoi chaque étape protège la suivante.',
    topic: 'Comprendre',
    services: ['renovation-complete', 'finitions-interieures'],
    intro:
      'Dans une rénovation complète, l’ordre des travaux n’est pas une question d’habitude : chaque étape prépare la suivante et protège ce qui a déjà été fait. Une finition posée trop tôt est une finition abîmée. Voici la logique générale ; chaque chantier l’adapte à son bâtiment.',
    sections: [
      {
        h: '1. Voir et décider',
        body: [
          'Tout commence par un état des lieux : structure, toiture, façades, humidité, installations. C’est le moment de décider ce qui est conservé, réparé ou remplacé, et de vérifier si des démarches administratives sont nécessaires.',
        ],
      },
      {
        h: '2. Démolir et préparer',
        body: [
          'On retire ce qui doit l’être (cloisons, revêtements, éléments abîmés) et on évacue les déchets. Le bâtiment se lit alors tel qu’il est, ce qui révèle parfois des surprises : mieux vaut les découvrir à ce stade.',
        ],
      },
      {
        h: '3. Ce qui porte : le gros œuvre',
        body: [
          'Maçonnerie, ouvertures, renforts, extensions : tout ce qui touche à la structure se fait en premier, parce que cela génère poussière et vibrations et peut modifier le reste du projet.',
        ],
      },
      {
        h: '4. Ce qui ferme : toiture, façade, menuiseries extérieures',
        body: [
          'Une fois la structure en place, on met le bâtiment hors d’eau et hors d’air : toiture, étanchéité, façade, châssis. C’est la condition pour travailler ensuite à l’intérieur sans risque pour les finitions.',
        ],
      },
      {
        h: '5. Les installations techniques',
        body: [
          'Les réseaux (électricité, plomberie, chauffage, ventilation) passent avant que les murs et les sols ne soient refermés. C’est aussi le moment d’isoler.',
        ],
      },
      {
        h: '6. Cloisons, chapes et plafonnage',
        body: [
          'Les cloisons se montent, les chapes se coulent et sèchent, les murs et plafonds sont plafonnés ou enduits. Le temps de séchage fait partie du chantier : le raccourcir se paie plus tard en fissures ou en décollements.',
        ],
      },
      {
        h: '7. Sols, menuiseries intérieures, peinture',
        body: [
          'Viennent ensuite les revêtements de sol, les portes et aménagements, puis la peinture, en dernier, une fois la poussière des autres métiers retombée.',
        ],
      },
      {
        h: '8. Les abords et la livraison',
        body: [
          'Les extérieurs (allée, terrasse) se finissent souvent à la fin, quand les engins et les livraisons ne passent plus. Le chantier se termine par une visite ensemble, pièce par pièce, pour relever ce qui doit encore être repris.',
        ],
      },
    ],
  },
  {
    slug: 'renover-sa-toiture',
    title: 'Rénover sa toiture : inclinée ou plate, ce qui change',
    excerpt:
      'Les signes qui doivent alerter, les matériaux courants des toitures inclinées et plates, et pourquoi isoler au moment de la réfection.',
    topic: 'Comparer',
    services: ['toiture'],
    intro:
      'Une toiture se remarque surtout quand elle fuit. Pourtant, c’est elle qui protège tout le reste de la maison. Comprendre comment elle est faite aide à décider entre une réparation et une réfection.',
    sections: [
      {
        h: 'Les signes qui doivent alerter',
        body: [
          {
            list: [
              'Des traces d’humidité au plafond du dernier étage ou dans les combles.',
              'Des tuiles ou ardoises déplacées, cassées ou manquantes.',
              'Des gouttières qui débordent, se décrochent ou fuient aux raccords.',
              'Sur un toit plat : des cloques, des fissures ou de l’eau qui stagne.',
            ],
          },
          'Une inspection sur place permet de distinguer une réparation localisée d’un problème plus profond (charpente, étanchéité générale).',
        ],
      },
      {
        h: 'La toiture inclinée',
        body: [
          'Elle repose sur une charpente, traditionnelle ou préfabriquée, recouverte de tuiles ou d’ardoises. La pente évacue l’eau ; les raccords (faîtage, rives, cheminée, fenêtres de toit) sont les points à soigner.',
        ],
      },
      {
        h: 'La toiture plate',
        body: [
          'Elle est rendue étanche par une membrane continue, en caoutchouc synthétique (EPDM) ou bitumineuse. Une légère pente et des évacuations dégagées sont indispensables : l’eau ne doit jamais stagner.',
        ],
      },
      {
        h: 'Isoler en même temps',
        body: [
          'Quand la couverture est déposée, la toiture est ouverte : c’est le meilleur moment pour isoler, sans toucher à l’intérieur. Le devis doit présenter l’isolation comme un poste distinct, avec le type d’isolant et son épaisseur.',
        ],
      },
      {
        h: 'Ne pas oublier l’eau',
        body: [
          'Gouttières, corniches, chéneaux et descentes complètent la toiture. Une couverture neuve avec une zinguerie fatiguée, c’est de l’eau qui finit dans les murs.',
        ],
      },
    ],
  },
  {
    slug: 'facade-nettoyer-rejointoyer-isoler',
    title: 'Façade : nettoyer, rejointoyer, enduire ou isoler ?',
    excerpt:
      'Quatre interventions, quatre situations : comment savoir ce dont votre façade a besoin, et ce qu’il faut vérifier avant de modifier son aspect.',
    topic: 'Comparer',
    services: ['facade'],
    intro:
      'Une façade vieillit lentement : joints qui se creusent, salissures, fissures dans l’enduit. Selon son état et vos objectifs, l’intervention va du simple nettoyage à l’isolation par l’extérieur.',
    sections: [
      {
        h: 'Lire l’état du mur',
        body: [
          {
            list: [
              'Joints creusés ou friables : l’eau pénètre dans la maçonnerie.',
              'Briques éclatées ou effritées : souvent le signe d’humidité et de gel.',
              'Enduit fissuré ou décollé : le support bouge ou l’eau passe derrière.',
              'Traces d’humidité à l’intérieur, côté façade : à faire vérifier avant tout.',
            ],
          },
        ],
      },
      {
        h: 'Nettoyer et rejointoyer',
        body: [
          'Sur une façade en brique saine, un nettoyage adapté au matériau puis la reprise des joints suffisent souvent à lui rendre son allure et à la protéger. C’est l’intervention la plus légère.',
        ],
      },
      {
        h: 'Enduire ou cimenter',
        body: [
          'Un enduit (crépi) ou un cimentage protège un mur de qualité inégale et change son aspect. La préparation du support conditionne la tenue dans le temps.',
        ],
      },
      {
        h: 'Isoler par l’extérieur',
        body: [
          'L’isolation par l’extérieur améliore le confort sans réduire les pièces. Elle épaissit les murs et remplace le parement visible : crépi sur isolant, briquettes ou nouvelle brique. Les raccords autour des fenêtres et en pied de façade demandent un soin particulier.',
        ],
      },
      {
        h: 'Avant de modifier l’aspect',
        body: [
          'Changer l’aspect d’une façade visible depuis la rue peut nécessiter un permis d’urbanisme, et certains quartiers ont leurs propres règles. Le service urbanisme de votre commune vous renseigne ; en copropriété, l’accord des copropriétaires est aussi nécessaire.',
        ],
      },
    ],
  },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);

/** Temps de lecture estimé (230 mots par minute). */
export function readingTime(a) {
  const text = [a.intro, ...a.sections.flatMap((s) => s.body.map((b) => (typeof b === 'string' ? b : (b.list ?? b.steps).join(' '))))].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 230));
}
