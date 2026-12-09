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

## 2026-12-08 — Refonte « carnet de chantier » (D-017 à D-019)
- Nouvelle DA, nav îlot de verre, dock mobile, reels, index des métiers, méthode, carte, devis 7 étapes, toutes les pages internes refaites. Build : 21 pages, sitemap 20 URLs ; `node src/data/quote.test.mjs` ok.
- Vérifié en navigateur (Playwright, pré-rendu servi par `vite preview`) à 1440, 1024, 768, 390, 320 : aucun débordement (sauf le pot de miel du devis, voulu), aucune erreur console hors `/api/lead` absent en preview.
- Bug : `.rv-veil { position: relative }` (CSS hors couche) écrasait `absolute` de Tailwind sur la 2e photo du collage → envelopper la photo dans un `div` absolu.
- Bug : `.rail` sans `overflow-x: auto` élargissait l'accueil mobile à 1117 px. Le défilement à crans ignore le padding : ajouter `scroll-px-*` égal à la marge.
- Bug : à 320 px, « AMÉNAGEMENT » débordait (index des métiers, tuiles du devis) → taille `clamp()` + flèche masquée sous 640 px.
- Corrigé (A11) : poids total des pièces jointes (`acc + f.data.length`).
- Leçon : Prettier sans config de projet repasse en guillemets doubles ; lancer avec `--single-quote --print-width 120`.

## 2026-12-08 — Retour à la DA d'origine (D-020)
- Jetons re-valués plutôt que renommés : les composants écrits pour « bande d'encre + texte papier » marchent dans `.on-dark` sans retouche.
- Bouton bronze : libellé `text-night` (le texte crème sur bronze ne passait pas le contraste) ; rangée bronze de /liens en `.on-light`.
- Faux défaut : le « à » du titre du hero manquait sur une capture pleine page ; présent à l'écran (vérifié par sonde et capture ciblée).
- Vérifié : build, `quote.test.mjs`, porte à 4 positions de défilement (1440, 390), pages à 1440/1024/390/320 sans débordement ni erreur console.


## 2026-12-08 — Matteo seul, palette crème/beige/or/blanc, réseaux, pied de page fin (D-021)
- Contraste calculé avant de choisir l'or CTA : blanc sur #AE8A56 = 3,2:1 (refusé), sur #8E6A2C = 4,9:1, sur #80612C = 5,7:1. Or profond pour le texte sur clair #7A5C2E (4,6:1 sur beige).
- Variables CSS imbriquées : une variable qui en utilise une autre est résolue là où elle est déclarée ; chaque ton (`.on-light`, `.on-dark`) redéclare donc ses `--glass-*`.
- Icônes Instagram : identifiant de dégradé via `useId()` (un `id` en double dans un menu masqué casse le dégradé).
- Bug : commentaire JSX sans `}` après remplacement scripté → « Unterminated regular expression » au build.
- Vérifié : build 21 pages, `quote.test.mjs` ok, accueil et 11 pages à 1440/1024/390/320 sans débordement (hors pot de miel du devis) ni erreur console ; porte animée à 4 positions ; menu mobile, fenêtre de contact, nav sur fond clair.

## 2026-12-09 — Base D-021 éclaircie, vrai verre, CTA rectangles (D-022)
- Essai racine claire refusé par le client : sauvegardé en `git stash` (« D-022 draft: light root + Plus Jakarta »), jamais réappliqué.
- Faux défaut : panneau métiers vide sur une capture pleine page ; image en `loading="lazy"` pas encore chargée. Vérifié par capture ciblée (image chargée, 720 px).
- Bug : suppression scriptée du chevron de `Row` coupée trop tôt (motif `      )}` trouvé dans un `cn(...)` plus profond) ; reprise à la main, build OK.
- Piège : `shoot2.cjs` / `ui.cjs` écrivent en chemin relatif ; lancés depuis le dépôt, les captures atterrissent dans le dépôt. Toujours `cd` dans le scratchpad.
- Vérifié : build 21 pages, `quote.test.mjs` ok ; accueil, /services, /methode, /a-propos, /realisations, /faq, /devis, /liens à 1440/1024/390/320 sans débordement (hors pot de miel du devis) ni erreur console ; porte animée à 4 positions (1440, 390) ; menu mobile, fenêtre de contact, nav sur fond crème.

## 2026-12-09 — Material UI sur tout le site (D-023)
- Skills MUI lus dans le dépôt officiel (`skills/*/AGENTS.md`), plugin installé : `claude plugin marketplace add mui/material-ui` puis `claude plugin install material-ui@material-ui` (à refaire par session cloud, ou à mettre dans le script d'environnement).
- Piège : `react-is@19` restait imbriqué sous `@mui/material` et `@mui/utils` malgré `overrides` ; entrées retirées du lock puis `npm install`. `npm ls react-is` : 18.3.1 seul.
- Piège : chaîne d'entrée SSR écrite en gabarit dans `scripts/prerender.js` ; `\/`, `\b` et `\3c` doivent être doublés.
- Piège : sur un composant MUI, `className="mt-9"` ou `px-*` perd contre les styles Emotion (injectés après Tailwind) ; passer par `sx`.
- Bug corrigé : la croix de la FAQ tournait avec son cadre carré (losange) ; seule l'icône tourne désormais.
- Poids : react 45,6 Ko gz, mui 64,6 Ko gz, code du site 92,5 Ko gz (avant : 45 + 93).
- Vérifié : build 21 pages, `quote.test.mjs` ok ; 9 pages à 1440/1024/390/320 sans débordement (hors pot de miel) ni erreur console ; menu mobile (ouverture, fermeture par la croix d'en-tête et Échap, focus rendu au bouton, lien qui navigue et ferme) ; fenêtre de contact (Échap, focus rendu) ; FAQ ; filtres (2 sur 6) ; parcours devis complet à 1440 et 390 (erreurs reliées par `aria-describedby`, brouillon restauré) ; anneau de focus clavier, aucune ondulation.
