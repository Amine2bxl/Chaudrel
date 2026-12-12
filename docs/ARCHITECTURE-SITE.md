# Architecture du site — proposition du 2026-12-12

Statut : **à valider**. Structure seulement, sans visuel. Base : `main` (2cfea4a).
DA retenue pour la passe visuelle suivante (D-031) : noir, gris foncé, brun, beige, doré ; bords très légèrement arrondis.

## 1. Règles

1. **La preuve avant la promesse.** Une vraie photo de chantier, en grand, avant tout argument.
2. **Une idée par écran.** Titre de 8 mots au plus, texte de 25 mots au plus, une seule action principale.
3. **Un seul appel principal**, partout le même : « Parler de votre projet » → `/devis`, avec la mention « Devis gratuit · réponse sous 48 h ». Appeler et WhatsApp restent des actions secondaires.
4. **Classer comme le client pense** : par partie de la maison (Intérieur · Enveloppe · Extérieur), pas en liste de corps de métier.
5. **Zéro invention.** Commune, année, durée, budget, avis : affichés seulement après validation de Chaudrel (`docs/VERIFICATION.md`).

Longueur maximale : accueil en 7 écrans sur ordinateur (1440 × 900) et 11 sur téléphone (390 × 844). Pages intérieures : 5 sections au plus.
Mots bannis sans preuve : « d'exception », « haut de gamme », « luxe », « sur mesure », « artisanal », « restauration ».

## 2. Arborescence

```
/                          Accueil
/realisations              Réalisations — filtres Intérieur · Enveloppe · Extérieur
/realisations/:slug        Fiche chantier
/services                  Savoir-faire — 3 domaines, 6 métiers
/services/:slug            Page métier
/materiaux                 Matériaux — par famille, matériaux réels uniquement (D-032)
/methode                   Méthode + zone d'intervention
/a-propos                  Notre histoire — fondateurs, engagements
/devis                     Parler de votre projet — formulaire en 4 étapes
/faq                       Questions, classées par thème
/legal/politique-mentions, /liens, /c/, 404 : inchangés
```

On garde les adresses actuelles et on change seulement les libellés : aucune redirection à créer.

**Navigation** (D-032) : Logo · Réalisations · Savoir-faire · Matériaux · Notre histoire · [Parler de votre projet]. Méthode est accessible depuis l'accueil, Savoir-faire, /devis, le menu mobile et le pied de page.
Sur téléphone : logo et bouton menu en haut ; le menu plein écran liste toutes les pages, l'appel, téléphone et WhatsApp.

**Barre d'onglets flottante sur téléphone**, comme la référence « Azure & Oak » : Accueil · Réalisations · Savoir-faire · Contact. « Contact » ouvre une feuille montante : projet, appeler Alberto ou Matteo, WhatsApp, e-mail. Elle remplace la MobileBar actuelle. Détail dans `docs/PROMPT-REFONTE.md`.

**Pied de page** :
- Chaudrel : adresse, TVA.
- Savoir-faire : les 6 métiers, par domaine.
- Explorer : Réalisations, Méthode, Notre histoire, FAQ.
- Contact : Alberto, Matteo, e-mail, WhatsApp, réseaux, fiche Google une fois créée.
- Mentions légales.

## 3. Classement des métiers (6 métiers, 3 domaines)

| Domaine | Métiers | Photos (dossiers fournis) |
|---|---|---|
| Intérieur | Rénovation complète · Finitions intérieures | interieurs, chantier |
| Enveloppe | Façade · Toiture | facade, toit, ouvertures |
| Extérieur | Aménagement extérieur · Piscine | terrasses, jardin, piscine |

- Les 6 métiers sont ceux du site historique (`src/data/services.js`).
- Les réalisations reprennent les mêmes domaines comme filtres. Le filtre « type de bien » (maison, appartement, commerce) n'apparaît qu'à partir de 2 chantiers par type.

## 4. Pages, section par section

### Accueil

| # | Section | Contenu | Image | Action |
|---|---|---|---|---|
| 1 | Ouverture (1 écran) | Le H1 contient un sur-titre « Rénovation complète · Bruxelles et Belgique », puis « Du premier plan à la dernière clé. ». Une ligne : « Maisons et appartements rénovés de A à Z, suivis en personne par les deux fondateurs. » | A : grande photo de chantier fini (16:10 sur ordinateur, 4:5 sur téléphone). B : petit encart, un vrai plan ou croquis (« le premier plan ») | Parler de votre projet · lien « Voir les réalisations » |
| 2 | Pourquoi Chaudrel (bande fine) | Depuis 2009 · Un seul interlocuteur · Devis gratuit et détaillé · Réponse sous 48 h | — | — |
| 3 | Réalisations | « Des chantiers, pas des promesses. » 3 chantiers : 1 grand, 2 moyens. Sur chaque carte : nom, puis « commune · domaine » | 3 photos | Toutes les réalisations |
| 4 | Savoir-faire | « Un interlocuteur, tous les corps de métier. » 3 cartes de domaine, 2 métiers en lien sur chacune | 3 photos | liens vers les métiers |
| 5 | Méthode | « Quatre étapes, zéro surprise. » Titre de l'étape + une phrase de 15 mots au plus | 1 photo de plans ou de chantier | Notre méthode |
| 6 | Matériaux | « Les matériaux, choisis avec vous. » 5 ou 6 vignettes réelles (parquet, carrelage, enduit, brique de parement, ardoise, zinc) ; défilement horizontal sur téléphone | 5–6 photos | — |
| 7 | Fondateurs | « Deux fondateurs. Un seul interlocuteur. » Alberto : chantier et technique. Matteo : dessin, matériaux, relation client. Leurs lignes directes | 1 photo des fondateurs sur chantier (à fournir) | Notre histoire |
| 8 | Avis | Masqué tant que les avis ne sont pas validés | — | — |
| 9 | Appel final | « Parlons de votre projet. » + « Gratuit · sans engagement · réponse sous 48 h » | — | Parler de votre projet · Appeler · WhatsApp |

Retirés de l'accueil :
- carte de Belgique, déplacée vers Méthode ;
- avant / après, déplacé vers la fiche chantier ;
- deuxième titre « Bienvenue chez vous. » (doublon de l'ouverture).

### Réalisations
1. Titre « Réalisations ».
2. Filtres : Tout · Intérieur · Enveloppe · Extérieur.
3. Grille au rythme 1 grand + 2 petits, répété. Sur chaque carte : photo, nom, commune · métiers. 9 chantiers, puis « Voir plus ».
4. Appel final.

### Fiche chantier
1. Photo d'ouverture en plein cadre.
2. Titre + ligne de faits : commune · type de bien · domaine · année (si validée). Jamais de durée ni de budget non validés.
3. Deux blocs de 40 mots au plus : « Le lieu » (point de départ, demande) et « Notre intervention » (postes réalisés).
4. Galerie de 4 à 10 photos : une large, puis deux côte à côte. Plans ou croquis du chantier s'il y en a. Avant / après à poignée s'il existe une vraie paire.
5. Métiers mobilisés (liens) · chantier suivant · appel « Un projet similaire ? Parlons-en. » → `/devis?metier=…`

### Savoir-faire
1. Titre « Savoir-faire ».
2. Les 3 domaines. Pour chacun : nom, une phrase, 2 cartes métier (photo, nom, une ligne).
3. Appel final.

### Page métier
1. Ouverture : photo, titre, une ligne, « Parler de votre projet de [métier] ».
2. Ce que nous prenons en charge : les groupes de postes en 2 ou 3 colonnes de listes courtes (données déjà présentes).
3. Matériaux du métier : 3 à 5 vignettes, s'il y a des photos réelles.
4. Réalisations liées (2 ou 3), masqué s'il n'y en a aucune.
5. Questions du métier (2 ou 3, en accordéon).
6. Autres métiers du même domaine · appel final.

### Méthode
1. Titre « Notre méthode ».
2. Les 4 étapes : numéro, titre, 2 phrases, « ce que vous recevez ». Exemple pour l'étape 2 : un devis poste par poste, avec fourniture et pose séparées. Une photo par étape : visite, plans, chantier, remise des clés.
3. Zone : carte de Belgique + « De Schaerbeek à toute la Belgique. »
4. 3 questions fréquentes + lien vers la FAQ.
5. Appel final.

### Notre histoire
1. Titre « Depuis 2009. »
2. Récit en 3 paragraphes de 50 mots au plus :
   - les finitions intérieures, métier d'origine ;
   - les rénovations complètes, l'enveloppe et les extérieurs aujourd'hui ;
   - toute la Belgique depuis Schaerbeek.
   Aucun jalon non validé.
3. Les fondateurs : 2 portraits (à fournir), rôle, ligne directe.
4. Nos engagements : un seul interlocuteur · un devis poste par poste · tous les corps de métier coordonnés · un chantier terminé « quand vous le dites ».
5. Informations : siège, TVA, assurance RC (à confirmer).
6. Appel final.

### Parler de votre projet (/devis)
- Formulaire en 4 étapes avec barre de progression. Les champs actuels sont conservés, seulement regroupés.
  1. Votre projet : métiers, type de bien, surface.
  2. Lieu et calendrier.
  3. Budget (facultatif) et situation.
  4. Coordonnées, photos ou plans.
- Colonne « Et ensuite ? » : réponse sous 48 h → visite gratuite → devis détaillé. Lignes directes et WhatsApp. Sur téléphone, cette colonne est repliée.
- Confirmation : récapitulatif de la demande + prochaine étape.
- `?metier=` présélectionne le métier. C'est un simple pré-remplissage, pas le bloc retiré par D-013.

### FAQ
Trois thèmes : Devis et budget · Chantier · Métiers et zone. Les 8 questions générales et les questions par métier existent déjà.

## 5. Emplacements d'images (dossiers fournis)

- **plans, croquis, maquettes-3d** : encart de l'ouverture, étape 2 de la Méthode, fiches chantier.
- **chantier** : Méthode, Notre histoire.
- **materiaux** : Matériaux (accueil et pages métier).
- **vues-aeriennes** : ouverture de remplacement, zone d'intervention.
- **divers** : réserve.

Pour chaque photo, indiquer sa provenance : vrai chantier Chaudrel, banque d'images ou IA. Seuls les vrais chantiers vont dans Réalisations ; le reste ne sert que d'ambiance, jamais légendé comme une réalisation (D-007).

## 6. Écarts avec la maquette de référence

- **« Restauration & rénovation d'exception »** : Chaudrel ne revendique pas la restauration, et « d'exception » est une promesse vide. Fautes aussi : Restauratien, esception, Belgiqua, Pièces de vio.
- **« Conception & Plan d'Architecte »** : le titre d'architecte est protégé en Belgique (loi du 20 février 1939), qui encadre aussi l'incompatibilité avec l'activité d'entrepreneur. Formulation proposée : « Plans et conception », avec un architecte partenaire quand un permis est requis. À faire valider.
- **« Cuisine & Salles de bains », « Chêne & Pierre bleue », travertin, laiton** : ni métiers ni matériaux validés pour l'instant.
- **« Matières » en entrée de menu** : retenu (D-032), puisque le client fournit des photos et des textes de matériaux. Page /materiaux, uniquement avec des matériaux réels.

## 7. Questions ouvertes (bloquantes pour le contenu)

1. **Métiers.** Faut-il ajouter « Cuisines et salles de bain » (dans Intérieur) et « Châssis » (dans Enveloppe) ? Chaudrel les réalise-t-il lui-même ?
2. **Conception.** Qui dessine les plans, croquis et maquettes 3D ? Matteo, en interne ? Si oui, « Plans et conception » devient une vraie étape, sans le mot « architecte ».
3. **Réalisations.** Pour chaque chantier : commune, type de bien, année, accord du client pour publier les photos.

Sources (loi de 1939) :
- [Loi du 20 février 1939 sur la protection du titre et de la profession d'architecte — Ordre des architectes](https://ordredesarchitectes.be/files/documents/Loi-du-20-fevrier-1939-sur-la-protection-du-titre-et-de-la-profession-darchitecte.pdf)
- [Mémoire ULiège sur l'indépendance, l'incompatibilité et le monopole de l'architecte](https://matheo.uliege.be/bitstream/2268.2/11994/5/TFE%20-%20Charlotte%20BARRAS.pdf)
