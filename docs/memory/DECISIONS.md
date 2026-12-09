# DECISIONS

## D-001 — Kit de marque dans `brand/`
- Date : 2026-11-21 · Statut : acceptée
- Contexte : le client veut le kit de marque séparé du code du site.
- Décision : dossier `brand/` à la racine de ce dépôt, PR dédiée.
- Alternatives écartées : dépôt séparé (non accessible depuis la session).
- Conséquences : `src/` reste le seul code du site ; `brand/` n'est pas bundlé.

## D-002 — Réécriture libre sans invention
- Date : 2026-11-21 · Statut : acceptée
- Contexte : textes jugés brouillons, manque d'impact.
- Décision : réécrire titres et accroches ; aucun chiffre, avis, prix ou délai non validé.
- Conséquences : `docs/VERIFICATION.md` reste la référence des contenus bloqués.

## D-003 — Cible prioritaire
- Date : 2026-11-21 · Statut : acceptée
- Décision : propriétaires qui rénovent une maison ou un appartement entier.

## D-004 — Direction « La porte qui s'ouvre »
- Date : 2026-11-21 · Statut : remplacée par D-017 (2026-12-08)
- Contexte : trois maquettes animées présentées (Élévation, Zone d'abord, Porte).
- Décision : accueil sur le monogramme CR ; au défilement, la porte bronze devient une fenêtre sur la photo puis le plein cadre, carte de verre avec l'offre.
- Alternatives écartées : règle de niveaux d'architecte (A), carte de Belgique en ouverture (B, aucune commune de chantier confirmée).
- Conséquences : `Hero.jsx` pilote un contour `clip-path` calculé depuis la progression du scroll ; état final direct si mouvement réduit.

## D-005 — Motion + Lenis
- Date : 2026-11-21 · Statut : acceptée
- Décision : `motion@12` (entrées, mise en page partagée, scroll) et `lenis` (molette amortie, coupé si mouvement réduit).
- Alternatives écartées : GSAP + ScrollTrigger (plus impératif en React).
- Conséquences : passer par `useSectionProgress` pour tout `useScroll({ target })` + `useTransform` (voir LOG 2026-11-21).

## D-006 — Palette et typographie tirées du logo
- Date : 2026-11-21 · Statut : remplacée par D-017 (2026-12-08) ; bronze #AE8A56 gardé
- Décision : crème #FCF4EC, encre #24221E, nuit #191714, bronze #AE8A56 (+ #7D6035 lisible sur crème, #C9A876 sur nuit) ; Prata (titres, proche du monogramme) et Albert Sans (proche du wordmark).
- Alternatives écartées : Bodoni Moda (contraste trop fin), Montserrat (trop large en texte courant).
- Conséquences : noms Tailwind inchangés (cream, ink, bark, gold…), seules les valeurs ont changé.

## D-007 — Photo d'ambiance du hero
- Date : 2026-11-21 · Statut : remplacée par D-018 (2026-12-08) ; la règle « jamais légendée comme chantier » reste
- Contexte : `hero.webp` est une photo de banque d'images, pas un chantier.
- Décision : le client garde cette photo d'ambiance ; aucune légende ne la présente comme un chantier Chaudrel.
- Conséquences : à remplacer dès qu'une vraie photo de qualité existe (docs/VERIFICATION.md).

## D-008 — Performance d'abord, rien à l'arrêt
- Date : 2026-11-21 · Statut : acceptée (remplace la partie Lenis de D-005)
- Contexte : demande client « 120 fps partout, aucune énergie, chargement ultra rapide », effet « cage » du hero.
- Décision : défilement natif (Lenis retiré), entrées en CSS, hero et cartes pilotés par ViewTimeline / animation-timeline, polices auto-hébergées, variantes d'images 480/800/1200, plus aucune boucle infinie.
- Conséquences : 0 callback rAF et ~1 ms CPU sur 5 s au repos (mesuré) ; Motion ne sert qu'aux menus, dialogue et pastille de navigation.

## D-009 — Sombre dominant adouci
- Date : 2026-11-21 · Statut : remplacée par D-017 (2026-12-08)
- Décision : page #231E1A, texte #EAE0D3 (12,7:1), sections profondes #1A1613, crème seulement en encarts. Rôles Tailwind inchangés, inversés à la racine ; `.on-dark` / `.on-light` restaurent le sens premier.
- Conséquences : tout `text-cream` doit vivre dans un bloc `.on-dark` ; libellés sur bronze en `text-bark`.

## D-010 — Hero court, cartes empilées, avant/après à poignée
- Date : 2026-11-21 · Statut : remplacée par D-017 (2026-12-08), sauf l'avant/après à poignée (gardé)
- Décision : porte sur un seul écran (masque agrandi par transform), chantiers en cartes empilées, comparateur à poignée porte bronze, View Transitions entre pages.
- Conséquences : avant/après masqué tant qu'aucune vraie paire n'est renseignée.

## D-011 — Kit de marque dans la PR #4
- Date : 2026-11-21 · Statut : acceptée (choix client)
- Décision : `brand/` livré dans la PR de refonte ; carte de visite = design Canva existant du client (« FINAL »), exportée sans modification ; t-shirts noirs, logo or métallisé ou crème + bronze.
- Conséquences : la carte garde l'ancien logo et un QR Linktree tant que le client n'a pas validé la mise à jour ; générateur `brand/outils/generer.cjs` pour tout le reste.

## D-012 — Inversion des rôles main / PR
- Date : 2026-11-21 · Statut : acceptée (demande client)
- Décision : figer l'ancien `main` (branche `archive/site-v2-avant-refonte`), fusionner #3 puis #4 dans `main`, ouvrir la PR #5 qui contient l'ancien site.
- Conséquences : revenir en arrière = fusionner la PR #5 ; l'historique de la refonte reste dans `main`.

## D-013 — Un seul bloc de verre pour tout le corps du site
- Date : 2026-11-21 · Statut : remplacée par D-017 (2026-12-08)
- Contexte : le client aime l'accueil, le pied de page et /liens ; le milieu du site lui paraît disparate (« chaque page différente »), trop long.
- Décision : la carte de /liens devient le bloc unique (`Panel` dans `src/components/ui`, `Row`/`Chip`/`GroupLabel`/`FounderRows` dans `ContactList.jsx`). Titres de section seuls ; en-têtes de page sans intro ni fil d'Ariane ; bandeau de verre identique en fin de page ; fenêtre de contact au visuel de /liens, sans description sous WhatsApp ni le devis.
- Alternatives écartées : plaques de laiton partout (trop lourd), verre seulement sur 2-3 blocs (moins de marque), bloc final centré ou bande bronze.
- Conséquences : plaque laiton, escalier « lumineux » et bloc de choix du projet (passe 3) remplacés ; `/devis?projet=` n'est plus lu ; les cartes de verre du corps n'ont pas de flou d'arrière-plan (perf).

## D-014 — Dépôt : `marque/` + `studio/`, site à la racine
- Date : 2026-11-21 · Statut : acceptée (choix client par QCM)
- Contexte : le client veut un système réutilisable pour ses prochaines entreprises (« pas fais comme Chaudrel »).
- Décision : `brand/` devient `marque/`, rangé par support ; le générateur passe dans `studio/` et lit `marque/marque.json` ; `studio/ETAPES.md` décrit le parcours A → Z ; `studio/modele/` contient les fiches vierges.
- Alternatives écartées : monorepo `site/` (réglage Vercel obligatoire à la fusion), dépôt séparé (impossible à créer d'ici).
- Conséquences : le site ne bouge pas ; un nouveau client = un `marque.json` + ses SVG.

## D-015 — Page de remerciement privée chiffrée
- Date : 2026-11-21 · Statut : acceptée
- Contexte : le QR du certificat doit ouvrir un avant / après que personne d'autre ne peut voir ; le dépôt GitHub est public ; aucun coût serveur.
- Décision : page statique `/c/` ; contenu du client chiffré (AES-256-GCM) dans `public/c/<id>.bin` ; clé dans le fragment du QR (`#id.clé`), jamais envoyée au serveur ni commitée ; fiches et photos dans `marque/coffret/chantiers/` (ignoré par Git). noindex, no-referrer, no-store, exclu du service worker.
- Alternatives écartées : URL secrète en clair (lisible dans le dépôt public), protection par mot de passe Vercel (payante), dépôt privé (historique Git difficile à purger).
- Conséquences : couper l'accès = supprimer le `.bin` ; perdre `lien.txt` n'empêche pas de régénérer (nouveau QR).

## D-016 — Domaine principal : chaudrelrenovation.be
- Date : 2026-11-21 · Statut : acceptée (choix client)
- Décision : site, e-mail (info@chaudrelrenovation.be), QR, certificats, documents et vêtements passent sur chaudrelrenovation.be ; `vercel.json` redirige chaudrel.be et les www vers lui.
- Contexte : aucun des deux domaines n'est encore relié au projet Vercel (production sur *.vercel.app).
- Conséquences : avant la mise en production, relier le domaine à Vercel et créer la boîte e-mail, sinon les e-mails du site rebondissent.

## D-017 — Direction « Le carnet de chantier »
- Date : 2026-12-08 · Statut : remplacée en partie par D-020 (habillage) ; la structure reste
- Contexte : site jugé « trop IA », trop de cases, monotone (tout sombre, une seule carte de verre partout, Prata peu lisible sur téléphone). Audit : `docs/AUDIT-REFONTE.md`.
- Décision : papier crème dominant (#F5EFE6), bandes d'encre (#1C1916) pour le rythme, pied de page nuit ; bronze #AE8A56 réservé au devis ; Hubot Sans large en capitales (titres) + Mona Sans (texte), auto-hébergées ; angles 10/14/20/28 px ; verre seulement au-dessus d'une photo ou de la page qui défile. Accueil en chapitres : hero photo, réalisations en reels 9:16, index des métiers, histoire, méthode, vision + carte, appel final commun (`ProjectStart`). Système complet : `DESIGN.md`.
- Alternatives écartées : garder la DA sombre et polir (le client voulait du neuf), copie du site Beirut (même esprit, pas le même look).
- Conséquences : Prata/Albert Sans, porte animée, escalier, carousel, bande de faits, témoignages et lueur au pointeur supprimés ; `/devis?projet=` relu (présélection depuis l'appel final et les pages métier).

## D-018 — Hero sur photo réelle, photos de remplacement marquées
- Date : 2026-12-08 · Statut : acceptée
- Contexte : `hero.webp` (banque d'images) ne montrait pas le métier ; seules des photos extérieures réelles existent.
- Décision : le hero utilise une vraie photo de chantier (`maison-brique`) ; les sujets sans photo réelle (intérieur, chantier intérieur, piscine) prennent une photo Unsplash marquée `stock: true` dans `services.js`, jamais légendée comme chantier.
- Conséquences : remplacer chaque `stock: true` dès que Chaudrel fournit la vraie photo ; `hero.webp` n'est plus utilisé sur l'accueil.

## D-019 — Devis en sept étapes, une question par écran
- Date : 2026-12-08 · Statut : acceptée
- Contexte : ancien devis = 5 étapes denses, 17 boutons radio texte, budget et description obligatoires.
- Décision : 7 écrans courts (type en tuiles photo, bien, surface, délai, budget, lieu, contact), avance automatique 240 ms, code postal qui donne la province, description facultative, préférence de contact, récapitulatif vivant, repli WhatsApp avec récapitulatif complet. `/api/lead` accepte une description vide et `contactPref`.
- Conséquences : `docs/VERIFICATION.md` inchangé ; aucune fourchette de prix tant qu'aucune grille n'est validée.

## D-020 — DA d'origine sur la structure de la refonte
- Date : 2026-12-08 · Statut : acceptée (demande client)
- Contexte : après la refonte D-017, le client veut garder l'esprit de l'ancienne DA : ancien hero, anciennes animations, mêmes polices, verre, anciennes couleurs.
- Décision : jetons re-valués à l'ancienne palette (page #231E1A, texte #EAE0D3, nuit #1A1613, bronze #AE8A56) sous les noms de rôle actuels ; bascules `.on-dark` (sections profondes, photos) et `.on-light` (encarts crème) ; Prata + Albert Sans ; verre d'origine avec reflet au pointeur ; hero de la porte restauré ; apparitions, parallaxe et porte des en-têtes d'origine ; boutons en pilule. Structure, reels, index des métiers, devis 7 étapes et appel final gardés.
- Alternatives écartées : revenir à `main` (perd le devis et la structure), garder le papier clair avec quelques touches (ne répond pas à la demande).
- Conséquences : D-007 revient de fait (photo d'ambiance derrière la porte, jamais légendée chantier) ; `HomeHero` supprimé ; DESIGN.md réécrit.


## D-021 — Matteo seul contact ; palette claire et sombre ; actions or, libellé blanc
- Date : 2026-12-08 · Statut : acceptée (demande client)
- Contexte : Alberto quitte Chaudrel, Matteo reprend tout officiellement. Le client trouve le site trop brun et veut crème, beige, doré et blanc dans un système centralisé, des CTA au libellé blanc, des liens pour suivre Chaudrel sur TikTok, Instagram et Facebook, des images rangées proprement, un pied de page très fin et un verre « liquid glass » façon iOS.
- Décision :
  - Alberto retiré du site, du JSON-LD, de `llms.txt`, de la 404, du certificat `/c/` et de l'e-mail de confirmation (`api/lead.js`). `BRAND.phones` et `BRAND.founders` ne gardent que Matteo (« Fondateur ») ; WhatsApp passe sur son numéro (à confirmer).
  - Palette nommée `--sw-*` dans `tokens.css` ; les rôles y pointent. Tons de section `cream`, `beige`, `white` (`.on-light`, `.on-beige`, `.on-white`) en plus des sombres ; chaque page alterne.
  - Action : or CTA #8E6A2C, libellé blanc (4,9:1), classe `.cta` (reflet haut, ourlet bas, survol #80612C).
  - Réseaux : icônes officielles en couleur, bande « Suivez nos chantiers » (accueil, /realisations), icônes dans menu, fenêtre de contact, /liens, pied de page.
  - Pied de page en une ligne (deux sur mobile) ; coordonnées laissées à l'appel final et à la fenêtre de contact.
  - Verre : flou 22 px saturé, reflet spéculaire, bord en dégradé masqué, bord or au pointeur.
  - Images : reels alignés, histoire en deux photos côte à côte, plus de parallaxe.
- Alternatives écartées : or #AE8A56 avec libellé blanc (3,2:1, illisible) ; site entièrement clair (perd la DA sombre demandée en D-020) ; filtre SVG de réfraction pour le verre (non supporté par Safari).
- Conséquences : l'avis client qui cite Alberto (`testimonials.js`, non publié) reste à revoir avec le client ; le kit `marque/` (carte, signature, papier à en-tête d'Alberto) n'est pas touché ; `docs/VERIFICATION.md` : téléphone et WhatsApp de Matteo à confirmer.

## D-022 — Base D-021 éclaircie, vrai verre, CTA rectangles, zéro flèche
- Date : 2026-12-09 · Statut : acceptée (demande client) ; remplace en partie D-020 (boutons en pilule, verre au pointeur) et D-021 (icônes réseaux partout, bande en cartes)
- Contexte : un essai « racine claire + Plus Jakarta » a été refusé : le client préfère la navbar et le site sombres d'avant, mêmes polices et couleurs, « un peu moins sombre ». Il veut des CTA rectangulaires à coins arrondis (pas d'ovale), aucun signe « fait par IA » (flèches, icônes de fil, texte en trop), un vrai glassmorphisme, et des composants de bibliothèques premium (21st.dev).
- Décision :
  - Sombres relevés d'un cran : nuit #211C19, espresso #2E2823 (page), cacao #27221E, terre #3A332D ; reste de la palette D-021 inchangé ; Prata + Albert Sans gardées.
  - Boutons en rectangle arrondi 10 px (`rounded-sm`) ; nav et barre mobile en îlots 14 px ; plus aucune pilule de commande.
  - Vrai verre : flou 20 px, saturation 170 %, reflet haut, bord dégradé ; lueur au pointeur supprimée (`usePointerGlow` retiré).
  - Zéro flèche ni chevron (boutons, liens, rangées de contact) ; réseaux en liens texte (icônes couleur seulement dans la fenêtre de contact et /liens).
  - Métiers : `TradesPanels`, panneaux photo extensibles inspirés de « Hover Expand » (21st.dev, smoothui), réécrits en CSS (`flex-grow` seul) ; `TradesIndex` retiré.
  - Méthode de l'accueil et de /methode : `PhotoSection` (photo assombrie) + étapes en cartes de verre alignées.
  - Textes coupés : une phrase par bloc ; la devise devient le titre de la section vision.
- Alternatives écartées : racine claire + Plus Jakarta (refusée, gardée en `git stash`) ; copier le code 21st.dev tel quel (quota gratuit épuisé, et le style du projet prime) ; filtre SVG de réfraction (Safari).
- Conséquences : DESIGN.md et `.impeccable/design.json` mis à jour ; menu mobile avec voile sombre flouté ; aucune photo répétée sur l'accueil.

## D-023 — Material UI sur tout le site, habillé par les jetons Chaudrel
- Date : 2026-12-09 · Statut : acceptée (demande client : « installe ce skill et utilise-le », portée « tout le site »)
- Contexte : le client demande d'installer les skills de github.com/mui/material-ui (material-ui-nextjs, -styling, -tailwind, -theming) et d'utiliser Material UI partout. Le site est en React 18 + Vite + Tailwind 3, pré-rendu statique sans hydratation.
- Décision :
  - `@mui/material` 9 + Emotion 11 ; `react-is` épinglé en 18.3.1 par `overrides` (doc d'installation MUI pour React ≤ 18).
  - Thème unique `src/lib/mui.jsx` : palette sombre sur les valeurs D-022, points de rupture = Tailwind, rayon 10 px, Albert Sans, courbe `cubic-bezier(0.22,1,0.36,1)` partout, ondulation (ripple) coupée, anneau de focus rendu. Les couleurs des composants pointent vers les rôles CSS (`rgb(var(--c-ink-rgb))`…), donc suivent `.on-dark` / `.on-light`.
  - Variantes de bouton propres : `cta` (or, libellé blanc), `dark`, `ghost`, `ghostLight`, `light` ; `Button` de `@/components/ui` garde son API et rend `MuiButton`.
  - Composants passés à MUI : boutons, barre mobile (`Button`, `IconButton`), menu mobile (`Drawer`), fenêtre de contact (`Dialog`), FAQ (`Accordion`), champs du devis (`FormControl`, `FormLabel`, `OutlinedInput`, `FormHelperText`, `Checkbox`), choix du devis et filtres des réalisations (`ToggleButton`).
  - Restent sur mesure : tuiles photo et tuiles de bien du devis, panneaux métiers, porte du hero, cartes (mise en page Tailwind, ButtonBase n'apporterait rien).
  - Pré-rendu : un cache Emotion par page, CSS critique extraite (`@emotion/server`) et injectée après la feuille Tailwind.
  - Découpage : MUI + Emotion dans un morceau `mui` à part (mis en cache indépendamment du code du site).
- Alternatives écartées : recette d'interop Tailwind v3 du skill (preflight coupé, `important: '#root'`, `injectFirst`) : elle change la cascade de tout le site et casserait les styles des portails ; MUI « look Material » par défaut (contraire à la DA) ; `ToggleButtonGroup` (style de groupe collé, sélection unique déjà gérée).
- Conséquences : +65 Ko gzip au premier chargement (JS total 138 → 203 Ko gzip ; le code du site reste à 92 Ko) ; espacement et affichage des composants MUI via `sx`, pas via classes Tailwind (les styles Emotion passent après) ; la classe `.field` est supprimée, `.cta` reste pour les rangées de contact ; le plugin des skills MUI n'est installé que dans ce conteneur.
