# STATE

## Objectif
2026-12-12 : refonte en deux temps, sur la base de `main`. D'abord la structure (`docs/ARCHITECTURE-SITE.md`, à valider), ensuite la DA (D-031 : noir, gris foncé, brun, beige, doré ; bords très légèrement arrondis ; références client « intérieur beige, planche de matériaux, mur d'enduit, appli Azure & Oak »).

## État actuel
- 2026-12-12 : audit externe vérifié. Bloquant SEO : chaudrelrenovation.be sert encore l'ANCIEN site, et le canonical du nouveau site pointe vers lui. Il faut relier le domaine à Vercel, pas changer le canonical. Les 91 photos `chaudrel-*` ne sont pas dans le dépôt (le client va les fournir).
- PR ouvertes en parallèle (#7, #8, #9, #11 : directions concurrentes, numérotation des décisions jusqu'à D-030). Le client repart de `main`.
- 2026-11-21 : PR #3 puis PR #4 fusionnées dans `main` (refonte + passe 2 + kit de marque) — `main` = nouveau site.
- Ancien `main` figé : branche `archive/site-v2-avant-refonte` (78795e9) et PR #5 (draft) qui restaure l'ancien site ; ne la fusionner que pour revenir en arrière. Tag impossible (proxy Git refuse les tags).
- Logo client vectorisé : `marque/logo/*.svg`, monogramme dans `src/components/ui/Logo.jsx`.
- 2026-11-21 (PR #6) : `brand/` → `marque/` (par support) + `studio/` (modèle réutilisable : `generer.cjs` lit `marque/marque.json`, `coffret.cjs`, `ETAPES.md` A → Z). Bug corrigé : la CSP bloquait les polices auto-hébergées en production (font-src 'self').
- Coffret : certificat de réalisation (PDF) + page `/c/#id.clé` chiffrée (AES-GCM, clé seulement dans le QR) ; fiches clients dans `marque/coffret/chantiers/` (hors Git, dépôt public).
- Système documenté : `DESIGN.md`, `.impeccable/design.json`, brief `.impeccable/surfaces/`.
- Kit de marque livré (PR #4, choix client ; aujourd'hui dans `marque/`) : logos PNG/PDF/variantes, carte Canva exportée, t-shirts noirs (or métallisé, crème + bronze), fiche Google, réseaux, charte PDF, papier à en-tête, signatures e-mail ; régénération `node brand/outils/generer.cjs`.

## Décisions clés
- D-001 : kit de marque dans `brand/` — seul dépôt accessible.
- D-002 : réécriture libre, zéro invention.
- D-003 : cible = propriétaires, rénovations complètes.
- D-004 : direction « La porte qui s'ouvre » — choisie par le client parmi 3 maquettes.
- D-005 : Motion limité aux menus/dialogue ; Lenis retiré (D-008).
- D-008 : perf d'abord — défilement natif, animations CSS/WAAPI sur la carte graphique, rien à l'arrêt.
- D-009 : palette sombre dominante adoucie (choix client), crème en encarts.
- D-006 : crème/nuit/bronze, Prata + Albert Sans — relevés sur le logo.
- D-007 : photo d'ambiance (stock) gardée derrière la porte, jamais légendée comme chantier.

- D-013 : un seul bloc pour tout le corps du site = la carte de verre de /liens (`Panel` + `Row` + `GroupLabel`) ; titres seuls (ni sous-titre, ni intro, ni fil d'Ariane) ; même bandeau « Parlons de votre projet. » en fin de page.
- Passes 3 et 4 (branche de session, PR #6) : icônes Chaudrel (lucide-react retiré), grille éditoriale des chantiers, escalier des 4 étapes, puis passe 4 : fenêtre de contact au visuel de /liens, carte de Belgique en verre (provinces qui s'allument), faits/métiers/fondateurs/méthode/FAQ/pages métier et chantier sur la carte de verre ; bloc « Quel est votre projet ? » et présélection `?projet=` retirés.

- D-014 : `marque/` (client) + `studio/` (modèle générique, piloté par `marque.json`) ; site à la racine (Vercel inchangé).
- D-015 : page de remerciement privée = statique chiffrée, clé dans le fragment du QR ; rien de personnel dans le dépôt public.
- D-016 : domaine principal = chaudrelrenovation.be (choix client) ; chaudrel.be et www redirigent vers lui.
- D-031 : DA beige / brun / gris foncé / noir + doré, bords très légèrement arrondis ; structure repensée avant le visuel (choix client 12/12).

## Prochaines étapes
0. Refonte de A à Z via `docs/PROMPT-REFONTE.md` (D-031, D-032), avec les photos du client ; réponses attendues : métiers (cuisine, salle de bain, châssis), conception, données des chantiers, sens de « nos relations ».
1. Vérifier le site en production après le déploiement de `main`.
1b. Recevoir de vraies paires avant/après (même point de vue) → `beforeAfter` dans projects.js.
2. Carte de visite : copie Canva enregistrée (mise en page d'origine, logo CR, QR doré vers chaudrelrenovation.be/devis) ; PDF dans `marque/carte-de-visite/` sans fonds perdus (à ajouter à l'export Canva « PDF impression »). Scanner le QR doré avec plusieurs téléphones avant impression.
2c. Domaine chaudrelrenovation.be : l'acheter si besoin, le relier au projet Vercel, créer la boîte info@chaudrelrenovation.be AVANT de fusionner la PR #6.
2d. T-shirt photo : Higgsfield à 0 crédit ; générer le t-shirt vierge dans Grok ou Gemini (Nano Banana), puis poser le vrai logo.
2b. Renseigner `avisGoogle` dans `marque/marque.json` dès que la fiche Google existe ; valider le contenu physique du coffret.
3. Remplacer `public/photos/hero.webp` par une vraie photo de chantier.

## Questions ouvertes
- Fichier vectoriel natif du logo disponible chez le graphiste ?
- Horaires réels, avis Google, chiffres validés (voir docs/VERIFICATION.md).
