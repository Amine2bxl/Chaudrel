# ASSET_INVENTORY — Photographies et visuels

Source de toutes les photos de chantier : galerie publique du site historique chaudrelrenovation.be
(`/fr/travaux-de-renovation-et-de-construction`), publiée par Chaudrel. **À confirmer par Chaudrel** :
autorisation des clients, chantiers réalisés en propre ou avec un partenaire (marques visibles : véhicules
« Drutex », panneau « Royal Châssis » sur la photo 60 de l'ancienne galerie).

Toutes les photos sont des prises de vue de téléphone, de jour, en extérieur. **Aucune photo d'intérieur,
de piscine, de jardin ou de terrasse finie, aucun portrait.** Les paires `ba-*` ne montrent jamais le même
lieu : aucun avant/après publiable.

## Photos du dépôt (`public/photos/`, variantes 480/800/1200 générées par `scripts/responsive-images.mjs`)

| Fichier | Taille | Sujet réel | Qualité | Usage retenu |
|---|---|---|---|---|
| `maison-brique.webp` | 1000×1333 portrait | Grande maison en brique rouge, allée neuve en asphalte, garages | Nette, la meilleure | **Hero accueil**, aménagement extérieur, fiche « Abords et garages » |
| `facade-garages.webp` | 1920×1080 | Brique sombre, volume enduit gris, deux portes sectionnelles | Agrandie depuis ~420 px : molle. Ne pas afficher au-delà de ~800 px de large | Façade, fiche « Façades enduites » |
| `pf-1.webp` | 1400×933 | Façade brique sur deux niveaux, châssis anthracite | Correcte | Façade, rénovation complète, fiche « Châssis et volets » |
| `pf-2.webp` | 900×1125 portrait | Maison brique rouge, châssis et porte anthracite | Basse définition | Fiche « Châssis et volets » |
| `pf-3.webp` | 900×1125 portrait | Porte bleu nuit à vitrages | Objet jaune en bas à droite | Fiche « Portes d'entrée » (recadrage haut) |
| `pf-4.webp` | 1400×933 | Toiture neuve en tuiles sombres, volume enduit | Correcte | **Toiture**, fiche « Toitures et volumes » |
| `svc-toiture.webp` | 1200×900 | Bâtiment brique grise sous toiture sombre, fin de gros œuvre | Correcte ; véhicules « Drutex » visibles | Toiture (galerie), fiche « Toitures et volumes » |
| `svc-piscine.webp` | 1200×900 | Façade enduite grise, châssis anthracite, porte de garage | Panneau immobilier et barrière visibles | **Rénovation complète** (fin de chantier), fiche « Façades enduites ». N'illustre plus « Piscine » |
| `svc-cuisine.webp` | 1200×900 | Porte d'entrée taupe vitrée | Correcte | Fiche « Portes d'entrée ». N'illustre plus « Finitions intérieures » |
| `svc-jardin.webp` | 1200×900 | Extension de plain-pied, portes vitrées alu, avant enduit | Correcte | Fiche « Extensions ». N'illustre plus « Aménagement extérieur » |
| `svc-salle-de-bain.webp` | 1200×900 | Brique peinte blanche, fenêtre et porte brunes | Correcte | Fiche « Châssis et volets » |
| `svc-nettoyage.webp` | 1200×900 | Maison pierre et brique, châssis blancs neufs | Correcte | Fiche « Châssis et volets » (ajout) |
| `ba-allee-apres.webp` | 1200×800 | Rangée de garages, portes sectionnelles blanches | Correcte | Fiche « Abords et garages » |
| `ba-allee-avant.webp` | 1200×800 | Volet roulant anthracite, gros plan | Correcte | Fiche « Châssis et volets » |
| `ba-cuisine-avant.webp` | 1200×800 | Porte anthracite pendant la pose (escabeau) | Correcte | Fiche « Châssis et volets » (en cours de chantier) |
| `ba-cuisine-apres.webp` | 1200×800 | Porte anthracite à quatre jours, dans la brique | Correcte | Fiche « Portes d'entrée » |
| `ba-terrasse-avant.webp` | 1200×800 | Maison en pierre, châssis blancs | Correcte | Fiche « Châssis et volets » |
| `ba-terrasse-apres.webp` | 1200×800 | Extension enduite, grandes baies alu, en chantier | Correcte | Fiche « Extensions » |
| `hero.webp` | 1920×1080 | **Banque d'images** (maison contemporaine au crépuscule) | — | **Non affichée** : la porte de la PR #7 s'ouvre désormais sur `pf-4` (vrai chantier, 1400 px, un peu molle en plein écran). Fichier gardé pour un retour éventuel (`HERO_PHOTO`, D-030) |

Recadrage : tous les cadres utilisent `object-fit: cover` et un `object-position` par photo (point focal) ; aucune déformation.

## Visuels manquants — à produire par Chaudrel

| Emplacement | Sujet attendu | Angle / cadrage | Orientation, ratio | Résolution min. | Fonction |
|---|---|---|---|---|---|
| Hero accueil (à terme) | Rénovation complète terminée, maison belge, de préférence intérieur lumineux ou façade + abords | Trois-quarts, à hauteur d'œil, lumière douce | Portrait 4/5 **et** paysage 3/2 | 2400 px côté long | Première impression ; remplace `maison-brique` si plus fort |
| Page Finitions intérieures | Pièce finie : sols, murs, plafonds, menuiseries | Grand angle depuis l'entrée de la pièce | Paysage 3/2 | 2400 px | Visuel principal (aujourd'hui : maquette 3D) |
| Page Piscine | Bassin terminé avec ses contours, et une vue de gros œuvre (coffrage, maçonnerie) | Vue plongeante + vue rasante | Paysage 3/2 | 2400 px | Visuel principal + preuve du gros œuvre |
| Page Aménagement extérieur | Terrasse ou allée finie, abords | Trois-quarts, sol visible | Paysage 3/2 | 2400 px | Compléter `maison-brique` |
| Page Rénovation complète | Série avant / pendant / après d'un même chantier | Même point de vue pour chaque étape | Paysage 3/2 | 2400 px | Récit de chantier, avant/après |
| Avant / après (accueil, fiches) | **Même pièce ou même façade, même angle**, avant puis après | Trépied ou repère au sol, même focale | Paysage 3/2, identique pour la paire | 2000 px | Comparateur |
| À propos (×3) | Portraits de Matteo, Lorenzo, Alberto, sur chantier ou devant une réalisation | Buste, regard caméra ou au travail | Portrait 4/5 | 1600 px | Visage de l'entreprise |
| Accueil « À propos » | L'équipe ensemble sur un chantier | Plan large | Paysage 3/2 | 2400 px | Section À propos |
| Open Graph | Meilleure réalisation | — | 1200×630 | 1200 px | Partages (`public/og-image.jpg` à régénérer) |

Les emplacements manquants s'affichent en dessin d'architecte identifié « Photo à venir » tant que
`PENDING.showPlaceholders` vaut `true` (`src/data/site.js`), et disparaissent quand il passe à `false`.

## Photos supplémentaires disponibles (ancienne galerie, non importées)
40 photos (`/media/images/gallery/10/big/25.webp` à `68.webp`, 448 à 1440 px, filigrane en haut à droite à recadrer) :
châssis, portes, façades, garages, constructions neuves (52, 53, 62, 66, 68). Mêmes sujets que le dépôt ;
n'apportent ni intérieur, ni piscine, ni jardin.

> Priorité photo (D-030) : une photo de chantier Chaudrel en 1920 px ou plus, paysage, pour l'arrière de la porte du hero.
