# STATE

## Objectif
Livrer le site Chaudrel refait de A à Z (structure de la refonte, DA d'origine éclaircie : sombre et clair alternés, or, Prata, vrai verre dépoli, porte animée ; devis instantané, reels de chantier, réseaux) ; kit de marque dans `marque/`, modèle réutilisable dans `studio/`.

## État actuel
- 2026-12-08 : refonte complète sur la branche `claude/nifty-cori-luil5q` (PR draft vers `main`). Audit et solutions : `docs/AUDIT-REFONTE.md` ; système : `DESIGN.md` + `.impeccable/design.json`.
- 2026-12-08 (D-020) : habillage d'origine remis (palette, polices, verre + reflet, hero porte, animations).
- 2026-12-08 (D-021) : Matteo seul contact (Alberto retiré du site) ; palette `--sw-*` + tons crème/beige/blanc ; actions or #8E6A2C libellé blanc ; pied de page d'une ligne.
- 2026-12-09 (D-022) : sombres relevés d'un cran ; CTA rectangles 10 px ; vrai verre sans lueur au pointeur ; zéro flèche ; réseaux en liens texte ; métiers en panneaux extensibles (`TradesPanels`) ; méthode sur photo (`PhotoSection`) ; textes coupés. Essai racine claire refusé, en `git stash`.
- 2026-12-09 (D-023) : Material UI sur tout le site (boutons, champs et choix du devis, filtres, menu `Drawer`, `Dialog`, FAQ `Accordion`), thème `src/lib/mui.jsx` sur les rôles CSS, CSS Emotion extraite au pré-rendu, morceau `mui` à part (+65 Ko gz).
- Accueil : hero porte, reels 9:16 (photos en attendant les vidéos, `src/data/reels.js`), métiers en panneaux, histoire, méthode sur photo, devise + carte de Belgique, appel final `ProjectStart` (commun à toutes les pages).
- Devis `/devis` : 7 écrans, tuiles photo, code postal → province, récapitulatif vivant, brouillon local, repli WhatsApp/appel/e-mail. `?projet=slug` présélectionne.
- Vérifié (2026-12-09, après MUI) : build 21 pages, `quote.test.mjs`, 9 pages à 1440/1024/390/320 sans débordement ni erreur console, menu (croix, Échap, focus rendu), fenêtre de contact, FAQ, filtres, parcours devis complet à 1440 et 390.
- `main` = site « porte » (PR #6 fusionnée). Ancien site v2 : branche `archive/site-v2-avant-refonte`.
- Coffret : certificat PDF + page `/c/#id.clé` chiffrée (AES-GCM) ; fiches clients hors Git.

## Décisions clés
- D-002 : réécriture libre, zéro invention.
- D-003 : cible = propriétaires, rénovations complètes.
- D-008 : perf d'abord — défilement natif, animations CSS, Motion seulement pour menus/dialogue/pastille nav.
- D-014 : `marque/` (client) + `studio/` (modèle) ; site à la racine.
- D-015 : page de remerciement privée chiffrée, clé dans le fragment du QR.
- D-016 : domaine principal chaudrelrenovation.be.
- D-017 : structure « carnet de chantier » (moins de cases, reels, index métiers, appel final) ; habillage remplacé par D-020.
- D-020 : DA d'origine (sombre #231E1A, bronze, Prata + Albert Sans, verre, porte) sur cette structure.
- D-018 : photos Unsplash marquées `stock: true`, jamais légendées chantier (hero porte : photo d'ambiance, D-007).
- D-019 : devis 7 étapes, une question par écran, description facultative.
- D-021 : Matteo seul contact ; sections alternées sombre/clair ; or CTA libellé blanc ; réseaux visibles ; pied de page fin.
- D-022 : sombres éclaircis, CTA rectangles, vrai verre, zéro flèche, métiers en panneaux extensibles.
- D-023 : Material UI partout, habillé par les jetons (pas de ripple ni de look Material) ; recette Tailwind v3 de MUI non appliquée.

## Prochaines étapes
1. Relire la PR de refonte avec le client, puis fusionner dans `main` ; vérifier la production.
2. Recevoir du client : vidéos de chantier 9:16 (MP4 H.264 720×1280, muettes, < 4 Mo) → `public/videos/` + champ `video` de `reels.js` ; photos intérieures réelles ; portrait de Matteo (TODO dans `About.jsx`) ; vraies paires avant/après → `beforeAfter` de `projects.js`.
3. Remplacer les photos `stock: true` (chantier-interieur, interieur-cuisine, piscine-jardin).
4. `QUOTE_FALLBACK_EMAIL` (Quote.jsx) : adresse provisoire, passer à info@chaudrelrenovation.be quand la boîte existe.
5. Domaine chaudrelrenovation.be : relier à Vercel, créer info@ AVANT la mise en production.
6. Carte de visite : scanner le QR doré avec plusieurs téléphones avant impression ; PDF avec fonds perdus.
7. Renseigner `avisGoogle` (`marque/marque.json`) quand la fiche Google existe.
8. Confirmer que le +32 493 97 25 17 porte WhatsApp ; décider du sort du kit `marque/` d'Alberto et de l'avis client qui le cite (`testimonials.js`).

## Questions ouvertes
- Fichier vectoriel natif du logo chez le graphiste ?
- Horaires réels, avis Google, chiffres, primes/TVA 6 % (voir `docs/VERIFICATION.md`) : rien affiché tant que non validé.
