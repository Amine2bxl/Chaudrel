# LOG

## 2026-11-21
- Cadrage refonte : PRODUCT.md, mémoire projet créée. Logo attendu du client.

## 2026-11-21 — Refonte livrée (PR #4)
- Logo vectorisé (potrace ×4) ; favicons, OG, logo carré régénérés depuis les SVG.
- Erreur : opacités du hero qui montaient au lieu de descendre. Cause : Motion 12 confie `useTransform(scrollYProgress)` avec `target` à l'API ScrollTimeline du navigateur, plage fausse. Solution : relayer la progression dans un `useMotionValue` (`src/lib/useSectionProgress.js`).
- Erreur : « Invalid hook call » après `npm i motion` serveur lancé. Cause : deps Vite pré-assemblées en deux passes. Solution : relancer `npx vite --force`.
- Leçon : pas de config Prettier dans le dépôt — ne jamais lancer `prettier --write` sur `src/**` (reformate tout). Formater seulement les fichiers réécrits.
- Leçon : `overflow-x: hidden` sur html/body casse `position: sticky` ; utiliser `overflow-x: clip`.
- Commandes utiles : `npm run build` ; captures Playwright dans le scratchpad (1440 et 390, états réduits, menu, dialogue).

## 2026-11-21 — Passe 2 (perf, sombre adouci)
- Mesure au repos (build prod, après défilement complet) : 0 rAF, 1 ms de tâches sur 5 s, 0 layout. LCP local 164 ms.
- Bug corrigé : `scripts/responsive-images.mjs` ignorait `pf-1…pf-4` (regex `-\d+$`) ; désormais seuls les suffixes de largeur sont exclus.
- Leçon : un `position: sticky` plus haut que l'écran cache son bas ; l'empilement n'est actif qu'à partir de 760 px de hauteur.
- Leçon : l'aperçu Vercel suit chaque push de la branche (lien dans la PR).

## 2026-11-21 — Kit de marque
- Carte Canva « (FINAL) » exportée en PDF (l'export PNG Canva a été refusé : « Not allowed ») ; aperçus rendus avec pdftoppm. QR décodé : https://linktr.ee/chaudrel.
- Leçon : une page ouverte par `page.setContent` ne charge pas `file://` → passer les images en data URI.

## 2026-11-21 — Fusion dans main
- #3 (fe9f217) puis #4 (2fdfce4) fusionnées. PR #5 = ancien site (arbre de 78795e9).
- Le proxy Git de la session refuse le push de tags ; branche d'archive utilisée à la place.

## 2026-11-21 — Passe 3
- Choix client : escalier, bloc de choix du projet, grille éditoriale, plaque (verre + laiton) parmi plaque / mètre ruban.
- `/devis?projet=` présélectionne le type (liste blanche) ; ajout du type « Châssis et portes ».
- À corriger (antérieur) : `QUOTE_FALLBACK_EMAIL` dans `src/pages/Quote.jsx` pointe vers une adresse de test, pas info@chaudrel.be.

## 2026-11-21 — Passe 4 (système unique)
- Choix client : sous-titres, intros et fils d'Ariane retirés ; bandeau de verre en fin de page ; style /liens partout ; provinces qui s'allument depuis Bruxelles.
- `Panel` : `pad` et `radius` se remplacent en entier (`cn` ne fusionne pas les classes Tailwind, deux `p-*` en conflit donnent un résultat imprévisible).
- Racine sombre : `ink` = couleur claire, `cream` = fond. Un composant sorti d'une section `bark` doit passer de `text-cream` à `text-ink` (ProcessStairs, Monogram).
- Corrigé au passage (revue de la passe 3) : délai « 48 h » lu dans `BRAND`, présélection `?projet=` supprimée avec le bloc qui l'utilisait.

## 2026-11-21 — Restructuration, coffret, carte
- Bug production : CSP `font-src https://fonts.gstatic.com` bloquait Prata / Albert Sans auto-hébergées depuis la passe 2 → `font-src 'self'` (vérifié en local avec la CSP appliquée).
- Canva MCP : pas de vignette pour une transaction non enregistrée ; les formes insérées passent devant (faire `layer_element back`) ; `update_fill` recadre en mode couvrir (corriger avec `crop_media`). Pas de choix de police par l'API.
- Coffret testé : bonne clé → page ; mauvaise clé / id inconnu → message d'erreur ; relancer garde le même QR.

## 2026-12-12 — Audit externe vérifié, architecture proposée
- Vérifié en ligne : `chaudrel-2026xxyfts.vercel.app` → 307 vers `chaudrelrenovation.vercel.app` ; `chaudrelrenovation.be` → 301 vers www, qui sert l'ancien site (canonical vers lui-même). Le canonical du nouveau site pointe vers ce domaine : Google voit une copie de l'ancien site. Correctif : relier le domaine au projet Vercel.
- Title 63 caractères, description 171 ; la description et le JSON-LD citent encore cuisine, salle de bain, électricité (anciens services). Saut h1→h3 sur /realisations. Pages détail : images sans `loading="lazy"`.
- Contrôle rapide utile : extraire title, description, canonical et liste des h1–h6 du HTML pré-rendu avec un script Python (urllib + regex), route par route.

## 2026-12-12 — Refonte, lots 0 et 1
- Lot 0 : `scripts/responsive-images.mjs` dépendait de `sips`/`cwebp` (macOS) → repli ImageMagick (`identify`, `convert`) ; variantes régénérées.
- Contraste mesuré : bronze #AE8A56 sur ivoire = 2,79:1 (échoue même pour un grand titre) → `bronze-deep` #9C7B4A (3,43:1) pour le mot d'accent et les indicateurs, `bronze-ink` #7D6035 (5,1:1) pour les petits textes.
- Lot 1 : `Button` reçoit `arrow` (une prop inconnue passée au DOM déclenchait un avertissement React) ; variante `solid` retirée (Quote, NotFound passés à `primary`).
- `impeccable detect` lit `DESIGN.md` : l'ancien système faisait remonter chaque taille et couleur comme « hors système » → DESIGN.md réécrit dès le lot 1. Le dégradé de masque `#000` remplacé par l'encre (le masque ne lit que l'alpha).
- Contrôle Playwright utile : `node <scratchpad>/lot1.cjs` (captures 1440 / 390, Échap, clic sur le voile, barre masquée au focus d'un champ, erreurs console).

## 2026-12-12 — Lot 2 (accueil)
- Hauteur mesurée par Playwright (`scrollHeight / hauteur d'écran`) : 7,6 puis 7,0 écrans à 1440 (cadre d'ouverture 2,35:1, grande carte carrée, `--space-section` max 7,5rem) ; 11,7 puis 11,0 à 390 (faits et pied de page sur deux colonnes).
- Image à côté d'une liste : `lg:aspect-auto` sur l'élément de grille, l'image prend la hauteur de la liste au lieu d'un ratio fixe qui dépasse.
- Limites connues : images IA en 1344 px et recadrages de matériaux de 255 à 695 px, un peu doux sur écran haute densité ; à remplacer par les vraies photos.

## 2026-12-12 — Lot 3 (réalisations et fiches)
- `aspect-ratio` + `max-height` : la limite de hauteur se reporte sur la largeur, le cadre rétrécit et laisse un vide dans sa colonne. Correctif : `lg:aspect-auto` + hauteur explicite (`lg:h-[min(78svh,56rem)]`).
- Image d'ouverture d'une fiche sortie de `Reveal` : le pré-rendu est vidé au démarrage et `.rv` reste invisible jusqu'au JavaScript ; l'élément le plus grand de la page ne doit pas attendre l'observateur. À traiter au lot 6 pour les titres des en-têtes (`PageHeader`).
- Description « Façades enduites » ramenée de 52 à 33 mots (règle des 40 mots), sans fait nouveau. `SiblingBar` supprimé (remplacé par « Chantier suivant »), `BeforeAfter` repassé aux nouvelles couleurs (aucune vraie paire aujourd'hui).
- Contrôle : `node <scratchpad>/lot3.cjs` (captures, filtres, lien `?domaine=`, ancienne adresse redirigée, erreurs console).

## 2026-12-12 — Lot 4 (savoir-faire, pages métier, matériaux)
- Ancres : `html { scroll-padding-top: 96px }` existe déjà ; ajouter `scroll-mt-24` aux sections doublait la marge (titre à 192 px). Retiré ; mesuré à 96 px en arrivant depuis l'accueil et en lien direct.
- `cn` ne fusionne pas les classes Tailwind : deux classes contraires passées au bouton s'annulent au hasard de l'ordre CSS. Le bouton reçoit `wrap` (libellé long sur deux lignes, flèche poussée à droite) au lieu d'une surcharge par `className`.
- Même photo deux fois sur une page métier (en-tête et carte chantier) : `landscapeOf(project, avoid)` choisit une autre vue paysage ; contrôlé sur toutes les pages (aucun `src` en double).
- Faux positif du contrôle `.rv:not(.is-in)` sur l'accueil mobile : un bloc `hidden lg:block` (hauteur 0) n'entre jamais dans la vue ; sans effet.
- Contrôle : `node <scratchpad>/lot4.cjs` (accueil, FAQ, réalisations, savoir-faire, matériaux, 9 métiers ; titres, débordement, ancres, FAQ, ancienne adresse `/services/cuisine`, erreurs console).

## 2026-12-12 — Pivot sombre (D-042 → D-046) et lot 5 (méthode, notre histoire, FAQ, devis)
- Jetons : noms gardés, rôles inversés. Règle de passage : `text-ivory` → `text-ink`, voiles `bg-ink/..` → `bg-charcoal/..`, libellé du bouton bronze en `text-charcoal`.
- Échelle 87,5 % : seules les tailles en rem suivent. Les valeurs en px du JSX ont été converties en rem ; `max-w-page` passe à 85rem.
- Spécificité : `.press` (transition `transform`) écrasait la transition du dégradé de `.btn-bronze`. Correctif : sélecteur `.press.btn-bronze`.
- Plantage du build (`Cannot read properties of undefined (reading 'name')`) : About lisait `founders[1]` après le retrait d'Alberto. Page réécrite sur `Interlocutor`.
- `git rm` refuse un fichier modifié : HomeHero supprimé par `rm` (historique git comme sauvegarde).
- Prettier lancé sans options sur PageHero : guillemets doubles partout. Relancé avec `--single-quote --print-width 120 --trailing-comma es5` (pas de configuration Prettier dans le dépôt).
- Devis : le total des pièces jointes additionnait des objets (`acc + f`) ; corrigé en `acc + f.data.length`.
- Faux vide dans les captures pleine page (vignettes des métiers) : chargement différé plus lent que le défilement du script. Contrôle `imgall.cjs` : toutes les images chargées, aucune 4xx ; script de capture ralenti (pas de 300 px, 110 ms).
- En-tête à photo : un aplat de couleur laissait un bord net sur le grain et le halo. Remplacé par deux masques CSS (gauche et bas) : la photo se perd dans la page.
- En-tête sans photo : le panneau de porte seul se lisait comme un défaut d'affichage ; remplacé par le monogramme complet en filigrane.
- Matériaux : le rendu de mur en couches (fond crème) faisait une plaque claire sur la page sombre ; remplacé par `plans-table.webp` (plans de Matteo et échantillons). « cofondateur » retiré.
- Agrandissement IA : Real-ESRGAN x4plus en local (venv Python du scratchpad), ~130 s par image sur CPU ; le modèle général rendait la vraie photo pf-3 « plastique », d'où D-046.
- Contrôle : `node <scratchpad>/dark.cjs "/,/methode,/a-propos,/faq,/devis,/liens,/realisations,/realisations/facades-enduites,/services,/services/toiture,/materiaux"` (captures 1440 et 390, erreurs console : aucune).

## 2026-12-12 — Images agrandies (D-046)
- 21 images utilisées remplacées : 10 images IA à 2880 px (2301 px pour les portraits), 11 gros plans de matériaux à 1600 px au plus (x4 depuis 255–695 px). WebP qualité 82 (PIL), originaux dans l'historique git. Les 7 images de réserve (non affichées) ne sont pas agrandies.
- `scripts/responsive-images.mjs` : paliers 480, 800, 1200, 1600, 2400 ; 80 variantes générées, 47 photos au manifeste. Une photo de 2400 px sert enfin l'en-tête de Notre histoire en Retina (`salle-a-manger-portes-2400.webp`).
- Lighthouse mobile en local : mesuré pendant l'agrandissement (CPU partagé), l'accueil tombait à 80 (TBT 560 ms) ; machine libre : accueil 96, devis 95, notre histoire 95, accessibilité / bonnes pratiques / SEO 100. Toujours mesurer sur machine au repos.
- Le devis perdait 4 points d'accessibilité : `role="progressbar"` sur un `<ol>` (rôle interdit, `<li>` orphelins). Corrigé : `<div role="progressbar">`, segments `aria-hidden`.
- Script : `<scratchpad>/esr/towebp.py` (ne remplace que les images citées dans `src/`).

## 2026-12-15 — Phase 1 du client : layout (D-047)
- Audit mesuré au navigateur (scripts `shoot.cjs`, `audit.cjs`, `qa.cjs` du scratchpad, non versionnés) : cadre 1190 px, capsule 1050 px à x195 pour un contenu à x165, en-têtes 378–808 px, H1 63/81 px.
- Comparaison avec la PR 9 (worktree `git worktree add ../pr9 origin/claude/nifty-cori-luil5q`) : racine 16 px, cadre 1320, barre 60 px r14, CTA r10.
- Erreur : `git fetch` en clone superficiel ne remplissait que FETCH_HEAD ; corrigé avec `refs/heads/X:refs/remotes/origin/X`. `gh pr list` (GraphQL) refusé : `gh api repos/Amine2bxl/chaudrel/pulls`.
- Erreur : panneaux métiers au toucher, le premier appui entrait dans la page (le focus du toucher ouvrait le panneau avant le clic). Corrigé : focus pris en compte seulement s'il est `:focus-visible`.
- Écart logo / contenu de 6 px à 320 : `--nav-inset` 12 px sous 640 px, plancher 8 px du cadre de barre.
- `impeccable detect` sur pages rendues : textes 9,6–11,4 px (zoom 87,5 %) corrigés par planchers ; restent dégradé de texte, halo bronze (DA, D-042), sur-titres, colonne longue du devis (gardé tel quel).
- Dossiers locaux du client inaccessibles (aucun ordinateur joint) : références prises dans le dépôt (`docs/PHOTOS.md`, `marque/logo/`).

## 2026-12-15 — Phase 2 du client : lumière et en-têtes (D-048)
- Audit mesuré (`audit2.cjs` du scratchpad) avant : en-têtes 45–106 % de l'écran à 1440×900, 50–142 % à 390×844, H1 63 / 38 px, méthode 4 998 px. Après : 28–56 % (pages), 74 % (fiches, photo comprise) ; H1 49 / 34 px ; méthode 3 365 px.
- Bug trouvé : à l'ouverture de l'accueil, le titre sous la porte s'affichait à 47 % d'opacité. Cause : la `ViewTimeline` lit le `scroll-padding-top` (6rem, pour les ancres) et décale la frise ; à `scrollY = 0` la progression valait déjà 0,085. Correctif : `new ViewTimeline({ …, inset: '0px' })`. Mesuré après : opacité 1.
- `tone="dusk"` supprimé laissait 4 sections sans classe de ton (`.sec` perdu) : Matériaux et Méthode → page, Notre entreprise → `linen`, accueil → `charcoal`.
- Espaces insécables : « 48 h » et « d’origine : » se coupaient en fin de ligne sur téléphone (remplacés dans `src/`).
- Contrôles : `qa.cjs` (barre, Contact, menu, panneaux souris / clavier / toucher, 1920 → 320 sans débordement, aucune erreur console), captures 1440 et 390, mouvement réduit (carte finale lisible), `impeccable detect` sur fichiers (0) et pages rendues (fond crème : choix client ; colonne longue du devis : récapitulatif collant, gardé).
- Non relancé : Lighthouse.

## 2026-12-15 — Phase 3 du client : sombre doré revenu, mur éclaté (D-049)
- Restauration : `git show 3eca806:<fichier>` pour `tokens.css`, `index.css`, `Hero.jsx`, puis réapplication des valeurs de phase 2 (espacements, `t-h1` / `t-h2`, `inset: '0px'` de la ViewTimeline, repères de coin retirés). Erreur : la variante `outlineLight` n'existait plus après restauration ; remplacée par `outline`.
- Détourage du mur : `cv2.grabCut` seul gardait l'ombre crème du sol et coupait le haut du panneau de plâtre (trop proche du fond en Lab : plâtre a,b ≈ 129/137, fond 128/133). Solution : deux passes (rectangle, puis masque avec sol en fond certain et cœurs de couches en premier plan certain), union sur la zone du plâtre, deux coins de sol retirés à la main, bord adouci (érosion 2 px + flou 1,1) et couleurs de bord « dé-mélangées » du crème. Script : `<scratchpad>/cut/` (non versionné). PIL écrit le WebP avec alpha ; `responsive-images.mjs` (ImageMagick) garde l'alpha à 480 px.
- Contrôles : build 25 pages ; `heroop.cjs` (titre du hero opacité 1) ; `qa.cjs` (barre, Contact, menu, panneaux, 1920 → 320 sans débordement, aucune erreur) ; `audit2.cjs` (en-têtes 28–56 % à 1440, 23–55 % à 390) ; captures 1440 de 8 pages et 390 de la section ; focus clavier (contour or, repère allumé) ; `impeccable detect` sur les fichiers modifiés : 0.
- Non relancé : Lighthouse, aperçu Vercel (SSO), vrais appareils.
- Dossiers locaux du client : `list_computer_folders` vide ; seules les images du dépôt sont utilisées.

## 2026-12-15 — Phase 4 du client : brun nuancé, 3D, densité (D-050)
- Blender : `pip install bpy` (5.3.1, Python 3.13) dans un venv du scratchpad ; Cycles CPU 4 cœurs. Mur : ~1 min par couche à 1800 px. Matériaux : 99 vues (11 × 9) à 560 px, 40 échantillons, ~20 min.
- Erreurs Blender : faces noires sur les briques = faces coplanaires entre le noyau de mortier et la coupe des briques (ombre sur soi) ; noyau raccourci de 4 mm. Ardoises traversées par les liteaux = rotation autour du centre qui enfonçait le bas de l'ardoise ; rangs empilés à plat. Tout trop clair et délavé = lumières ~2 diaphragmes trop fortes ; `exposure -1.2` + look AgX « Medium High Contrast ».
- Erreur : `JSON int64` dans `wall-layers.py` (cast `int`). Ombre du mur 1512×1952 px : le cadre suit maintenant les couches seules, ombre recadrée et fondue (59 Ko).
- Bug toucher du mur : `pointerleave` arrive après `pointerup` au doigt et effaçait la couche soulevée ; ignoré hors souris. Page dézoomée à 605 px : un `sr-only` absolu sortait d'une liste défilante (`relative` sur la pastille).
- Erreur de reprise : `STORY` d'À propos restait en chaînes alors que le rendu lisait `{when, text}` (cartes vides) ; corrigé.
- Contrôles : build 25 pages ; débordement à 390 (isMobile) sur 12 pages : aucun ; `wall3d.cjs` (survol 1440, double appui 390) ; `mat3d.cjs` (vues qui changent au survol et au glisser, filtres, `#facade`) ; captures 1440 / 390 ; menu, feuille Contact, /liens ; `impeccable detect` : 0 ; Lighthouse mobile sur l'aperçu local : accueil 96 / 100 / 100 / 100, matériaux 94 / 100 / 100 / 100.
- Hauteurs téléphone : accueil 8 878 → 6 068 px, métiers 4 470 → 2 880, réalisations 3 461 → 2 657.
- Non vérifié : vrais appareils, aperçu Vercel (SSO), Lighthouse en production. Ordinateur du client injoignable (`list_computer_folders` vide) : Open Code, Gemini, Vibe non utilisés.


## 2026-12-15 — Phase 5 du client : nom seul, bulles, hero clair (D-051)
- Comparaison hero : `hero.webp` (villa, Unsplash, 1920×1080) posé à la place du salon le temps d'un build, captures 1440 / 390 (porte ouverte, carte finale), puis salon remis (copie de `Hero.jsx` gardée au scratchpad).
- Images du client : 10 reçues ; 6 à 10 = déjà dans le dépôt (comparaison visuelle) ; 1 à 5 copiées sous des noms parlants, variantes par `node scripts/responsive-images.mjs` (13 variantes, manifeste 46 photos). Pas d'EXIF.
- Bug trouvé (antérieur) : à 390×844 et 390×664, `elementFromPoint` sur « Devis gratuit » et le numéro du premier écran tombait sur la carte finale (opacité 0, z-4, `pointer-events-auto`). Correctif : `pointerEvents` dans les images clés de `intro` et `final`, `pointer-events-none` sur le monogramme (agrandi 34 fois, il couvrait les repères). Vérifié : tous les liens touchés au bon endroit, au départ et à la fin.
- Repères du hero : boîte au cadrage de la photo (`width: max(100%, max(100svh, 35rem) * 16/9)`, 16/9, centrée) pour que les points restent sur le plafond, la fenêtre, le mur et le parquet à toutes les tailles.
- Contrôles : build 25 pages ; débordement à 390 sur 11 pages : aucun ; `wall3d.cjs` (survol 1440, double appui 390) ; captures 1440 / 390 (accueil, métiers, réalisations, méthode, piscine, toiture) ; mouvement réduit (carte et repères visibles) ; aucune erreur console ; `impeccable detect` : 0 ; Lighthouse mobile accueil (aperçu local) 95 / 100 / 100 / 100, LCP 2,4 s, TBT 120 ms, CLS 0,002.
- Non vérifié : vrais appareils, aperçu Vercel (SSO), Safari et Firefox (animation de `pointer-events` par WAAPI testée sous Chromium seulement).


## 2026-12-15 — Phase 6 du client : polices, rectangles, méthode sur l'accueil (D-052)
- Polices : planche comparative (Prata/Albert, Gloock + Familjen, Castoro, Brygada + SUSE, Marcellus, Imbue) rendue au scratchpad avant choix ; paquets `@fontsource/gloock`, `@fontsource-variable/familjen-grotesk`, `@fontsource/castoro-titling`.
- Grain : premier essai (tuile 160 px, grumeaux) trop fort et motif visible ; second : 256 px, bruit fin + 25 % de flou doux, alpha ≤ 16/255, WebP sans perte 25 Ko (PNG 41 Ko).
- Halo de la carte : un premier dégradé (62 % × 76 % centré sur Bruxelles) dépassait le haut de la carte et laissait un bord net ; resserré à 46 % × 46 % pour s'éteindre avant les bords.
- Barre : `h-9` donnait 31,5 px (racine 87,5 % sur grand écran) ; fixé à 38 px.
- Erreur de manipulation : un `cd` dans la copie de la PR 9 a déplacé le dossier de travail ; rien n'y a été modifié, retour par chemins absolus.
- Contrôles : build 25 pages ; débordement à 390 sur 12 pages : aucun ; feuille Contact (flou 10 px, 390×664 défile, 1440 centrée) ; carte (survol Liège : 1 province allumée) ; menu « Méthode » → `/#methode` (section à 96 px du haut) ; `wall3d.cjs`, `menus.cjs`, `heroclick2.cjs`, `herorm.cjs` : OK ; aucune erreur console ; `impeccable detect` : 0 ; Lighthouse mobile accueil (aperçu local) 95 / 100 / 100 / 100, LCP 2,4 s, TBT 130 ms, CLS 0,002.
- Non vérifié : vrais appareils, aperçu Vercel (SSO), Safari et Firefox (flou du `::backdrop`).



## 2026-12-16 — Demande du client : zigzag, trio, 4K, PWA (D-054)
- Cause du flou : `imageAttrs` n'incluait pas la source dans le `srcset` (plafond 800 / 1200 w) ; corrigé (dernière entrée du manifeste = largeur de la source).
- Agrandissement : venv CPU au scratchpad (torch 2.15 cpu), modèles realesr-general-x4v3 + wdn interpolés (débruitage 0,5), tuiles 384 / marge 16, Lanczos vers 3840 px, WebP q82 m6 ; 31 photos, ~40 s à 4 min chacune ; puis `node scripts/responsive-images.mjs` (189 variantes, manifeste 52 photos). Sprites `mat3d` : bandes 4320×480 → 8640×960, vues de repos 960, alpha conservé ; `materials-3d.json` size 960. Attention : relancer `scripts/material-sprites.py` régénère en 480.
- Bugs trouvés pendant l'audit : (1) le serveur de dev ne servait pas `py-zig` (config Tailwind modifiée après son démarrage) : rangées collées, redémarrage ; (2) `ZigPhoto` en `w-fit` écrasait `.photo-cap` (largeur en % d'un parent à largeur intrinsèque) : photos de Notre entreprise invisibles ; (3) `.sec + .sec` annulait le `pt-8` du formulaire de devis : marge déplacée dans l'en-tête ; (4) « ? » seul en début de ligne : espaces insécables ; (5) bulle « Aménagement extérieur » débordait de 13 px dans une carte portrait étroite : requête de conteneur.
- Contrôles : `npm run build` 29 pages ; aperçu de production à 390 sur 13 pages : aucun débordement, aucune erreur console ; captures 440 (iPhone 16 Pro Max), 390 et 1440 (accueil, fiches, Notre entreprise, devis, réalisations, menu ouvert, pied de page) ; `impeccable detect` fichiers : 0 ; URL à 390 : seulement `gradient-text` sur `.t-accent` (bronze brossé voulu, antérieur) et des notes.
- Non vérifié : vrais appareils (iPhone, Android, Windows), Safari et Firefox (`gesturestart`, `overflow-x: clip`), aperçu Vercel (SSO), Lighthouse (non installé ici, pas relancé).

## 2026-12-23 — Retour du client : convertir (D-055)
- Message dicté, mots déformés : « Glassnode morphisme » lu glassmorphisme ; « page FaceTime pouvoir n'augure sur les autre pages facilement sur le héros » lu « depuis le hero, pouvoir naviguer facilement vers les autres pages ».
- Corrigés en route : bandeau de cookies par-dessus la navigation du hero (affiché après le hero sur l'accueil) ; onglet ouvert caché sous la barre sur téléphone ; repère « Sols » coupé par le bandeau à 1280×720 ; boutons d'en-tête sur deux lignes à 390.
- Le build réécrit `public/sitemap.xml` : le restaurer avant de fusionner ou de valider.
- Non vérifié : vrais appareils, Safari, Firefox, Lighthouse, aperçu Vercel.

## 2026-12-23 — Second retour : ultra clair (D-056)
- Mesures de l'accueil (mots, hauteur à 1440 / 390) : D-054 301, 5469 / 6300 ; D-055 917, 6568 / 9342 ; D-056 406, 4964 / 6170.
- Piège de contrôle : les captures pleine page de Chromium laissent des photos 4K vides et des accents de titre plus petits ; faux défauts, écartés par capture d'écran normale, `img.decode()` et tailles calculées.
- Contrôles : 10 routes à 1440 et 390 ou accueil de 375 à 1440 : aucun débordement, aucune image en échec, aucune erreur console.
