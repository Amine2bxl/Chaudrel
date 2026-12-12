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

## 2026-12-12 — Finitions UI (point 9 du brief)
- Satoshi auto-hébergée via `scripts/fonts.mjs` (voir D-017) ; testé : téléchargement à froid (fichier identique à celui du kit officiel, 42 588 o) et repli hors ligne (avertissement, sortie 0).
- Bug corrigé pendant la passe : le flou du voile de navigation ne voyait pas la page. Cause : `view-transition-name` sur `<header>` en fait une « backdrop root ». Solution : le nom de transition est posé sur la rangée intérieure.
- Leçon : retirer les boîtes des rangées impose de revoir les conteneurs qui les empilaient (FAQ, provinces) sinon on garde des cadres dans la carte.
- Vérifié : `npm run build` OK (21 pages) ; détecteur impeccable 0 point bloquant ; captures 1440 et 390 (nav, voile, menu, dialogue, devis, FAQ, carte, hero) ; aucune erreur console.

## 2026-12-12 — Univers beige (PR #11)
- Fond continu `.site-ground` (dégradés radiaux en % de la page + grain PNG 3 Ko), sections transparentes ; tokens beige ; rayons 6/14 px ; footer et barre mobile sans bloc sombre.
- Hero refait (photo plein cadre, rangée des faits) ; `FactsBand` supprimé (fusionné). `PageHero` : bandeau photo par page (`PAGE_HEROES`). Planche de matières + `InteriorBand` (masqué tant que `INTERIOR.src` est vide).
- Contraste : avec l'encre #2A231D, le texte à 70 % tombait sous 4,5:1 sur la zone la plus foncée → encre #211A15 (5,04:1 au pire).
- Débordement à 390 px : la légende de planche en `nowrap` dépassait (masquée par `overflow-x: clip` mais coupée). Trouvé en masquant les éléments un à un jusqu'à ce que `body.scrollWidth` revienne à 390.
- Captures pleine page : défiler d'abord, sinon les images `loading="lazy"` restent vides.
- `scripts/responsive-images.mjs` dépend de `sips`/`cwebp` (macOS) : inutilisable sous Windows et dans le conteneur ; images IA intégrées par Claude (PIL) à la réception.
- Vérifié : build OK (21 pages), 12 routes à 1440 et 390 sans erreur console ni débordement, nav crème → encre au défilement (avec et sans réduction d'animations), focus visible, détecteur 0 point bloquant.
