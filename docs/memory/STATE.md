# STATE

## Objectif
Site Chaudrel (DA beige tirée du logo et des références client, photos et visuels d'ambiance), plus kit de marque dans `marque/` (carte de visite, t-shirts, fiche Google, documents).

## État actuel
- `main` = refonte (PR #3, #4). Ancien site figé : branche `archive/site-v2-avant-refonte` + PR #5 (draft, retour arrière seulement). Tags refusés par le proxy Git.
- Logo vectorisé : `marque/logo/*.svg`, monogramme dans `src/components/ui/Logo.jsx`.
- PR #6 : `marque/` + `studio/` (modèle réutilisable), coffret (certificat PDF + page `/c/#id.clé` chiffrée ; fiches clients hors Git).
- PR #11 (branche `claude/confident-mendel-r3jx09`, draft) : finitions UI (Satoshi partout, D-017) puis **univers beige** (D-019) : fond dégradé continu, rayons 6/14 px, hero photo plein cadre + faits, planche « Les matières de nos métiers », grille symétrique, bandeaux photo des pages intérieures.
- Images IA : emplacements dans `src/data/visuals.js`, consignes Grok / Gemini dans `docs/VISUELS-IA.md` (D-020, ambiance seulement). Bibliothèque de 91 prompts en plus (MAT, SCN, INT, ESP, CHA, PLN en gris, IMP, FON) : `docs/PROMPTS-VISUELS.md`. Liste ordonnée des 57 images à générer pour l'arborescence : `docs/IMAGES-A-GENERER.md` (générées par le client, pas encore reçues) ; série 2, extérieur devant (drone, façades, chantier, 3D, 44 prompts Gemini) : `docs/IMAGES-SERIE-2.md` ; série 3 (15 visuels ORG, brief de DA pour Gemini, 12 maquettes WEB) : `docs/IMAGES-SERIE-3.md`. Série 4, séries structurées (couches, étapes même cadrage, revêtements, gestes, confiance, vignettes 3D, agencement ; 51 prompts) : `docs/IMAGES-SERIE-4.md`. Idées originales non codées : `docs/IDEES-SITE.md`. Vidéo « visite guidée » des vignettes 3D (prompts Grok, montage HyperFrames par Claude) : `docs/VIDEO-VIGNETTES.md`. Le client a sa DA Gemini et d'autres photos : séance de remue-méninges avec lui avant de coder. Planche provisoire : textures Poly Haven CC0. `INTERIOR` vide → bande d'intérieur masquée.
- Arborescence proposée (client) : 3 univers (extérieur : terrasse, piscine, façade ; intérieur : cuisine, salle de bains et WC, pièces de vie ; complète), 2 modèles de page, images par page : `docs/ARBORESCENCE.md`. Pas encore codée.
- Système documenté : `DESIGN.md` (univers beige), `.impeccable/design.json`, brief `.impeccable/surfaces/src-pages-home-jsx.md` (contrat de direction du 2026-12-12).

## Décisions clés
- D-002 : réécriture libre, zéro invention. D-003 : cible = propriétaires, rénovations complètes.
- D-007 : photo d'ambiance (stock) jamais légendée comme chantier.
- D-008 : perf d'abord — défilement natif, animations CSS/WAAPI, rien à l'arrêt.
- D-013 : corps du site = carte de verre (`Panel` + `Row` + `GroupLabel`) ; titres seuls ; même bandeau de fin.
- D-014 : `marque/` (client) + `studio/` (générique) ; site à la racine.
- D-015 : remerciement privé = statique chiffré, clé dans le QR.
- D-016 : domaine principal chaudrelrenovation.be.
- D-017 : Satoshi téléchargée au build (licence : pas dans le dépôt public).
- D-018 : filets au lieu de boîtes, ombres seulement sur ce qui flotte (rayon 2 px remplacé par D-019).
- D-019 : univers beige — fond continu sans blocs, or seul accent, rayons 6/14 px, symétrie, photos fondues (remplace D-009 et l'animation de porte de D-004).
- D-020 : images IA = ambiance seulement, jamais une réalisation ; mention IA au pied de page dès la première en ligne.

## Prochaines étapes
1. Recevoir les images Grok / Gemini (ordre et codes : `docs/IMAGES-A-GENERER.md`) → recadrer, WebP, brancher dans `visuals.js`, ajouter la mention IA au pied de page.
2. Faire relire la PR #11 au client, puis fusionner.
3. Recevoir de vraies paires avant/après (même point de vue) → `beforeAfter` dans projects.js.
4. Carte de visite : PDF impression avec fonds perdus ; scanner le QR doré avec plusieurs téléphones.
5. Domaine chaudrelrenovation.be relié à Vercel + boîte info@ AVANT de fusionner la PR #6.
6. T-shirt photo : Higgsfield à 0 crédit ; t-shirt vierge dans Grok ou Gemini, puis le vrai logo.
7. `avisGoogle` dans `marque/marque.json` dès que la fiche existe ; valider le contenu du coffret.

## Questions ouvertes
- Toiture et châssis/portes absents de la nouvelle liste client (NACE = couverture, réalisations réelles) : garder ? Voir `docs/ARBORESCENCE.md` §7.
- Points 1 à 8 du brief initial du hero : toujours non reçus (hero refait d'après les références du 2026-12-12).
- Fichier vectoriel natif du logo chez le graphiste ?
- Horaires réels, avis Google, chiffres validés (voir docs/VERIFICATION.md).
- DA proposée par Gemini (série 3, partie B) : si elle diffère de D-019, nouvelle décision à acter avant de coder.
- Mention IA au pied de page : à faire valider (obligation de transparence non vérifiée juridiquement).
