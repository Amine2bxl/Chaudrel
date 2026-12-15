# STATE

## Objectif
Refonte complète depuis `main` sur la branche `claude/awesome-cannon-ekxvqv` (PR #13, draft), selon `docs/PROMPT-REFONTE.md`, `docs/PLAN-REFONTE.md` et les demandes du client. Jamais fusionnée dans `main` par Claude. « Le but n'est pas d'être joli, c'est d'être cru. »
2026-12-15 : phases 1 (D-047), 2 (D-048), 3 (D-049) et 4 (D-050 : brun nuancé, mur et matériaux en 3D Blender, plus de listes à filets, mobile compact) faites. Suite : retour du client.

## État actuel
- Lots 0 à 5 faits : plan, photos, jetons, navigation, accueil, réalisations, fiches, 9 pages métier, matériaux, méthode, notre entreprise, FAQ en 3 thèmes, devis en 4 étapes sur photos.
- Couleurs (D-050) : page #1A1410, carte #2A211A, bandes `umber` #3A2E24, crème #EEE4D7, bronze brossé sombre à libellé blanc cassé #FFF8EE. Corps 16 px / 380, H1 30–48 px.
- Accueil : hero de porte, faits, métiers (panneaux PR 9 ; rangée défilante sur téléphone), réalisations, mur 3D « Un mur, couche par couche. » (5 couches Blender qui se soulèvent, infobulle, clic), méthode (bande umber), carte de Belgique interactive, Matteo, appel final.
- Matériaux : 11 échantillons Blender qui tournent sous le pointeur (`public/photos/mat3d/`), filtres en pastilles, `#famille` dans l'adresse.
- Motifs (D-050) : pastilles (`Pills`, `.chip`) et cartes douces à la place des listes à filets et des flèches ; légendes posées sur les photos ; deux cartes par rangée sur téléphone ; pied de page compact.
- Contrôle (2026-12-15) : build 25 pages, sitemap 24 URL ; aucun débordement à 390 sur 12 pages ; mur et matériaux testés souris + toucher ; `impeccable detect` 0 ; Lighthouse mobile (aperçu local) accueil 96/100/100/100, matériaux 94/100/100/100.
- Bloquant SEO hors code : chaudrelrenovation.be sert encore l'ANCIEN site → relier le domaine au projet Vercel.
- Aperçu Vercel derrière SSO (302) : non contrôlé. Vrais appareils : non testés.
- Ancien `main` figé : branche `archive/site-v2-avant-refonte` et PR #5 (draft).
- Coffret `/c/`, `/liens`, `/api/lead` et sa chaîne de repli, CSP, polices, redirections, titres SEO : inchangés.

## Décisions clés
- D-002 : réécriture libre, zéro invention. D-003 : cible = propriétaires, rénovations complètes.
- D-008 : perf d'abord — défilement natif, CSS/WAAPI, rien à l'arrêt.
- D-014 : `marque/` (client) + `studio/` (modèle) ; site à la racine.
- D-015 : page de remerciement privée chiffrée, clé dans le fragment du QR.
- D-016 : domaine principal chaudrelrenovation.be.
- D-033 : images IA et rendus 3D jamais présentés comme un chantier (hors Réalisations).
- D-034 (amendée) : `salon-moulures.webp` derrière la porte du hero.
- D-035 : neuf métiers en trois domaines. D-036 : Matteo dessine plans et croquis ; jamais « architecte ».
- D-038 : menu et feuille Contact en `<dialog>` natif + CSS.
- D-039 : une vraie photo de chantier passe avant une image IA dès qu'elle montre le métier.
- D-040 : chaque chantier nomme ses métiers. D-041 : pages métier depuis les données.
- D-043 : Matteo seul interlocuteur affiché. D-044 : FAQ en trois thèmes. D-045 : devis en 4 étapes.
- D-046 : images IA agrandies (Real-ESRGAN, local), vraies photos intactes.
- D-047 : cadre 1320 px, barre et panneaux de la PR 9. D-048 : en-têtes courts, une convention de page.
- D-049 : sombre doré partout (valeurs remplacées par D-050).
- D-050 : brun nuancé, 3D Blender (mur, matériaux), pastilles au lieu des filets, mobile compact.

## Prochaines étapes
1. Retour du client sur la phase 4 (captures ou aperçu).
2. Lot 6 : SEO (titres ≤ 60, descriptions 120–155, JSON-LD depuis services.js), a11y, revue finale, code mort (`Panel`, `Media`, `Label`) ; LCP de /materiaux (première rangée en chargement prioritaire).
3. Hors code : relier le domaine à Vercel ; vraies photos en pleine résolution ; portrait de Matteo ; fiche Google ; photos réelles des matériaux posés.

## Questions ouvertes
- Communes, années et accord des clients pour chaque chantier publié.
- Matériaux et partenaires réellement utilisés ; postes exacts des métiers Cuisines, Salles de bain, Châssis et portes.
- Horaires réels, avis Google, RC professionnelle, chiffres validés (voir docs/VERIFICATION.md).
- WhatsApp sur le numéro de Matteo ? Adresse de repli du devis (`QUOTE_FALLBACK_EMAIL` = adresse de test).
- Dossiers locaux du client (structures 3D, images) et outils de son PC (Open Code, Gemini, Vibe) : injoignables tant qu'aucun dossier n'est partagé via Claude desktop > Réglages > Claude Code > Remote Control.
- `testimonials.js` (masqué) cite encore Alberto ; `PRODUCT.md` parle encore de deux fondateurs : à revoir.
