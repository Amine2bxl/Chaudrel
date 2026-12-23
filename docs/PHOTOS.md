# Inventaire des photos

Mis à jour le 2026-12-16. Une ligne par fichier source (les variantes `-480`, `-800`, `-1200`, `-1600`, `-2400`, `-3200` suivent leur source ; le `srcset` sert aussi la source elle-même, D-054).

Qualité (D-046) : les images IA sont agrandies en local par Real-ESRGAN x4plus (2880 px de grand côté, 1600 px pour les gros plans de matériaux).

Qualité (D-054, demande du client « toujours en 4K, jamais pixelisé ») : les 31 photos affichées de moins de 3840 px (vrais chantiers compris) ont été agrandies en local par Real-ESRGAN realesr-general-x4v3, débruitage 0,5 (moins lisse que x4plus), à 3840 px de grand côté, WebP q82. Les originaux restent dans l'historique git (commit `5ec8895`). Les sprites de la matériauthèque (`mat3d/`) passent de 480 à 960 px par vue. Non agrandies : les photos non affichées et les calques du mur 3D. Les originaux en pleine résolution du client restent préférables : à remplacer dès qu'ils arrivent.

Provenance :
- **Chantier** : photo d'un vrai chantier Chaudrel. Seules ces photos vont dans Réalisations et sur les fiches chantier.
- **IA** : image générée (Grok / Gemini) à partir des consignes de `docs/VISUELS-IA.md` (branche `claude/confident-mendel-r3jx09`). Choix client (D-033) : utilisable partout sur le site comme image d'ambiance, sans mention « générée par IA » à l'écran. Jamais dans Réalisations, jamais légendée comme un chantier, jamais présentée comme un avant / après.
- **Banque** : photo de banque d'images.

Règle de choix (lot 2) : une vraie photo de chantier passe avant une image IA dès qu'elle montre le métier (images des métiers Façade, Toiture, Châssis et portes, Aménagement extérieur).

Les dossiers de photos réelles annoncés (facade, toit, piscine, ouvertures, plans, croquis, maquettes-3d, chantier, materiaux, interieurs, terrasses, jardin, vues-aeriennes, divers) ne sont pas encore arrivés : à leur arrivée, compléter ce tableau, puis remplacer les images IA là où une vraie photo existe.

## Images d'ambiance (IA)

| Fichier | Dossier d'origine | Provenance | Chantier | Emplacement prévu | Alt |
|---|---|---|---|---|---|
| salon-moulures.webp | interieurs | IA | — | Derrière la porte du hero de l'accueil (D-042) | Salon aux murs enduits, moulures au plafond, parquet à bâtons rompus et cheminée en marbre |
| plans-table.webp | plans | IA | — | Méthode de l'accueil, étape 2 de la méthode, page Matériaux « Choisis avec vous », récapitulatif du devis par défaut | Plan d'étage déroulé sur une table en chêne, échantillons de pierre, de bois et de laiton |
| salle-a-manger-portes.webp | interieurs | IA | — | Métier Rénovation complète, étape 1 de la méthode (accueil et /methode) | Salle à manger, double porte en bois ouverte sur un couloir en arc |
| chambre-enduit.webp | interieurs | IA | — | Métier Finitions intérieures, étape 4 de la méthode, Notre entreprise « Au départ » (D-052) | Chambre au mur enduit, deux appliques allumées, parquet foncé |
| cuisine-noyer.webp | interieurs | IA | — | Domaine Intérieur, métier Cuisines | Cuisine en noyer, hotte enduite, piano de cuisson au centre |
| salle-de-bain-pierre.webp | interieurs | IA | — | Métier Salles de bain | Salle de bain en pierre claire, baignoire îlot sous une haute fenêtre |
| wc-zellige.webp | interieurs | IA | — | Réserve (lot 4 : pas de galerie IA sur les pages métier, elle se lirait comme nos chantiers) | Toilettes, carrelage crème à mi-hauteur, lave-mains en pierre |
| mur-en-couches.webp | divers | IA | — | Source de la version détourée (fond crème, D-042) | Coupe d'un mur : plâtre, bloc, isolant, brique de parement et châssis |
| mur-3d-{platre,maconnerie,isolation,brique,chassis,ombre}.webp | divers | Rendu 3D (Blender) | — | Section « Un mur, couche par couche » de l'accueil (D-050) : une image détourée par couche + l'ombre au sol. Scène `scripts/blender/wall.py`, découpe `scripts/wall-layers.py` | Mur éclaté en cinq couches |
| toit-ardoise-lucarne.webp | toit | IA | — | Domaine Enveloppe (accueil) | Toiture en ardoise, lucarne habillée de zinc, toits bruxellois autour |
| charpente-bois.webp | toit | IA | — | Inspirations du métier Toiture (D-051), Notre entreprise « Aujourd'hui » (D-052) | Charpente en bois neuve vue d'en dessous, murs en brique |
| gouttiere-zinc.webp | toit | IA | — | Réserve (lot 4 : pas de galerie IA sur les pages métier, elle se lirait comme nos chantiers) | Gouttière et descente en zinc contre un mur de brique |
| terrasse-pergola.webp | terrasses | IA | — | Domaine Extérieur (accueil), inspirations du métier Aménagement extérieur | Terrasse en pierre sous une pergola noire, façade arrière en brique |
| abri-de-jardin.webp | jardin | IA | — | Réserve (lot 4 : pas de galerie IA sur les pages métier, elle se lirait comme nos chantiers) | Abri de jardin en bois à toit végétalisé, allée de dalles |
| carport-bois.webp | jardin | IA | — | Inspirations du métier Aménagement extérieur (D-051) | Carport en bois, allée en pavés et gravier |
| toit-terrasse.webp | terrasses | IA | — | Inspirations du métier Aménagement extérieur (D-051) | Toit-terrasse en bois, oliviers en bacs, toits de Bruxelles au couchant |
| piscine-jardin.webp | piscine | IA | — | Métier Piscine (image du métier) | Piscine rectangulaire bordée de pierre, pool house enduit |
| chantier-echafaudage.webp | chantier | Envoyée par le client le 2026-12-15 (même lot que les images IA, à confirmer) | — | Étape 3 de la méthode ; inspirations Rénovation complète et Façade (D-051) | Rue bruxelloise vue d'en haut, une maison sous échafaudage |
| charpente-toiture.webp | toit | Idem | — | Inspirations du métier Toiture (D-051), Notre entreprise « Aujourd'hui » (D-052) | Maison mitoyenne sous échafaudage, nouvelle charpente en bois |
| toits-bruxelles.webp | toit | Idem | — | Inspirations du métier Toiture (D-051), Notre entreprise « Aujourd'hui » (D-052) | Toits d'ardoise et cheminées de Bruxelles au couchant |
| margelle-piscine.webp | piscine | Idem | — | Inspirations du métier Piscine (D-051) | Margelle en pierre bleue au bord d'une piscine |
| plafonnage-chantier.webp | interieurs | Idem | — | Inspirations Finitions intérieures et Rénovation complète (D-051), Notre entreprise « Pourquoi nous confier la maison » (D-052) | Pièce en cours de plafonnage, tréteau et seau |
| piscine-crepuscule.webp | piscine | IA | — | Inspirations du métier Piscine (D-051) | Piscine éclairée au crépuscule devant un pool house |

## Gros plans de matériaux (recadrages des images IA)

| Fichier | Tiré de | Matériau (services.js) | Alt |
|---|---|---|---|
| mat3d/<id>.webp, mat3d/<id>-rest.webp | Blender (`scripts/blender/materials.py`, `scripts/material-sprites.py`) | Matériauthèque | Onze échantillons modélisés, neuf angles chacun (D-050) ; remplacent les recadrages mat-*.webp |

## Photos de chantier (vraies, Chaudrel)

| Fichier | Provenance | Chantier (projects.js) | Emplacement | Alt |
|---|---|---|---|---|
| facade-garages.webp | Chantier | facades-enduites | Réalisations, accueil, image du métier Façade | Volume enduit gris clair, deux portes de garage sectionnelles et colonne vitrée |
| svc-piscine.webp | Chantier | facades-enduites | Fiche chantier | Façade enduite grise, châssis anthracite, porte d'entrée vitrée et porte de garage, en fin de chantier |
| pf-1.webp | Chantier | chassis-et-volets | Réalisations | Façade de brique sur deux niveaux, châssis anthracite neufs |
| pf-2.webp | Chantier | chassis-et-volets | Fiche chantier, métier Châssis et portes | Maison en brique rouge, châssis et porte anthracite, volets roulants |
| svc-salle-de-bain.webp | Chantier | chassis-et-volets | Fiche chantier | Brique peinte en blanc, fenêtre et porte brunes avec caissons de volets roulants |
| ba-cuisine-avant.webp | Chantier | chassis-et-volets | Fiche chantier | Porte d'entrée et fenêtre anthracite sur une façade de brique, pendant la pose |
| ba-terrasse-avant.webp | Chantier | chassis-et-volets | Fiche chantier | Maison en pierre, châssis blancs |
| ba-allee-avant.webp | Chantier | chassis-et-volets | Fiche chantier | Volet roulant anthracite, vue rapprochée |
| pf-3.webp | Chantier | portes-d-entree | Réalisations, image du métier Châssis et portes | Porte d'entrée bleu nuit à vitrages, façade de brique et seuil en pierre |
| svc-cuisine.webp | Chantier | portes-d-entree | Fiche chantier | Porte d'entrée taupe, fentes vitrées et poignée droite |
| ba-cuisine-apres.webp | Chantier | portes-d-entree | Fiche chantier | Porte d'entrée anthracite à quatre jours carrés, dans la brique |
| maison-brique.webp | Chantier | abords-et-garages | Réalisations, accueil (grande carte), image du métier Aménagement extérieur, Notre entreprise « Ensuite · Chantiers complets » (D-052) | Grande maison en brique, allée neuve en asphalte et garages |
| ba-allee-apres.webp | Chantier | abords-et-garages | Fiche chantier | Rangée de garages en brique, portes sectionnelles blanches |
| pf-4.webp | Chantier | toitures-et-volumes | Réalisations, accueil, image du métier Toiture | Maison en brique rouge, toiture neuve en tuiles sombres et volume enduit au rez-de-chaussée |
| svc-toiture.webp | Chantier | toitures-et-volumes | Fiche chantier | Bâtiment en brique grise sous toiture sombre, abords en chantier |
| ba-terrasse-apres.webp | Chantier | extensions-baies-vitrees | Fiche chantier | Extension enduite à grandes baies vitrées aluminium, en cours de chantier |
| svc-jardin.webp | Chantier | extensions-baies-vitrees | Fiche chantier | Extension de plain-pied, portes vitrées aluminium, avant enduit |
| svc-nettoyage.webp | Chantier | — | Non utilisée | Façade de brique et pierre, porte-fenêtre et fenêtre blanches |
| entree-escalier-pierre-bleue.webp | Chantier | escalier-entree-pierre-bleue | Réalisations, fiche chantier | Entrée en escalier en pierre bleue belge, marches et palier devant une porte blanche, murs de brique |
| mur-pierre-bleue-cour.webp | Chantier | escalier-entree-pierre-bleue | Fiche chantier | Mur de cour en pierre bleue belge, chaperon et cour pavée |
| escalier-pierre-bleue-marches.webp | Chantier | escalier-entree-pierre-bleue | Fiche chantier | Marches en pierre bleue belge, contremarches et murets de brique |
| escalier-pierre-bleue-seuil.webp | Chantier | escalier-entree-pierre-bleue | Fiche chantier | Palier en pierre bleue devant la porte, tapis et marches descendantes |
| escalier-pierre-bleue-rue.webp | Chantier | escalier-entree-pierre-bleue | Fiche chantier | Volée de marches en pierre bleue entre deux murets de brique, accès depuis le trottoir |
| mur-pierre-bleue-chantier.webp | Chantier | escalier-entree-pierre-bleue | Fiche chantier | Mur de cour en pierre bleue en cours de montage, angle et soubassement de brique |

Lot 4 : chaque page métier montre aussi, sous « Sur nos chantiers », une vue paysage des chantiers qui citent ce métier (`projects.js`, champ `services`), jamais la photo déjà en tête de page.

Les noms historiques (`svc-*`, `ba-*`, `pf-*`) ne décrivent plus leur contenu, mais ils sont référencés par les anciennes pages indexées et par `projects.js` : on les garde.

## Banque d'images

| Fichier | Provenance | Emplacement | Note |
|---|---|---|---|
| hero.webp | Banque | Plus utilisée (D-007 remplacé par D-034) | Maison contemporaine au crépuscule ; à supprimer une fois la refonte en production |
