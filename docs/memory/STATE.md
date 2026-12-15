# STATE

## Objectif
Refonte complète depuis `main` sur la branche `claude/awesome-cannon-ekxvqv` (PR #13, draft), selon `docs/PROMPT-REFONTE.md`, `docs/PLAN-REFONTE.md` et les demandes du client. Jamais fusionnée dans `main` par Claude. « Le but n'est pas d'être joli, c'est d'être cru. »
2026-12-15 : phases 1 (D-047), 2 (D-048), 3 (D-049), 4 (D-050) et 5 (D-051 : le nom seul, bulles sur les photos, hero clair, images du client) faites. Suite : choix du client entre hero salon et hero villa.

## État actuel
- Lots 0 à 5 faits : plan, photos, jetons, navigation, accueil, réalisations, fiches, 9 pages métier, matériaux, méthode, notre entreprise, FAQ en 3 thèmes, devis en 4 étapes sur photos.
- Couleurs (D-050) : page #1A1410, carte #2A211A, bandes `umber` #3A2E24, crème #EEE4D7, bronze brossé sombre à libellé #FFF8EE. Corps 16 px / 380, H1 30–48 px.
- Accueil : hero de porte (salon clair, 4 repères de métiers, carte courte), 4 badges « pourquoi nous », métiers (panneaux, nom seul), réalisations, mur 3D (noms seuls, lueurs arrière, pastilles à vignette), méthode en cartes photo, carte de Belgique, Matteo, appel final.
- Cartes (D-051) : photo sans voile, nom seul dans une bulle de verre `.card-label`. Titres de chantier = noms de métier.
- Pages métier : galerie « Inspirations » (ambiances) sur 6 métiers ; images du client intégrées (`chantier-echafaudage`, `charpente-toiture`, `toits-bruxelles`, `margelle-piscine`, `plafonnage-chantier`).
- Matériaux : 11 échantillons Blender sous le pointeur, filtres en pastilles, `#famille` dans l'adresse.
- Contrôle (2026-12-15, phase 5) : build 25 pages ; aucun débordement à 390 sur 11 pages ; mur souris + toucher ; liens du hero touchés au bon endroit ; `impeccable detect` 0 ; Lighthouse mobile accueil 95/100/100/100 (aperçu local).
- Bloquant SEO hors code : chaudrelrenovation.be sert encore l'ANCIEN site → relier le domaine au projet Vercel.
- Aperçu Vercel derrière SSO (302) : non contrôlé. Vrais appareils, Safari, Firefox : non testés.
- Ancien `main` figé : branche `archive/site-v2-avant-refonte` et PR #5 (draft).
- Coffret `/c/`, `/liens`, `/api/lead` et sa chaîne de repli, CSP, polices, redirections, titres SEO : inchangés.

## Décisions clés
- D-002 : réécriture libre, zéro invention. D-003 : cible = propriétaires, rénovations complètes.
- D-008 : perf d'abord — défilement natif, CSS/WAAPI, rien à l'arrêt.
- D-014 : `marque/` (client) + `studio/` (modèle) ; site à la racine.
- D-015 : page de remerciement privée chiffrée, clé dans le fragment du QR.
- D-016 : domaine principal chaudrelrenovation.be.
- D-033 : images IA et rendus 3D jamais présentés comme un chantier (hors Réalisations).
- D-034 (amendée) : `salon-moulures.webp` derrière la porte du hero (villa `hero.webp` en comparaison).
- D-035 : neuf métiers en trois domaines. D-036 : Matteo dessine plans et croquis ; jamais « architecte ».
- D-038 : menu et feuille Contact en `<dialog>` natif + CSS.
- D-039 : une vraie photo de chantier passe avant une image IA dès qu'elle montre le métier.
- D-040 : chaque chantier nomme ses métiers. D-041 : pages métier depuis les données.
- D-043 : Matteo seul interlocuteur affiché. D-044 : FAQ en trois thèmes. D-045 : devis en 4 étapes.
- D-046 : images IA agrandies (Real-ESRGAN, local), vraies photos intactes.
- D-047 : cadre 1320 px, barre et panneaux de la PR 9. D-048 : en-têtes courts, une convention de page.
- D-049 : sombre doré partout (valeurs remplacées par D-050).
- D-050 : brun nuancé, 3D Blender (mur, matériaux), pastilles au lieu des filets, mobile compact.
- D-051 : le nom seul (pas de phrase qui justifie), bulles de verre sur les photos, badges, hero clair, galeries « Inspirations ».

## Prochaines étapes
1. Choix du client : hero salon (en place) ou villa ; puis vraie photo de chantier pour le hero quand elle existe.
2. Lot 6 : SEO (titres ≤ 60, descriptions 120–155, JSON-LD depuis services.js), a11y, revue finale, code mort (`Panel`, `Media`, `Label`) ; LCP de /materiaux.
3. Éventuellement : textes courts de la page Matériaux (ligne sous chaque échantillon) et lignes de domaine de /services, si le client veut aller plus loin dans « le nom seul ».
4. Hors code : relier le domaine à Vercel ; vraies photos en pleine résolution ; portrait de Matteo ; fiche Google ; photos réelles des matériaux posés.

## Questions ouvertes
- Les 5 nouvelles images (échafaudage, charpente, toits, margelle, plafonnage) : IA ou vrais chantiers Chaudrel ? Traitées en ambiances tant que non confirmé.
- Communes, années et accord des clients pour chaque chantier publié.
- Matériaux et partenaires réellement utilisés ; postes exacts des métiers Cuisines, Salles de bain, Châssis et portes.
- Horaires réels, avis Google, RC professionnelle, chiffres validés (voir docs/VERIFICATION.md).
- WhatsApp sur le numéro de Matteo ? Adresse de repli du devis (`QUOTE_FALLBACK_EMAIL` = adresse de test).
- Dossiers locaux du client et outils de son PC (Open Code, Gemini, Vibe) : injoignables tant qu'aucun dossier n'est partagé via Claude desktop > Réglages > Claude Code > Remote Control.
- `testimonials.js` (masqué) cite encore Alberto ; `PRODUCT.md` parle encore de deux fondateurs : à revoir.
