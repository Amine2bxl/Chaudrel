# STATE

## Objectif
2026-12-12 : refonte complète de A à Z depuis `main`, sur la branche `claude/awesome-cannon-ekxvqv` (PR #13, draft), selon `docs/PROMPT-REFONTE.md` et `docs/PLAN-REFONTE.md`, puis la demande client du 2026-12-12 : retour à la DA sombre du `main` (D-042). Lots 0 → 6, jamais fusionnés dans `main` par Claude. « Le but n'est pas d'être joli, c'est d'être cru. »
2026-12-15 : PHASE 1 du client (layout seul, pas de DA) faite (D-047). Phase 2 (esthétique) : attendre la demande.

## État actuel
- Lots 0 à 4 faits (plan, photos, jetons, navigation, accueil, réalisations, fiches, savoir-faire, 9 pages métier, matériaux).
- Pivot sombre fait (D-042) : jetons en rôles sombres (noms gardés : `ivory` = fond, `ink` = texte), dégradés (halo, `.bg-dusk`, `.t-accent`, voiles), bureau à 87,5 %, capsule de verre, hero de porte et pied de page du `main` restaurés, logo sans sous-ligne, bouton bronze « Demander un devis gratuit » / « Devis gratuit ». `DESIGN.md` réécrit.
- Matteo seul interlocuteur (D-043) ; section `Interlocutor` partagée.
- Lot 5 fait : Méthode (étapes en rangées, relation, couverture, 3 questions), Notre histoire (récit, interlocuteur, engagements, informations), FAQ en 3 thèmes (D-044), devis en 4 étapes avec cartes photo et `?metier=` (D-045).
- En-têtes de pages : photo fondue par masques CSS, ou monogramme en filigrane. Plus de planche dans une bande.
- Images IA agrandies (D-046) : 21 images utilisées (2880 px, matériaux 1600 px), variantes jusqu'à 2400 ; vraies photos intactes. Lighthouse mobile local : 95–96, a11y 100.
- Phase 1 (D-047) : cadre 1320 px en px, barre de la PR 9 (vrai logo vectoriel, Accueil · Nos métiers · Réalisations · Notre entreprise · Contact, verre au défilement), boutons rectangles 10 px, accueil dans l'ordre de référence avec les panneaux métiers de la PR 9, en-têtes et sections sur une seule convention (`pt-header`, `.sec`), H1 intérieurs en `t-h1`, planchers 11/12 px. Matériaux retirés de l'accueil (page gardée). Avant / après : section prête, cachée faute de vraie paire.
- Contrôle (2026-12-15) : build 25 pages, sitemap 24 URL ; 13 pages à 1920/1440/1280/1024/768/390/320 sans débordement ni erreur console ; barre, menu, Contact, panneaux (souris, clavier, toucher), mouvement réduit. Lighthouse non relancé.
- Bloquant SEO hors code : chaudrelrenovation.be sert encore l'ANCIEN site, le canonical pointe vers lui → relier le domaine au projet Vercel.
- Aperçu Vercel derrière SSO (302) : non contrôlé.
- Ancien `main` figé : branche `archive/site-v2-avant-refonte` et PR #5 (draft).
- Coffret `/c/`, `/liens`, `/api/lead` et sa chaîne de repli, CSP, polices, redirections : inchangés.

## Décisions clés
- D-002 : réécriture libre, zéro invention.
- D-003 : cible = propriétaires, rénovations complètes.
- D-008 : perf d'abord — défilement natif, CSS/WAAPI, rien à l'arrêt.
- D-014 : `marque/` (client) + `studio/` (modèle) ; site à la racine.
- D-015 : page de remerciement privée chiffrée, clé dans le fragment du QR.
- D-016 : domaine principal chaudrelrenovation.be.
- D-033 : images IA partout sans mention, jamais comme chantier (hors Réalisations).
- D-034 (amendée par D-042) : `salon-moulures.webp` derrière la porte du hero.
- D-035 : neuf métiers en trois domaines (Intérieur, Enveloppe, Extérieur).
- D-036 : Matteo dessine plans et croquis ; jamais « architecte ».
- D-038 : menu et feuille Contact en `<dialog>` natif + CSS.
- D-039 : une vraie photo de chantier passe avant une image IA dès qu'elle montre le métier.
- D-040 : chaque chantier nomme ses métiers ; filtre des réalisations dans l'adresse.
- D-041 : pages métier construites depuis les données ; pas de galerie IA sous un métier.
- D-042 : DA sombre du `main` (brun, noir, doré, bronze, dégradés), 87,5 % sur bureau (remplace D-037).
- D-043 : Matteo seul interlocuteur affiché.
- D-044 : FAQ en trois thèmes. D-045 : devis en 4 étapes, métier sur photos.
- D-046 : images IA agrandies (Real-ESRGAN, local), vraies photos intactes.
- D-047 : phase 1 layout — cadre 1320 px, barre et panneaux métiers de la PR 9, navigation de référence, une convention d'en-tête et de rythme.

## Prochaines étapes
1. Phase 2 (esthétique) quand le client la demande ; décider des sur-titres (« Votre interlocuteur », en-têtes) que `impeccable` signale.
2. Lot 6 : SEO (titres ≤ 60, descriptions 120–155, JSON-LD depuis services.js), Lighthouse mobile ≥ 90, a11y, `impeccable detect` complet, revue finale, retrait de `Panel`, `Media`, `Label` et du code mort ; titres d'en-tête visibles sans attendre le JavaScript (LCP) ; captures 768 et mouvement réduit.
3. Hors code : relier le domaine à Vercel ; vraies photos en pleine résolution (avant/après de même point de vue, intérieurs) ; portrait de Matteo ; carte de visite ; fiche Google.

## Questions ouvertes
- Communes, années et accord des clients pour chaque chantier publié.
- Matériaux et partenaires réellement utilisés ; postes exacts des métiers Cuisines, Salles de bain, Châssis et portes.
- Horaires réels, avis Google, RC professionnelle, chiffres validés (voir docs/VERIFICATION.md).
- WhatsApp sur le numéro de Matteo ? Adresse de repli du devis (`QUOTE_FALLBACK_EMAIL` = adresse de test).
- Dossiers locaux du client (`~/Downloads/chaudrel-renovation-images`…) jamais joints à la session : à relier par Remote Control pour la suite.
- `testimonials.js` (masqué) cite encore Alberto : à revoir avant toute publication d'avis.
