# DESIGN_DECISIONS — Refonte intégrale (novembre 2026)

Décisions de design prises pour exécuter le brief de refonte. Les décisions de projet numérotées
(`D-0xx`) vivent dans `docs/memory/DECISIONS.md` ; celles-ci sont référencées `DD-xx`.

> **D-030 (2026-11-28) : la PR #7 est la référence visuelle, la PR #8 apporte le produit.** La direction
> ci-dessous (monographie sans verre) a été écartée par le client. Le système en vigueur est celui de
> `DESIGN.md` (identité PR #7 : nuit chaude, bronze, Prata, verre, intro de la porte). DD-02, DD-03, DD-04,
> DD-06 et DD-08 sont remplacées par DD-13 à DD-17 ; DD-01, DD-05, DD-07, DD-09, DD-10, DD-12 restent valables,
> DD-11 est précisée par DD-17.

## Direction (historique, remplacée par D-030)

**Thèse.** Le site se lit comme la monographie d'un bureau qui construit : de vraies photos de chantiers
posées sur une grille stricte, légendées sobrement, des filets fins comme des traits de plan, et une maquette
de maison dessinée en 3D qui sert d'outil de découverte. Il refuse les deux réflexes de la catégorie : la
grande photo de stock avec titre et trois boutons, et l'empilement de cartes de verre façon logiciel.

**Matières.** Celles du logo (D-006) : nuit chaude dominante (choix client, D-009), papier crème en champs
alternés, bronze de la porte pour l'action et ce qui s'allume. Prata pour les titres, Albert Sans pour le
reste, Marcellus pour le mot CHAUDREL.

## Décisions

| # | Décision | Raison | Remplace |
|---|---|---|---|
| DD-01 | Palette, typographies et logo conservés | Imposés par le logo et les choix client ; le brief demande un système cohérent, pas une autre marque | — |
| DD-02 | Plus de carte de verre comme structure de section ; le verre ne reste que là où un élément flotte au-dessus du contenu (barre de navigation au défilement) | Brief : éviter cartes omniprésentes, glassmorphism artificiel, bordures excessives | D-013 |
| DD-03 | Alternance de champs nuit et papier crème ; rythme vertical unique (section / bloc / groupe) | Brief : alternance de surfaces et de respirations, compositions non répétitives | — |
| DD-04 | Hero = vraie photo de chantier (`maison-brique`), composition éditoriale photo / texte ; l'intro de la porte du logo est retirée | Brief (décision validée) : grande photographie réelle, message concret, CTA visible | D-019 (porte), D-023, D-024, D-025 (faits sur la photo) |
| DD-05 | Une seule maquette 3D (`House3D`, CSS) pour trois usages : découverte interactive sur /services, vue cadrée sur chaque page métier, parties traitées sur chaque fiche chantier ; aperçu tournant dans l'index des métiers de l'accueil | La 3D devient un outil, pas un décor ; elle remplace aussi les photos manquantes (piscine, intérieur) sans rien inventer | D-020, D-021, D-022 (partiellement) |
| DD-06 | Photos à angles quasi vifs (4 px), cadres à ratio fixe, `object-position` par photo, légende factuelle sous l'image | Langage architectural ; pas de déformation, pas de saut de mise en page | — |
| DD-07 | Boutons à plat (D-018) : bronze sombre plein pour l'action principale, voile clair pour la secondaire ; pilule | Choix client conservé | — |
| DD-08 | Mouvement : apparition au défilement en CSS (transform/opacity), dévoilement de la photo du hero au chargement, caméra de la maquette ; Motion et Lenis retirés | Brief : performance, pas d'animation inutile ; D-008 | D-005 |
| DD-09 | Photos manquantes : `PhotoSlot`, dessin d'architecte au trait étiqueté « Photo à venir », masqué par `PENDING.showPlaceholders = false` | Brief : placeholder identifiable, rien d'inventé | — |
| DD-10 | Pas de sur-titre au-dessus des titres ; numéros seulement quand la séquence informe (étapes de la méthode, du devis) | Hiérarchie portée par le titre | — |
| DD-11 | Fenêtre de contact gardée pour l'accès rapide mobile (deux numéros + WhatsApp), en `<dialog>` natif ; page /contact créée | Le choix entre deux interlocuteurs justifie une feuille ; la page sert le référencement et l'accès direct | — |
| DD-12 | Architecture prête pour le néerlandais et l'anglais : textes dans `src/data`, `inLanguage` et `hreflang` produits par `src/lib/seo.js` ; futures routes préfixées `/nl/`, `/en/` | Brief : lancement en français, architecture compatible | — |
| DD-13 | Verre partout comme dans la PR #7 : chaque section = titre Prata seul + carte de verre (`Panel`), rangées `Row` / `Chip` / `GroupLabel` à l'intérieur ; verre flouté seulement au-dessus d'un contenu (navigation, carte du hero, fenêtre de contact) | D-030 : identité PR #7 | DD-02 |
| DD-14 | Un seul fond de page (nuit chaude), champs profonds pour l'en-tête de page et le pied ; plus d'alternance papier | PR #7 | DD-03 |
| DD-15 | Hero = intro de la porte du logo (PR #7), photo réelle derrière la porte (`HERO_PHOTO`) | D-030 + brief (pas de stock) | DD-04 |
| DD-16 | Rayons PR #7 : contrôles en pilule, photos 20–24 px, cartes 28 px, champs 18 px | PR #7 | DD-06 |
| DD-17 | Mouvement PR #7 : Motion (navigation, menu, fenêtre de contact), porte en WAAPI sur `ViewTimeline`, entrées CSS, `reducedMotion="user"` ; fenêtre de contact = `role="dialog"` Motion (plus `<dialog>`), agrandissement photo reste un `<dialog>` natif | PR #7 | DD-08, DD-11 (forme) |
