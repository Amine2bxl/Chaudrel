# Arborescence, pages et images — proposition

Base : la structure de services voulue par le client (extérieur, intérieur, complète).
Règles : aucun chiffre, délai ou avis non validé (docs/VERIFICATION.md) ; images IA = ambiance,
photos réelles = preuve (D-020). Les textes ci-dessous sont des propositions à valider.
Codes d'images : `docs/PROMPTS-VISUELS.md` (MAT, SCN, INT, ESP, CHA, PLN, IMP, FON) et
`docs/VISUELS-IA.md` (A1, A2, P3, P4, P5, X1).

## 1. L'identité, en une page

**Qui** : une entreprise familiale de rénovation fondée en 2009 à Schaerbeek, menée par ses deux
fondateurs, Alberto (maître d'œuvre) et Matteo (design et relation client), qui intervient dans toute
la Belgique.

**Ce qu'ils font** : la rénovation extérieure (terrasse, piscine, façade), intérieure (cuisine, salle
de bains et toilettes, salon, salle à manger, chambre) et complète (un logement entier, de l'intérieur
à l'extérieur).

**Signature** : « Du premier plan à la dernière clé. » — en ouverture de l'accueil et dans le bandeau
de fin de chaque page.

**Pourquoi eux** (quatre raisons, toutes déjà confirmées) :
1. **Un seul interlocuteur.** Alberto ou Matteo, du premier rendez-vous à la livraison ; ils
   coordonnent tous les corps de métier.
2. **Un devis que l'on comprend.** Gratuit, sans engagement, poste par poste ; la fourniture et la pose
   sont distinguées.
3. **Un calendrier fixé avant de commencer.** Dates et ordre des travaux connus ; vous êtes tenu informé.
4. **Une livraison faite ensemble.** On parcourt le chantier avec vous ; il est terminé quand vous le dites.

Faits affichables : depuis 2009 · de Schaerbeek à toute la Belgique · réponse sous 48 h · devis gratuit.

**Trois signatures visuelles**, répétées partout pour que le site ne ressemble qu'à Chaudrel :
- **La photo annotée** : l'image d'ouverture de chaque page métier porte 3 étiquettes de matières
  reliées par un trait doré (comme la référence « Wolf Casa »).
- **La planche de matières** : chaque métier a sa planche de 3 ou 4 matières ; l'accueil réunit les six
  métiers sur une seule planche (une matière = un métier = un lien).
- **Le plan en filigrane** : un dessin d'architecte gris (PLN) fondu dans le beige derrière un titre
  de section, différent sur chaque page.

## 2. Navigation

```
[Logo]   Rénovations ▾   Réalisations   Méthode   À propos   FAQ        [Demander un devis]

Panneau « Rénovations » (3 colonnes, une image par colonne)
  Rénovation extérieure      Rénovation intérieure          Rénovation complète
  · Terrasse                 · Cuisine                      Tout le logement,
  · Piscine                  · Salle de bains et toilettes  un seul interlocuteur.
  · Façade                   · Salon                        → Découvrir
                             · Salle à manger
                             · Chambre
```
Mobile : même contenu en accordéon. Pied de page : les mêmes trois colonnes + coordonnées.

## 3. Plan des pages

| Page | Adresse | Titre (H1) | Modèle |
|---|---|---|---|
| Accueil | `/` | Du premier plan à la dernière clé. | propre |
| Nos rénovations | `/renovations` | Nos rénovations | univers (3 blocs) |
| Rénovation extérieure | `/renovation-exterieure` | Rénovation extérieure | B — univers |
| Terrasse | `/renovation-exterieure/terrasse` | Terrasse et abords | A — métier |
| Piscine | `/renovation-exterieure/piscine` | Piscine et abords | A — métier |
| Façade | `/renovation-exterieure/facade` | Façade | A — métier |
| Rénovation intérieure | `/renovation-interieure` | Rénovation intérieure | B — univers |
| Cuisine | `/renovation-interieure/cuisine` | Cuisine | A — métier |
| Salle de bains et toilettes | `/renovation-interieure/salle-de-bains` | Salle de bains et toilettes | A — métier |
| Pièces de vie | `/renovation-interieure/pieces-de-vie` | Salon, salle à manger, chambre | A — métier (3 parties) |
| Rénovation complète | `/renovation-complete` | Rénovation complète | propre |
| Réalisations | `/realisations` (+ `/realisations/…`) | Nos réalisations | inchangé, photos réelles seules |
| Méthode | `/methode` | Notre méthode | propre |
| À propos | `/a-propos` | Chaudrel, depuis 2009 | propre |
| FAQ | `/faq` | Questions fréquentes | inchangé |
| Devis | `/devis` | Votre projet, en bref | inchangé |
| Liens, mentions légales, 404 | inchangés | | |

**Salon, salle à manger et chambre** partagent les mêmes métiers (sols, murs, plafonds, peinture,
électricité) : une seule page en trois parties, avec une entrée de menu par pièce (lien vers sa partie).
Trois pages presque identiques se feraient du tort entre elles sur Google et lasseraient le visiteur.
Cuisine et salle de bains, plus techniques, ont chacune leur page.

Les anciennes adresses `/services/…` sont redirigées (301) vers les nouvelles.

## 4. Les deux modèles

### Modèle A — page métier (6 pages)
1. **Bandeau photo annotée** — H1 + une phrase ; image IA 16:9 avec 3 étiquettes de matières.
2. **Ce que nous faisons** — 2 ou 3 phrases, puis la carte de verre avec la liste des travaux par groupe.
3. **Les matières** — planche de 3 ou 4 matières du métier ; plan gris en filigrane derrière le titre.
4. **Comment ça se passe** — les 4 étapes en version courte, lien vers Méthode.
5. **Nos chantiers de ce type** — photos réelles ; la section n'apparaît pas tant qu'il n'y en a pas.
6. **Questions fréquentes** — 2 à 4 questions du métier.
7. **Bandeau de fin** — « Parlons de votre projet. »

### Modèle B — page univers (extérieur, intérieur)
1. **Bandeau photo** — H1 + une phrase.
2. **Cartes des métiers** — une image IA 4:5 par métier, grille symétrique, un lien chacune.
3. **Ce qui ne change pas** — les 4 raisons « Pourquoi Chaudrel » sur une carte de verre.
4. **Nos chantiers** — photos réelles du domaine.
5. **Bandeau de fin.**

## 5. Page par page

### Accueil `/`
| # | Section (titre) | Contenu | Image |
|---|---|---|---|
| 1 | **Du premier plan à la dernière clé.** | « Rénovation extérieure, intérieure et complète. De Schaerbeek à toute la Belgique. » ; Demander un devis / Nos réalisations ; rangée des 4 faits | A1 (salon double hauteur au crépuscule) |
| 2 | **Trois façons de rénover.** | 3 grandes cartes symétriques : Extérieur, Intérieur, Complète, avec leurs sous-métiers en liens | ESP-01 · INT-04 · IMP-02 |
| 3 | **Des chantiers, pas des promesses.** | grille des réalisations | photos réelles |
| 4 | **Pourquoi Chaudrel.** | les 4 raisons, une image à côté | SCN-05 |
| 5 | **Les matières de nos métiers.** | planche des six métiers, chaque matière renvoie à sa page : pierre bleue → Terrasse, travertin → Piscine, brique → Façade, noyer → Cuisine, zellige → Salle de bains, parquet → Pièces de vie | MAT-04 · MAT-03 · M2 · MAT-16 · MAT-11 · M1 |
| 6 | (bande d'image, sans titre) | respiration | A2 (cuisine en pierre bleue) |
| 7 | **Quatre étapes, zéro surprise.** | escalier des étapes, une image par marche | PLN-07 · SCN-01 · CHA-01 · SCN-09 |
| 8 | **De Schaerbeek à toute la Belgique.** | carte des provinces | — |
| 9 | **Deux fondateurs. Un seul interlocuteur.** | Alberto, Matteo, leurs lignes directes | **photo réelle des fondateurs** (jamais IA) |
| 10 | **Parlons de votre projet.** | bandeau de fin | — |

### Nos rénovations `/renovations`
Bandeau IMP-04 (maquette ouverte et matières) · H1 « Nos rénovations » · trois blocs alternés
(image + titre + phrase + liste des métiers) : Extérieur ESP-09, Intérieur INT-08, Complète X1 ·
« Ce qui ne change pas » (4 raisons) · bandeau de fin.

### Rénovation extérieure `/renovation-exterieure` (modèle B)
- Bandeau : ESP-09 (toits de Bruxelles). Phrase : « Terrasse, piscine, façade : l'extérieur de votre
  maison, du terrassement aux joints. »
- Cartes : Terrasse ESP-02 · Piscine ESP-03 · Façade ESP-05.
- Chantiers : Abords et garages, Façades enduites, Portes d'entrée, Châssis et volets (réels).

### Terrasse et abords `/renovation-exterieure/terrasse` (modèle A)
- Bandeau annoté : ESP-01 — étiquettes « Pierre bleue », « Dallage », « Éclairage extérieur ».
- Phrase : « Terrasses, allées et abords : du terrain nivelé au dernier joint. »
- Travaux : **Terrain** (terrassement, nivellement, préparation) · **Revêtements** (dallage, pavage,
  bordures, céramiques extérieures, terrasses béton ou bois, allées et entrées de garage) ·
  **Structures** (annexes, vérandas, pergolas, carports, abris de jardin).
- Matières : MAT-04 · M6 · MAT-03. Filigrane : PLN-09.
- Chantiers réels : Abords et garages.
- Questions : « Faut-il un permis pour une terrasse ou une pergola ? » · « Quel revêtement choisir ? » ·
  « Vous occupez-vous de l'évacuation des eaux ? » (réponses à valider).

### Piscine et abords `/renovation-exterieure/piscine` (modèle A)
- Bandeau annoté : ESP-03 — « Margelle en pierre bleue », « Plage en travertin », « Pool house enduit ».
- Phrase : « Le gros œuvre du bassin et l'aménagement de ses abords. »
- Travaux : **Gros œuvre** (terrassement, maçonnerie, pose ou construction du bassin) · **Finitions**
  (étanchéité, contours et margelles, raccords) · **Abords** (plages, dallage, éclairage — à confirmer).
- Matières : MAT-04 · MAT-03 · MAT-11. Filigrane : PLN-13.
- Chantiers réels : aucun pour l'instant (section masquée).

### Façade `/renovation-exterieure/facade` (modèle A)
- Bandeau annoté : ESP-04 — « Brique de parement », « Seuil en pierre bleue », « Châssis anthracite ».
- Phrase : « Ravalement, isolation, parement et menuiseries : la façade remise en état et modernisée. »
- Travaux : **Traitement** (création de façade, ravalement, isolation) · **Parements et finitions**
  (briques de parement, crépi, cimentage, étanchéité, joints et rejointoiement) · **Menuiseries
  extérieures** (châssis, portes d'entrée, volets — réalisations existantes) · **Toiture** si confirmée.
- Matières : M2 · M4 · MAT-14 · MAT-13. Filigrane : PLN-02.
- Chantiers réels : Façades enduites, Portes d'entrée, Châssis et volets, Toitures et volumes.

### Rénovation intérieure `/renovation-interieure` (modèle B)
- Bandeau : INT-08 (long couloir). Phrase : « Cuisine, salle de bains, pièces de vie : une pièce ou
  toutes, avec le même soin. »
- Cartes : Cuisine INT-11 · Salle de bains et toilettes INT-01 · Salon INT-14 · Salle à manger INT-04 ·
  Chambre INT-02 (5 cartes : 3 puis 2 centrées).
- Chantiers réels : aucun intérieur pour l'instant — **à obtenir en priorité**.

### Cuisine `/renovation-interieure/cuisine` (modèle A)
- Bandeau annoté : INT-11 — « Façades en noyer », « Plan en travertin », « Poignées en laiton ».
- Phrase : « La cuisine rénovée de A à Z : démolition, techniques, revêtements, pose. »
- Travaux (à confirmer) : démolition et préparation · électricité et plomberie · sols et crédence ·
  plafonnage et peinture · pose des meubles (fournis par vous ou par nous).
- Matières : MAT-16 · MAT-03 · MAT-06 · MAT-15. Filigrane : PLN-08.
- Question clé : « Fournissez-vous la cuisine ou posez-vous la mienne ? » → « Les deux. Le devis
  distingue toujours la fourniture de la pose. »

### Salle de bains et toilettes `/renovation-interieure/salle-de-bains` (modèle A)
- Bandeau annoté : INT-01 — « Travertin », « Robinetterie en laiton », « Baignoire en pierre ».
- Phrase : « Salle de bains et toilettes : étanchéité, carrelage, sanitaires, jusqu'au dernier joint. »
- Travaux (à confirmer) : démolition · plomberie · étanchéité · carrelage et faïence · pose des
  sanitaires et du meuble · ventilation · peinture.
- Partie « Toilettes » : image INT-13.
- Matières : MAT-11 · MAT-05 · MAT-08 · MAT-06. Filigrane : PLN-01.

### Salon, salle à manger, chambre `/renovation-interieure/pieces-de-vie` (modèle A, 3 parties)
- Bandeau annoté : INT-04 — « Parquet en chevrons », « Moulures restaurées », « Enduit à la chaux ».
- Phrase : « Les pièces où l'on vit : sols, murs, plafonds et lumière. »
- Trois parties avec ancre (`#salon`, `#salle-a-manger`, `#chambre`) : INT-14 · INT-04 · INT-02.
- Travaux : **Sols** (chape, parquet, carrelage, joints, plinthes) · **Murs et plafonds** (ossature,
  isolation, cloisons, Gyproc, plafonnage, enduisage) · **Peinture** · électricité (à confirmer).
- Matières : MAT-01 · MAT-02 · MAT-07 · MAT-18. Filigrane : PLN-10.

### Rénovation complète `/renovation-complete` (page phare)
| # | Section | Contenu | Image |
|---|---|---|---|
| 1 | **Rénovation complète** | « Tout le logement, de l'intérieur à l'extérieur. Un seul interlocuteur. » | X1 (coupe de maison) annotée par métier : toiture, façade, cuisine, salle de bains, pièces de vie |
| 2 | **Du premier plan à la dernière clé.** | ce que Chaudrel coordonne, dans l'ordre : démolition et préparation → cloisons et maçonnerie → électricité et plomberie → sols, murs et plafonds → menuiserie et aménagement → finitions → nettoyage de fin de chantier | IMP-01 (carotte de matières), filigrane PLN-03 |
| 3 | **Une seule personne à appeler.** | les 4 raisons, version longue | photo réelle des fondateurs ou SCN-07 |
| 4 | **Appartement, maison, commerce.** | trois cas en une ligne chacun | PLN-04 (axonométrie) |
| 5 | **Quatre étapes.** | méthode courte | — |
| 6 | **Nos chantiers.** | photos réelles (Extensions et baies vitrées, Toitures et volumes…) | réelles |
| 7 | **Questions fréquentes** | corps de métier, habiter pendant les travaux | — |
| 8 | **Parlons de votre projet.** | | |

### Réalisations `/realisations` — inchangé
Photos réelles uniquement. Filtres : Extérieur / Intérieur / Complète (au lieu des types actuels).
Chaque projet indique à quel métier il appartient et renvoie vers sa page.

### Méthode `/methode`
Bandeau SCN-07 (table d'architecte) · H1 « Notre méthode » · les 4 étapes en grand, une image
chacune : **Contact et visite** PLN-07 · **Devis détaillé** SCN-01 · **Chantier** CHA-01 ·
**Livraison** SCN-09 · « Ce que comprend le devis » (poste par poste, fourniture / pose, calendrier) ·
filigranes PLN-05 et PLN-06 · bandeau de fin.

### À propos `/a-propos`
Bandeau P3 (rue de Bruxelles) · H1 « Chaudrel, depuis 2009 » · **Notre histoire** (entreprise familiale,
Schaerbeek, 2009 — date et jalons à confirmer) · **Alberto et Matteo** (photos réelles, rôles, lignes
directes) · **Notre façon de travailler** (les 4 raisons) avec SCN-08 · **Où nous intervenons**
(carte) · **Mentions** (TVA, assurance RC — déjà dans les mentions légales) · bandeau de fin.

### FAQ `/faq`
Bandeau IMP-06 · questions générales, puis une partie par univers (extérieur, intérieur, complète).

### Devis `/devis`
Bandeau P5 (planche de matières) · formulaire actuel ; type de travaux = les 9 entrées du nouveau menu.

### 404
IMP-02 (la porte entrouverte) · « Cette page n'existe pas » · retour à l'accueil.

## 6. Photos réelles : ce qu'il faut demander à Chaudrel

- **Les fondateurs** : un portrait de chacun et une photo des deux ensemble sur un chantier (jamais d'IA
  pour des personnes réelles).
- **Des chantiers intérieurs** : au moins une cuisine, une salle de bains, une pièce de vie.
- **Avant / après** : même point de vue, même cadrage, même heure si possible.
- Prise de vue : en journée, appareil droit (pas de contre-plongée), pièce rangée, une photo horizontale
  et une verticale par chantier, sans personne reconnaissable ni plaque de rue.
- Autorisation écrite du client pour chaque chantier publié.

## 7. Questions à trancher avec le client

1. **Toiture** : retirée de la liste, alors que l'activité officielle de Chaudrel (code NACE 43.910) est la
   couverture et que deux réalisations sont des toitures. La garder (dans Façade, ou en quatrième page
   extérieure) ?
2. **Châssis et portes** : deux réalisations réelles ; proposés dans Façade (« Menuiseries extérieures »).
3. **Piscine** : gros œuvre du bassin, ou seulement les abords ?
4. **Cuisine et salle de bains** : plomberie et électricité faites par Chaudrel ou sous-traitées ? Les
   meubles sont-ils fournis ?
5. **Histoire** : jalons réels depuis 2009 pour la page À propos.

## 8. Mise en œuvre (ordre proposé)

1. Données : `services.js` réorganisé en 3 univers et 6 pages métier ; redirections des anciennes adresses.
2. Navigation : panneau « Rénovations » à 3 colonnes, accordéon mobile, pied de page.
3. Modèles A et B, puis Rénovation complète, Méthode, À propos.
4. Photo annotée et filigranes : composants réutilisables.
5. Images : branchées au fur et à mesure de leur arrivée ; les sections sans image restent masquées.
6. Titres et descriptions pour Google, plan du site, données structurées par métier.
