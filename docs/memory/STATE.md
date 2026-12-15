# STATE

## Objectif
Refonte complète depuis `main` sur la branche `claude/awesome-cannon-ekxvqv` (PR #13, draft), selon `docs/PROMPT-REFONTE.md`, `docs/PLAN-REFONTE.md` et les demandes du client. Jamais fusionnée dans `main` par Claude. « Le but n'est pas d'être joli, c'est d'être cru. »
2026-12-15 : phases 1 (D-047), 2 (D-048), 3 (D-049), 4 (D-050), 5 (D-051) et 6 (D-052 : polices rares, rectangles plats, pages sans filtre, méthode sur l'accueil, halo et grain) faites. Suite : retours du client sur la phase 6, choix du hero.

## État actuel
- Lots 0 à 5 faits : plan, photos, jetons, navigation, accueil, réalisations, fiches, 9 pages métier, matériaux, méthode, notre entreprise, FAQ en 3 thèmes, devis en 4 étapes sur photos.
- Couleurs (D-050) : page #1A1410, carte #2A211A, bandes `umber` #3A2E24, crème #EEE4D7, bronze brossé à libellé #FFF8EE. Corps 16 px / 400.
- Polices (D-052) : Gloock (titres), Familjen Grotesk (texte), Castoro Titling (capitales, intertitres `.t-sub`). `marque/`, `studio/`, `/c/` gardent Prata / Albert Sans.
- Formes (D-052) : filtres, choix et étiquettes en rectangles plats 6 px (`--r-tag`), plus aucune pastille arrondie.
- En-têtes de page : le titre seul (aucune phrase dessous). /services et /realisations : pas de filtre, un intertitre par domaine avec ancre.
- Accueil : hero de porte (salon), 4 badges, métiers (panneaux), réalisations, mur 3D, méthode complète (`MethodSteps` + trois questions, `#methode`), carte (Bruxelles + 10 provinces une à une), Matteo, appel final centré sous un halo.
- Notre entreprise : phrase de fondation + paragraphe d'histoire (faits validés seulement), trois photos du récit, « Pourquoi nous confier la maison » avec photo et badges.
- Contact : entrées de /liens, fond flou. Barre : devis 38 px + carré téléphone.
- Lumière : halo du haut à cœur doré, lampe sous l'appel final, halo autour du siège sur la carte ; grain `grain-fin.webp` sous tous les fonds.
- Contrôle (2026-12-15, phase 6) : build 25 pages ; aucun débordement à 390 sur 12 pages ; mur, menus, hero, feuille Contact, carte, ancre méthode OK ; `impeccable detect` 0 ; Lighthouse mobile accueil 95/100/100/100 (aperçu local).
- Bloquant SEO hors code : chaudrelrenovation.be sert encore l'ANCIEN site → relier le domaine au projet Vercel.
- Aperçu Vercel derrière SSO (302) : non contrôlé. Vrais appareils, Safari, Firefox : non testés.
- Ancien `main` figé : branche `archive/site-v2-avant-refonte` et PR #5 (draft).
- Coffret `/c/`, `/liens`, `/api/lead` et sa chaîne de repli, CSP, redirections, titres SEO : inchangés. /methode toujours servie (anciens liens).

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
- D-043 : Matteo seul interlocuteur affiché. D-044 : FAQ en trois thèmes. D-045 : devis en 4 étapes.
- D-046 : images IA agrandies (Real-ESRGAN, local), vraies photos intactes.
- D-047 : cadre 1320 px, barre et panneaux de la PR 9. D-048 : en-têtes courts, une convention de page.
- D-050 : brun nuancé, 3D Blender (mur, matériaux), mobile compact (pastilles et polices remplacées par D-052).
- D-051 : le nom seul, bulles de verre sur les photos, badges, hero clair, galeries « Inspirations ».
- D-052 : polices rares, rectangles plats, titre de page seul, pages sans filtre, méthode sur l'accueil, Contact = /liens, halo et grain.

## Prochaines étapes
1. Retours du client sur la phase 6 ; choix du hero salon ou villa ; vraie photo de chantier pour le hero.
2. Carte : vraies communes si le client fournit la liste des communes desservies (validée).
3. Lot 6 : SEO (titres ≤ 60, descriptions 120–155, JSON-LD depuis services.js), a11y, revue finale, code mort (`Panel`, `Media`, `Label`, variante `image` de `PageHero`) ; LCP de /materiaux ; décider du sort de /methode (redirection vers `/#methode` ?).
4. Hors code : relier le domaine à Vercel ; vraies photos en pleine résolution ; portrait de Matteo ; fiche Google ; photos réelles des matériaux posés.

## Questions ouvertes
- Les 5 images de la phase 5 (échafaudage, charpente, toits, margelle, plafonnage) : IA ou vrais chantiers Chaudrel ? Traitées en ambiances.
- Communes desservies, années et accord des clients pour chaque chantier publié.
- Matériaux et partenaires réellement utilisés ; postes exacts des métiers Cuisines, Salles de bain, Châssis et portes.
- Horaires réels, avis Google, RC professionnelle, chiffres validés (voir docs/VERIFICATION.md).
- WhatsApp sur le numéro de Matteo ? Adresse de repli du devis (`QUOTE_FALLBACK_EMAIL` = adresse de test).
- Dossiers locaux du client et outils de son PC : injoignables tant qu'aucun dossier n'est partagé (Claude desktop > Réglages > Claude Code > Remote Control).
- `testimonials.js` (masqué) cite encore Alberto ; `PRODUCT.md` parle encore de deux fondateurs : à revoir.
