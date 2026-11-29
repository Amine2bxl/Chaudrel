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

## 2026-11-21 — Schémas
- `HouseDiagram` : maison au trait Chaudrel, parties allumées. Réalisations : `partsFor(works)` (règles vérifiées sur les 6 chantiers réels). Services : `ServicesHouse` (survol d'une partie ou choix d'un métier).
- À propos : idées refusées par le client (deux rôles, carte d'identité, frise, carte) ; à reprendre avec lui.

## 2026-11-22 — Maison 3D et porte du hero
- `House3D` (src/components/sections) : repère en em, faces = `translate3d` + rotations, fenêtres/portes en enfants 2D (pas de conflit de profondeur). `rotateY` positif montre le côté gauche ; `rotateX` négatif = vu d'en haut. Caméras : [rx, ry, x, y, z].
- Hero : la porte tourne dans un conteneur `perspective: 60cqw` (door-mono en `container-type: inline-size`) pour garder la même profondeur sur mobile. Les animations CSS d'entrée et WAAPI de défilement sont sur des éléments emboîtés distincts (sinon WAAPI masque la CSS).
- Non vérifié : vrais téléphones et Safari ; en émulation iPhone headless, bords de la porte légèrement crénelés pendant la rotation.

## 2026-11-22 — Passe 6
- `.rv-veil` (Reveal) impose `position: relative` (CSS hors couche, plus fort que les utilitaires Tailwind) : un `Reveal` ne peut pas être `absolute inset-0` ; lui donner `h-full`.
- CSS hors couche (`.facts-glass`) l'emporte sur `.glass-light` (@layer components) : pratique pour surcharger un verre sans `!important`.
- House3D : allumage = `::before` de la face (sous les fenêtres) et `::after` des enfants ; Réalisations = view-timeline `--h3` (rotation puis allumage), Services = `is-live` (transition de 0,9 s).

## 2026-11-22 — Cadrage de la maquette
- Une case `overflow: hidden` devient conteneur de défilement : la view-timeline des descendants se fige. Utiliser `overflow: clip`.
- Cadrage des caméras : script Playwright (scratchpad `tune.cjs`) qui lit les `getBoundingClientRect` des faces 3D, ajuste x, y (centrage) et z (échelle perspective 80/(80-z)) jusqu'à 88 % de la case. Relancer après tout changement de géométrie.

## 2026-11-22 — Métiers épurés
- Pages métier : barre `nav[aria-label="Nos métiers"]` ; sur mobile elle défile, un `useEffect` y centre le lien `aria-current="page"` (scrollLeft, pas scrollIntoView, pour ne pas déplacer la page).

## 2026-11-22 — Intro unique, page métier, devis
- Intro : drapeau posé dès le début de l'intro (StrictMode double-monte l'effet : on ne lit que `data-intro` dans l'effet, et le nettoyage ne compte comme « vue » qu'après 300 ms).
- `PhoneIcon` (BrandIcons) n'accepte pas `size` : passer `width`/`height`.

## 2026-11-28 — Brief de refonte intégrale, LOT 0
- Branche de session alignée sur la PR #7 (fast-forward), build de référence OK (21 pages).
- Site historique www.chaudrelrenovation.be toujours en ligne : sitemap = 7 URL `/fr/*` + accueil ; galerie publique de 40 photos (`/media/images/gallery/10/big/25-68.webp`), toutes en extérieur, filigrane en haut à droite.
- Constats : photos des métiers mal attribuées (svc-piscine = façade, svc-cuisine = porte), `facade-garages.webp` agrandie depuis ~420 px, aucune paire avant/après valide, brouillon du devis avec données perso en localStorage, total des pièces jointes faux (`reduce`).
- Commande utile : `node <scratchpad>/shoot.cjs <dir> <largeur> <routes…>` (captures pleine page + erreurs console + débordement).

## 2026-11-28 — Correction DA : retour au langage PR #7 (D-030)
- Restauré depuis aa4f685 : `tokens.css`, `index.css` (moins le bloc maison, gardé dans `styles/house.css`), primitives, Navbar, MobileBar, ContactDialog, Footer, Hero, FactsBand, ProcessStairs, ProjectCarousel, SiblingBar, CTASection, BelgiumCoverage, FaqAccordion, Icons, `usePointerGlow`, `motion.js`. `motion@12.43.0` réinstallé.
- Toutes les pages recomposées (cartes de verre, rangées, pastilles) ; logique et données PR #8 inchangées.
- Test e2e site : la fenêtre de contact n'est plus un `<dialog class="sheet">` mais un `[role="dialog"]` Motion ; sélecteur mis à jour.
- Piège : `Panel` n'est pas `forwardRef` ; un `ref` doit aller sur un enveloppant (`/devis`).
- Piège : la barre `SiblingBar` paraît recouvrir le contenu sur une capture pleine page ; c'est un artefact (position collante), vérifié en viewport réel.
- `fr-typo` et Prettier se contredisent sur les lignes longues (espaces insécables) : `fr-typo --check` fait foi (`npm test`), Prettier n'est pas dans la CI.
- Contenus : « réception » → « livraison », « Souvent » → « Cela dépend », « installée depuis » → « fondée en … siège à », zone « Bruxelles et les dix provinces », `employee` retiré du JSON-LD (rôles non confirmés), « dix minutes » partout.

## 2026-11-28 — Revue de sécurité de l'API du devis
- Aucune faille critique. Corrigé : origine (`fromOwnForm`), clé de boîte (`mailboxKey`), plafonds journaliers, preuve 20 min, 2 demandes / h / adresse, compteur borné, jetons typés (`t`), PDF / MP4 contrôlés et réencodés, CSP + HSTS, serveur local sur 127.0.0.1.
- Le dépôt est **public** : plus aucune adresse personnelle dans le code ni les docs ; `LEAD_TO_EMAIL` obligatoire. L'ancienne adresse reste dans l'historique git (réécriture non faite : destructive).
- Leçon : un `fetch` en `no-cors` avec corps `text/plain` passe sans contrôle préalable ; exiger `application/json` suffit à imposer CORS.

## 2026-11-29 — Mission master, LOT 1 (audit)
- Hero de `main` = porte pilotée par le défilement (`ViewTimeline`, repli `scroll`), section de 200 vh, `hero.webp`. La branche portait l'intro automatique de la PR #7 : à remplacer au LOT 3.
- Mesures : bandeaux internes jusqu'à 464 px (1440×900) et 504 px (375×812) avant le contenu ; jusqu'à 19 cadres bordés dans des panneaux de verre (/realisations).
- `Panel` coupe `backdrop-filter` : le verre du corps des pages est un dégradé brun opaque, d'où l'effet « rectangle ».
- Essai three.js abandonné dans `7e6b3da` (géométrie et textures calculées) : ne pas refaire sans vrai modèle.
- Worktree de `main` : `<scratchpad>/main`, servi par `python3 -m http.server 4181` depuis `dist/`.

## 2026-11-29 — LOT 2 (système visuel)
- Piège : `<div className="min-h-screen bg-cream">` dans `App.jsx` et `Section tone="cream"` couvraient la couche de matière fixe (`body::before`) ; les fonds sont désormais transparents.
- Piège : `scripts/fr-typo.mjs` insère des espaces insécables dans le code (ternaires `a ? b`), sans effet sur l'exécution mais gênant pour les remplacements exacts ; utiliser une recherche tolérante (`scratchpad/rep.py`). À corriger au LOT 6.
- Mesures : bandeaux 210–252 px (1440×900), 179–326 px (375×812) ; article 354 / 448 px (titre long + chapeau).

## 2026-11-29 — Étape 1 : retour à `main`
- Repris tels quels de `origin/main` : jetons, Tailwind, `index.css` (+ bloc d'ajouts de la branche en fin), primitives, `ContactList` (Chip/Row), `MobileBar`, `Hero`, `FactsBand`, `PageHero`, `ServicesBoard`, `ProjectCarousel`, `ProcessStairs`, pages Accueil, Services, métier, Réalisations, chantier, Méthode, À propos, FAQ, Liens, 404.
- Liaisons corrigées : `service.image` est un objet (`.src`), `projectsForService`, `BRAND.team` au lieu de `founders`, `zoneLong` rétabli.
- Le pied de page ne rajoute plus le bandeau de fin : les pages de `main` le portent elles-mêmes (ajouté à Conseils et article).
- Hook React : `useState` avant tout retour anticipé (fiche chantier).
- e2e : tests de l'explorateur 3D retirés (3D en attente du LOT 4).
