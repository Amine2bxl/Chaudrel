# PROJECT_STATUS — Refonte intégrale Chaudrel

> État général et prochaine action. Mis à jour à chaque fin de lot.
> Mémoire courte : `docs/memory/STATE.md`. Plan : `docs/IMPLEMENTATION_PLAN.md`.

## Branche et point de départ

- Branche de travail : `claude/clever-shannon-vvwwuo`, partie du dernier commit de la PR #7
  (`claude/beautiful-tesla-x6r9du`, aa4f685 : maison 3D, porte du logo, devis guidé), elle-même basée sur `main` (2cfea4a).
- `main` n'est jamais modifiée ; aucune fusion, aucun déploiement sans accord explicite.
- La PR de cette branche contient donc aussi les commits de la PR #7.

## Audit initial (LOT 0, 2026-11-28)

### Technique (vérifié)
- React 18.3, Vite 5.4, Tailwind 3.4, React Router 6.30, Motion 12 (menus, fenêtre de contact). Vercel (`vercel.json` : redirections, CSP, en-têtes).
- Pré-rendu maison (`scripts/prerender.js`, esbuild + `renderToString`) : 21 pages HTML, sitemap 20 URL. Métadonnées et JSON-LD : `src/lib/seo.js`, source unique.
- `npm run build` : OK (JS 297 ko / 97 ko gzip en un seul paquet + React 45 ko gzip ; CSS 64 ko / 13 ko gzip).
- Captures 1440 px de 9 routes : aucune erreur console, aucun débordement horizontal.
- Aucun test automatisé, aucun framework de test.
- API : `api/lead.js` (Resend, honeypot, limite de débit en mémoire, pièces jointes base64 ≤ 3 Mo). Pas de vérification d'e-mail.
- Analytics : `src/lib/analytics.js`, 12 événements, aucun outil branché (no-op, pas de cookie).
- PWA : `public/sw.js` (HTML réseau d'abord, assets cache d'abord).

### Ce qui fonctionne et se garde
- Architecture données (`src/data/*`), pré-rendu, SEO par route, redirections des anciennes fiches, CSP stricte.
- Maquette 3D en CSS (`House3D`, PR #7) : légère, sans bibliothèque. Base de la maison interactive.
- Carte de Belgique (contours Eurostat), parcours de devis par étapes, repli téléphone/WhatsApp si l'envoi échoue.
- Kit de marque `marque/` et `studio/` (hors site, non touché).

### À corriger (constaté)
1. **Photos mal attribuées** : `svc-piscine.webp` (façade enduite avec panneau immobilier) illustre « Piscine » ; `svc-cuisine.webp` (porte d'entrée) illustre « Finitions intérieures » ; `svc-jardin.webp` (extension en chantier) illustre « Aménagement extérieur ».
2. **Hero = photo de banque d'images** (`hero.webp`, maison contemporaine non belge). Le brief exige une vraie réalisation.
3. **Avant/après** : aucune des trois paires `ba-*` ne montre le même lieu sous le même angle. La section ne peut pas être publiée en l'état.
4. **Brouillon du devis** : `localStorage` garde nom, téléphone, e-mail et fichiers (base64) sans limite de durée.
5. **Calcul du total des pièces jointes faux** (`reduce` qui renvoie la taille du dernier fichier).
6. Pas de vérification réelle de l'adresse e-mail ; pas de récapitulatif avant envoi.
7. Positionnement « deux fondateurs, Alberto et Matteo » partout ; le brief annonce trois responsables (Matteo, Lorenzo, Alberto) aux rôles non confirmés.
8. Glassmorphisme et cartes de verre sur toutes les sections (D-013) : contraire au brief (« éviter cartes omniprésentes, glassmorphism artificiel »).
9. Navigation sans « Notre méthode » ; pas de pages Contact, Conseils, Confidentialité séparée ; anciennes URL `/fr/*` du site historique non redirigées.
10. Métadonnées de `/` et `/services` qui annoncent cuisine, salle de bain, électricité, plomberie : métiers que le site ne présente plus.

### Dépend d'informations ou de services externes
- Coordonnées officielles, rôles des responsables, avis, assurances, garanties, délais : voir `docs/CONTENT_INVENTORY.md`.
- Envoi réel des e-mails (Resend) et vérification OTP : variables Vercel à créer (voir `docs/QA_REPORT.md`, section Configuration).
- Photos de chantiers intérieurs, piscine, jardin, portraits : voir `docs/ASSET_INVENTORY.md`.

## Avancement des lots

| Lot | Sujet | État | Commit |
|---|---|---|---|
| 0 | Audit, plan, inventaires | terminé | 279db68 |
| 1 | Design system, layout, navigation, données | terminé | ea0c7ba |
| 2 | Accueil | terminé | ea0c7ba |
| 3 | /services + maison 3D interactive | terminé | 1ae56da |
| 4 | Six pages métiers | terminé | 1ae56da |
| 5 | Réalisations, fiches, avant/après | terminé (avant/après : structure prête, aucune paire valide) | 5020734 |
| 6 | Méthode, À propos, Contact, FAQ, Conseils, légal, 404 | terminé | 570b8e5 |
| 7 | Devis : OTP, récapitulatif, notifications, sécurité | terminé, testé avec Resend simulé | f55dd04 |
| 8 | SEO, redirections, llms.txt | terminé | 570b8e5, 0b49973 |
| 9 | QA, analytics, revue indépendante | recette verte ; revues indépendantes en cours | e7ce17e |
| C | Correction DA (D-030) : identité PR #7 restaurée, pages PR #8 recomposées | terminé, recette verte | voir PR #8 |

PR brouillon : https://github.com/Amine2bxl/Chaudrel/pull/8 (contient la PR #7). Ni fusion ni déploiement.

## Statut par élément

- **Terminé** : toutes les pages du plan, maquette 3D interactive, parcours de devis, SEO, redirections, tests.
- **Fonctionnel mais non vérifié** : envoi réel des e-mails (Resend non configuré), Safari / Firefox / vrais téléphones, redirections sur Vercel.
- **En attente d'informations** : voir `docs/CONTENT_INVENTORY.md` §1 (rôles, coordonnées officielles, horaires, délai de réponse, détails des chantiers, avis) et `docs/ASSET_INVENTORY.md` (photos intérieures, piscine, jardin, avant/après, portraits).
- **Bloqué par une dépendance** : variables Vercel (`RESEND_API_KEY`, `LEAD_FROM_EMAIL`, `LEAD_TO_EMAIL`, `OTP_SECRET`), domaine relié, boîte info@.
- **Non commencé** : versions néerlandaise et anglaise (architecture prête, DD-12) ; outil d'analytics (événements prêts).

## Commandes

```
npm install
npm run build                 # build + pré-rendu + sitemap + llms.txt
npm test                      # API, données, typographie française
npm run serve:local           # dist/ + /api avec e-mails simulés (http://localhost:4174)
npm run e2e                   # parcours de devis + recette complète (Playwright requis)
```

## Correction DA (D-030, 2026-11-28)
- Règle : **PR #7 pour le langage visuel, PR #8 pour le produit.** Référence : `DESIGN.md` (système PR #7 + « Additions from the redesign »).
- Restauré : jetons, styles, primitives de verre, navigation, barre mobile, fenêtre de contact, pied de page, intro de la porte du logo et hero, faits, escalier, carrousel, carte, accordéon, bandeau de fin.
- Recomposé dans ce langage : les 16 gabarits de pages (accueil, services, 6 métiers, réalisations, fiche, méthode, à propos, contact, FAQ, conseils, article, légal ×2, liens, 404, devis).
- Gardé de la PR #8 : routes, contenus, maison 3D interactive, filtre et galerie, devis vérifié par code, SEO, redirections, tests.
- Écart volontaire : photo réelle derrière la porte au lieu de l'image de banque PR #7 (`HERO_PHOTO`).

## Prochaine action
Validation visuelle par le client (comparaison PR #7 / PR #8), photo de hero en haute définition à fournir, puis revue de sécurité indépendante et accord explicite avant toute fusion.
