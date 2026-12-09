# Audit et refonte — décembre 2026

Refonte A → Z demandée par le client : site « trop IA », trop de cases, monotone. Référence de qualité : le site Beirut Coiffure (même studio).

## 1. Ce qu'un site de rénovation doit faire

Un propriétaire qui rénove compare deux à quatre entreprises. Il cherche, dans cet ordre :

1. **Des preuves** : de vrais chantiers, en grand, en photo et en vidéo ; idéalement avant / après.
2. **Qui fait le travail** : des visages, des noms, un interlocuteur joignable directement.
3. **Ce que l'entreprise prend en charge** : métiers, zone, type de bien.
4. **Comment ça se passe** : visite, devis, chantier, livraison ; sans surprise.
5. **Un moyen de démarrer sans effort** : devis court, appel, WhatsApp, à portée de pouce.
6. **De quoi se rassurer** : ancienneté, avis, assurances, primes et TVA réduite (à valider avant d'afficher).

Le site doit être rapide sur téléphone : la majorité des visites arrive d'Instagram, de Google Maps et du QR de la carte de visite.

## 2. Audit du site actuel (avant refonte)

| # | Constat | Gravité |
|---|---|---|
| A1 | Toute la page sur le même brun sombre, sections construites à l'identique (titre + carte de verre) : monotone, aucun relief. | Haute |
| A2 | La même carte de verre (`Panel` + `Row`) pour tout : métiers, étapes, carte, fondateurs, FAQ. Lecture « menu de réglages », trop de compartiments. | Haute |
| A3 | Prata (serif fin) sur fond sombre : look « modèle luxe », hiérarchie molle, titres peu lisibles sur téléphone. | Haute |
| A4 | Hero : photo d'ambiance générique sous une carte de verre, « Bienvenue chez vous » ne dit ni le métier ni la ville. | Haute |
| A5 | Devis : 5 étapes, 13 questions, premier écran de 3 questions et 17 boutons radio texte, budget et description obligatoires, province puis code postal (doublon), aucun visuel, aucun récapitulatif. | Haute |
| A6 | Accueil mobile de 9 200 px : escalier des étapes, carte et liste des provinces en lignes, fondateurs en lignes. | Moyenne |
| A7 | Pas de vidéo, alors que le client en a ; pas de place prévue pour des reels. | Moyenne |
| A8 | Pas de récit : ni histoire, ni vision sur l'accueil. | Moyenne |
| A9 | Photos réelles uniquement extérieures (portes, châssis, façades, toiture), certaines basse définition (pf-2, pf-3 en 900 px) affichées très grand ; sac jaune dans pf-3. | Moyenne |
| A10 | Métiers « Finitions intérieures » et « Piscine » illustrés par des photos de portes et de façades (fichiers `svc-*` mal nommés). | Moyenne |
| A11 | Bogue : le contrôle du poids total des pièces jointes du devis ignorait l'accumulateur (`reduce((acc, f) => f.data.length)`), la limite de 3 Mo n'était pas tenue. | Moyenne |
| A12 | Effets coûteux sans gain : reflet qui suit le pointeur sur chaque carte, porte animée au défilement. | Basse |

Ce qui était bon et reste : pré-rendu statique, SEO local (JSON-LD, sitemap), contrat `/api/lead` avec repli 503, brouillon du devis, règle « zéro invention ».

## 3. Solutions retenues

- **Direction « Le carnet de chantier »** : fond crème du logo, bandes encre pour le rythme (comme Beirut alterne marbre et gris), bronze réservé à l'action devis. Clair d'abord : le logo est né sur crème.
- **Typographie** : Hubot Sans large en capitales pour les titres (structurel, quasi absent du secteur), Mona Sans pour le texte (même famille, lisible). Fini Prata et Albert Sans.
- **Moins de cases** : listes, filets, photos en grand, une seule carte (le panneau de verre) seulement là où il y a quelque chose derrière.
- **Accueil en chapitres** : héros → faits → réalisations (reels) → métiers → histoire → méthode → vision → démarrer le devis.
- **Devis en une minute** : une question par écran, tuiles photo, avance automatique au toucher, code postal qui reconnaît la province, récapitulatif vivant, envoi par WhatsApp du récapitulatif complet.

> **Mise à jour du 2026-12-08 (D-020)** : à la demande du client, l'habillage d'origine revient (sombre #231E1A, bronze, Prata + Albert Sans, verre et reflet au pointeur, hero de la porte, animations d'origine). Les points « Direction » et « Typographie » ci-dessus sont remplacés ; « Moins de cases », « Accueil en chapitres » et « Devis en une minute » restent.

## 4. Idées à valeur ajoutée

Faites dans cette refonte :

1. **Démarrer le devis depuis l'accueil** : la tuile touchée remplit la première question (`/devis?projet=…`).
2. **Code postal intelligent** : 1030 → « Bruxelles-Capitale, dans notre zone » ; la province n'est plus demandée.
3. **Récapitulatif vivant** à côté des questions, chaque réponse modifiable d'un toucher.
4. **Récapitulatif prêt pour WhatsApp** après l'envoi (et en repli si l'e-mail tombe) : le chantier part complet en un geste.
5. **Reels de chantier** 9:16, lecture muette quand ils sont à l'écran, pause sinon (photos en attendant les vidéos).
6. **Index des métiers** avec aperçu photo au survol ; vignette par ligne sur téléphone.
7. **Lignes directes des fondateurs** : appeler Alberto ou Matteo, pas un standard.

À valider ou à fournir par Chaudrel avant de les afficher :

8. **Primes et TVA à 6 %** (Renolution à Bruxelles, primes wallonnes, Mijn VerbouwPremie en Flandre ; TVA réduite pour un logement de plus de 10 ans) : une page guide, très recherchée. Chiffres et conditions à sourcer et à faire valider.
9. **Fourchettes indicatives dans le devis** : seulement avec une grille de prix validée par Chaudrel.
10. **Avis Google** intégrés dès que la fiche existe (le composant existe, `TESTIMONIALS_VALIDATED = false`).
11. **Suivi de chantier privé** : photos d'avancement sur la page chiffrée `/c/#id.clé` déjà utilisée pour le coffret.
12. **Pages par commune** (Schaerbeek, Uccle, Ixelles, Woluwe…) avec les chantiers du lieu, pour le référencement local.
13. **Avant / après glissable** : prêt, à alimenter avec de vraies paires prises du même point de vue.
14. **Visite vidéo** WhatsApp pour un premier avis à distance, si l'équipe veut l'offrir.

## 5. Photos

- Réelles (Chaudrel) : extérieurs uniquement, voir `public/photos`.
- Remplaçantes (licence Unsplash, usage commercial libre, sans attribution obligatoire ; crédits ci-dessous) pour les sujets sans photo réelle : intérieur (cuisine, salle de bain, salon), chantier intérieur, piscine. Jamais présentées comme des chantiers Chaudrel.
  - `interieur-cuisine` : Cat Han · `interieur-sdb` : Smart Renovations · `chantier-interieur` : Olek Buzunov · `piscine-jardin` : Point3D Commercial Imaging Ltd. · `interieur-salon` : Minh Pham.
- À recevoir du client : vidéos de chantier (9:16, 10 à 30 s), photos intérieures réelles, portrait des deux fondateurs, vraies paires avant / après.
