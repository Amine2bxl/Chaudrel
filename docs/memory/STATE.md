# STATE

## Objectif
Refonte complète depuis `main` sur la branche `claude/awesome-cannon-ekxvqv` (PR #13, draft), selon `docs/PROMPT-REFONTE.md`, `docs/PLAN-REFONTE.md` et les demandes du client. Jamais fusionnée dans `main` par Claude. « Le but n'est pas d'être joli, c'est d'être cru. »
2026-12-15 : phase 1 (layout, D-047) puis phase 2 (lumière, en-têtes, lisibilité, D-048) faites. Suite : attendre le retour du client.

## État actuel
- Lots 0 à 5 faits : plan, photos, jetons, navigation, accueil, réalisations, fiches, 9 pages métier, matériaux, méthode, notre entreprise, FAQ en 3 thèmes, devis en 4 étapes sur photos.
- Phase 1 (D-047) : cadre 1320 px, barre de la PR 9 (vrai logo, Accueil · Nos métiers · Réalisations · Notre entreprise · Contact), panneaux métiers de la PR 9, rythme `.sec`.
- Phase 2 (D-048) : fond ivoire, texte ardoise, gris minéral, bronze en touches ; `.on-dark` pour l'unique moment ardoise (méthode de l'accueil) et le pied de page ; bouton principal ardoise ; plus de dégradé, halo, filigrane, sur-titre ni verre hors barre.
- En-têtes : un seul composant `PageHero` (H1 explicite + une phrase + contenu) ; `PageHeader` supprimé ; fiches avec photo bornée. Mesures 1440×900 : 28–56 % de l'écran (74 % fiches). H1 49 px bureau, 34 px téléphone.
- Hero de porte sur ivoire, titre net (bug `scroll-padding` de la ViewTimeline corrigé), carte finale pleine.
- Contrôle (2026-12-15) : build 25 pages, sitemap 24 URL ; QA barre, menu, Contact, panneaux, 1920 → 320 sans débordement ni erreur ; mouvement réduit ; `impeccable detect` propre (fond crème = choix client). Lighthouse non relancé.
- Bloquant SEO hors code : chaudrelrenovation.be sert encore l'ANCIEN site → relier le domaine au projet Vercel.
- Aperçu Vercel derrière SSO (302) : non contrôlé.
- Ancien `main` figé : branche `archive/site-v2-avant-refonte` et PR #5 (draft).
- Coffret `/c/`, `/liens`, `/api/lead` et sa chaîne de repli, CSP, polices, redirections, titres SEO : inchangés.

## Décisions clés
- D-002 : réécriture libre, zéro invention. D-003 : cible = propriétaires, rénovations complètes.
- D-008 : perf d'abord — défilement natif, CSS/WAAPI, rien à l'arrêt.
- D-014 : `marque/` (client) + `studio/` (modèle) ; site à la racine.
- D-015 : page de remerciement privée chiffrée, clé dans le fragment du QR.
- D-016 : domaine principal chaudrelrenovation.be.
- D-033 : images IA partout sans mention, jamais comme chantier (hors Réalisations).
- D-034 (amendée) : `salon-moulures.webp` derrière la porte du hero.
- D-035 : neuf métiers en trois domaines. D-036 : Matteo dessine plans et croquis ; jamais « architecte ».
- D-038 : menu et feuille Contact en `<dialog>` natif + CSS.
- D-039 : une vraie photo de chantier passe avant une image IA dès qu'elle montre le métier.
- D-040 : chaque chantier nomme ses métiers. D-041 : pages métier depuis les données.
- D-043 : Matteo seul interlocuteur affiché. D-044 : FAQ en trois thèmes. D-045 : devis en 4 étapes.
- D-046 : images IA agrandies (Real-ESRGAN, local), vraies photos intactes.
- D-047 : phase 1 layout — cadre 1320 px, barre et panneaux de la PR 9.
- D-048 : phase 2 — lumière (ivoire + ardoise, bronze en touches), en-têtes courts, une convention de page. Remplace D-042 (sombre).

## Prochaines étapes
1. Retour du client sur la phase 2 (captures ou aperçu).
2. Lot 6 : SEO (titres ≤ 60, descriptions 120–155, JSON-LD depuis services.js), Lighthouse mobile ≥ 90, a11y, revue finale, retrait de `Panel`, `Media`, `Label` et du code mort ; captures 768.
3. Hors code : relier le domaine à Vercel ; vraies photos en pleine résolution (avant/après de même point de vue, intérieurs) ; portrait de Matteo ; fiche Google.

## Questions ouvertes
- Communes, années et accord des clients pour chaque chantier publié.
- Matériaux et partenaires réellement utilisés ; postes exacts des métiers Cuisines, Salles de bain, Châssis et portes.
- Horaires réels, avis Google, RC professionnelle, chiffres validés (voir docs/VERIFICATION.md).
- WhatsApp sur le numéro de Matteo ? Adresse de repli du devis (`QUOTE_FALLBACK_EMAIL` = adresse de test).
- Dossiers locaux du client (images, poterie, croquis) jamais joints à la session : seules les images du dépôt sont utilisées.
- `testimonials.js` (masqué) cite encore Alberto ; `PRODUCT.md` parle encore de deux fondateurs : à revoir.
