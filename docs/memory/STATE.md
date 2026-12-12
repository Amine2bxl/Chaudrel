# STATE

## Objectif
2026-12-12 : refonte complète de A à Z depuis `main`, sur la branche `claude/awesome-cannon-ekxvqv`, selon `docs/PROMPT-REFONTE.md` (D-031, D-032) et le plan `docs/PLAN-REFONTE.md`. Livraison en lots 0 → 6, jamais fusionnée dans `main` par Claude. « Le but n'est pas d'être joli, c'est d'être cru. »

## État actuel
- Lot 0 fait (b0f057b) : plan, inventaire `docs/PHOTOS.md`, 17 images IA d'ambiance + 11 recadrages matériaux en WebP (variantes 480/800/1200), décisions D-033 → D-037, contrat de direction `.impeccable/surfaces/src-pages-home-jsx.md`.
- Lot 1 fait : jetons (`src/styles/tokens.css`, `tailwind.config.js`), typographie et formes (`src/index.css`), grain d'enduit statique, primitives (`src/components/ui/index.jsx`), logo avec « SCHAERBEEK · BELGIQUE », icônes 1,5 + icônes d'onglets ; `Navbar` (menu plein écran en `<dialog>`), `MobileTabBar`, `ContactSheet`, `Footer` charbon ; `DESIGN.md` réécrit pour le nouveau système. `MobileBar` et `ContactDialog` supprimés (historique git).
- Lot 2 fait : accueil réécrit (`HomeHero` cadre à bord d'enduit + encart plan, faits, 3 chantiers, 3 domaines, méthode sombre, planche de matériaux, fondateurs, appel final `CTASection` partagé). Données : `services.js` (9 métiers, `domain`, `DOMAINS`), `projects.js` (`domain`), `method.js` (étape « Plans et devis », `receive`, images), nouveau `materials.js`. Accueil : 7,0 écrans à 1440, 11,0 à 390.
- Lot 3 fait : /realisations (filtres en pastilles par domaine, écrits en `?domaine=`, grille « un grand, deux petits »), fiche chantier (photo d'ouverture, faits, « Le lieu », « Notre intervention », galerie légendée, métiers mobilisés, chantier suivant, appel « Un projet similaire ? » vers `/devis?metier=`). `projects.js` : `services` par chantier (D-040). `SiblingBar` supprimé.
- Lot 4 fait : /services (domaines en ancres, cartes métier), 9 pages métier (`DetailHeader` partagé avec la fiche chantier, postes, matériaux, vrais chantiers du métier, FAQ en `<details>`, métiers voisins, bouton « Parler de votre projet de … » vers `/devis?metier=`), /materiaux (route, pré-rendu, sitemap, seo.js ; planche par famille, bloc « Choisis avec vous »). `projectTags` supprimés (D-041). Composants : `DetailHeader`, `ServiceCard`, `MaterialSwatch`, `Button wrap`.
- Encore sur l'ancien gabarit jusqu'au lot 5 : méthode, notre histoire, FAQ, devis (qui ne lit pas encore `?metier=`).
- Bloquant SEO hors code : chaudrelrenovation.be sert encore l'ANCIEN site et le canonical pointe vers lui → relier le domaine au projet Vercel.
- Ancien `main` figé : branche `archive/site-v2-avant-refonte` et PR #5 (draft). PR concurrentes #7, #8, #9, #11 ; PR #12 (architecture + prompt) reprise ici par cherry-pick.
- Coffret `/c/`, `/liens`, `/api/lead` et sa chaîne de repli, CSP, polices auto-hébergées, redirections : inchangés.

## Décisions clés
- D-002 : réécriture libre, zéro invention.
- D-003 : cible = propriétaires, rénovations complètes.
- D-008 : perf d'abord — défilement natif, CSS/WAAPI, rien à l'arrêt.
- D-014 : `marque/` (client) + `studio/` (modèle) ; site à la racine.
- D-015 : page de remerciement privée chiffrée, clé dans le fragment du QR.
- D-016 : domaine principal chaudrelrenovation.be.
- D-031 / D-032 : DA beige-brun-noir-doré ; navigation épurée, barre d'onglets mobile, page Matériaux.
- D-033 : images IA partout sans mention, jamais comme chantier (hors Réalisations).
- D-034 : ouverture = image IA `salon-moulures.webp` (remplace D-007).
- D-035 : neuf métiers en trois domaines (Intérieur, Enveloppe, Extérieur).
- D-036 : Matteo dessine plans et croquis ; jamais « architecte ».
- D-037 : ivoire / noir chaud / bronze, cadre à bord d'enduit, mouvement 240 ms.
- D-038 : menu et feuille Contact en `<dialog>` natif + CSS ; Motion hors de la navigation.
- D-039 : une vraie photo de chantier passe avant une image IA dès qu'elle montre le métier.
- D-040 : chaque chantier nomme ses métiers (`services`) ; filtre des réalisations dans l'adresse, hors routeur.
- D-041 : pages métier construites depuis les données ; pas de galerie IA sous un métier.

## Prochaines étapes
1. Lot 5 : méthode, notre histoire, FAQ en 3 thèmes, /devis en 4 étapes (garder champs et API, lire `?metier=`).
2. Lot 6 : SEO (titres ≤ 60, descriptions 120–155, JSON-LD depuis services.js ; /services cite encore d'anciens métiers), Lighthouse mobile ≥ 90, a11y, `impeccable detect`, revue finale, retrait des équivalents temporaires (`Panel`, `Media`, `Label`) et des sections mortes ; titres d'en-tête visibles sans attendre le JavaScript (LCP).
3. Hors code : relier le domaine à Vercel ; vraies photos (avant/après de même point de vue, intérieurs) ; carte de visite ; fiche Google.

## Questions ouvertes
- Communes, années et accord des clients pour chaque chantier publié.
- Matériaux et partenaires réellement utilisés ; postes exacts des métiers Cuisines, Salles de bain, Châssis et portes.
- Horaires réels, avis Google, RC professionnelle, chiffres validés (voir docs/VERIFICATION.md).
- Photos des fondateurs, vrais plans de Matteo, dossiers photo des chantiers.
