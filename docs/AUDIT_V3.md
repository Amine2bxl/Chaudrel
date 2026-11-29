# AUDIT V3 — Mission master « évolution complète » (LOT 1)

> 2026-11-29. Audit fondé sur le code réel. Aucune modification du site n'a été faite pour ce lot.
> Branche de travail : `claude/clever-shannon-vvwwuo` (PR #8, brouillon). `main` non touchée.
> Preuves (captures, mesures) : scratchpad de session ; les chiffres cités ci-dessous ont été mesurés dans Chromium.

Légende priorité : **P0** bloquant / identité, **P1** fort impact, **P2** amélioration, **P3** finition.

---

## 1. État réel du projet

### 1.1 Git
| Branche | Dernier commit | Rapport à `main` | Rôle |
|---|---|---|---|
| `main` | 2cfea4a (21/11) « Merge PR #6 » | — | **référence du Hero** (V2 + porte au défilement) |
| `claude/beautiful-tesla-x6r9du` | aa4f685 (22/11) | +15 | PR #7 : maison 3D CSS, intro automatique de la porte |
| `claude/clever-shannon-vvwwuo` | 0b98726 (28/11) | +31 | PR #8 : PR #7 + refonte produit (devis vérifié, 6 métiers, SEO…) |
| `feature/chaudrel-premium-3d` | dbbf91e (13/11) | +10 / −24 | essai three.js + GSAP abandonné (« v6 sans 3D ») |
| `claude/chaudrel-complete-refonte` | c7b8bc2 | +1 | brief seul |
| `claude/restaurer-site-v2`, `archive/site-v2-avant-refonte`, `v1`, `claude/pr-copie-main-v1-r9ybeo`, `claude/jolly-lovelace-o4nqy4`, `claude/caveman-speech-tokens-f3a8lx` | anciennes | derrière `main` | historiques, rien à reprendre |

État local : arbre propre, aucune modification non commitée. Rien n'est supprimé, aucun reset.

### 1.2 Hero de `main` (référence à protéger)
- **Fichier** : `src/components/sections/Hero.jsx` (`main`), styles `.door-*` dans `src/index.css`, logo `src/components/ui/Logo.jsx` (`MONO_VIEWBOX`, `DOOR_POINTS`, `LETTERS_PATH`, `BronzeGradient`).
- **Structure** : section `.door-hero` de 200 % de hauteur (1800 px à 1440×900 ; 1624 px à 375×812), scène collante `100svh`. Couches : photo, voile dégradé, aplat de nuit percé de la porte (SVG `evenodd`), lettres CR crème, panneau bronze, halo, promesse « Du premier plan à la dernière clé. » (mots qui montent, 650 ms + 55 ms/mot), barre de verre (Devis gratuit · téléphone · WhatsApp), repères de coin, carte finale « Bienvenue chez vous. ».
- **Animation** : **pilotée par le défilement** (Web Animations sur `ViewTimeline` native ; repli : écouteur `scroll` passif + `requestAnimationFrame`). Zoom `scale` jusqu'à ×34 centré sur la porte, panneau qui s'efface, photo qui se resserre de 1,14 à 1. Aucun travail à l'arrêt. `prefers-reduced-motion` : état final direct.
- **Ressource** : `/photos/hero.webp` (1920×1080, image d'ambiance de banque, commentée « jamais légendée comme un chantier »).
- **Dépendances** : aucune bibliothèque (Motion n'est pas utilisé par le Hero), `usePointerGlow`, `imageAttrs`.
- **Vérifié** : 1440 et 375, aucune erreur console, séquence complète (5 positions de défilement).
- **Écart avec la branche** : la branche porte le Hero de la PR #7 (intro **automatique** au chargement, porte qui pivote, `pf-4` derrière la porte). **Il faut revenir au Hero de `main`** (LOT 3).
- **Contenus du Hero de `main` en conflit avec les règles actuelles** (décision requise, voir §16) :
  1. « Alberto et Matteo suivent chaque chantier » (règle : Matteo seul).
  2. « Réponse sous 48 h » (délai non validé, `PENDING.responseTime = false`).
  3. Téléphone du Hero = `BRAND.phones[0]` ; sur `main` c'est le numéro d'Alberto (+32 477…).
  4. « Façades, toitures, châssis… » : ancienne liste de métiers.

### 1.3 Ce que la branche apporte (à conserver)
Routes et contenus des 6 métiers, `/contact`, `/conseils` (5 articles), `/confidentialite`, redirections `/fr/*`, maison 3D CSS interactive (`House3D`, `HouseExplorer`), filtre et galerie des réalisations, devis avec code e-mail (HMAC sans base), récapitulatif, sécurité durcie (revue indépendante), SEO par route, 24 tests unitaires + 2 suites e2e (30 routes × 3 largeurs, axe AA).

---

## 2. Architecture technique (vérifiée)
- React 18.3, Vite 5.4, Tailwind 3.4, React Router 6.30, **Motion 12** (menus, fenêtre de contact). Pas de three.js, pas de GSAP.
- Pré-rendu maison `scripts/prerender.js` (esbuild + `renderToString`) : 30 pages + 404, sitemap 28 URL, `llms.txt`.
- API Vercel : `api/otp.js`, `api/lead.js`, `api/_lib/{security,mail}.js` (Resend). **Aucun stockage** : la demande n'existe que dans l'e-mail.
- Poids : JS 354 ko (114 ko gzip) **en un seul paquet** (toutes les pages, devis compris) + React 141 ko ; CSS 14 ko gzip ; photos 3,9 Mo (19 sources + variantes 480/800/1200).
- PWA `public/sw.js`, CSP stricte `vercel.json` (HSTS ajouté).
- Tests : `npm test` (24), `npm run e2e` (Playwright).

## 3. Inventaire des pages (branche)
| Route | Gabarit | État |
|---|---|---|
| `/` | Hero PR #7, FactsBand, carrousel, 6 métiers + 3D, approche, étapes, carte, équipe | Hero à remplacer par `main` ; bloc sous le Hero à reconstruire |
| `/services` | explorateur 3D + fiche + 6 cartes | 3D à refaire (LOT 4) |
| `/services/:slug` ×6 | barre métiers, photo \| 3D, valeur, postes, approche, chantiers, FAQ | bon squelette ; compositions répétitives |
| `/realisations`, `/realisations/:slug` ×6 | cartes photo \| 3D ; fiche + galerie | photos sous-exploitées |
| `/methode`, `/a-propos`, `/contact`, `/faq`, `/conseils` (+5), `/mentions-legales`, `/confidentialite`, `/liens`, 404 | cartes de verre | bandeaux trop hauts, cartes uniformes |
| `/devis` | 3 étapes + code + récapitulatif | à transformer en QCM adaptatif 8 étapes |

## 4. Inventaire des composants
- **Chrome** : `Navbar` (capsule de verre), `MobileBar`, `ContactDialog` (Motion), `Footer` (+ `CTASection` partout sauf devis/contact/liens).
- **Primitives** (`src/components/ui/index.jsx`) : `Panel` (verre), `Button`, `Section`, `SectionHeading`, `Figure`, `PhotoSlot`, `Breadcrumbs`, `Media`.
- **Rangées** (`layout/ContactList.jsx`) : `Row`, `Chip`, `GroupLabel`, `FounderRows`, `ContactRows`.
- **Sections** : `Hero`, `FactsBand`, `PageHeader`, `ProjectCarousel`, `ProcessStairs`, `BelgiumCoverage`, `FaqAccordion`, `Gallery`, `BeforeAfter`, `SiblingBar`, `Testimonials` (non publié), `House3D`, `HouseExplorer`.

## 5. État de la direction artistique
- Identité Chaudrel présente (logo CR, porte bronze, Prata + Albert Sans, nuit chaude, verre). Correcte, mais **exécution plate** :
  - **Palette monotone** : tous les fonds sont des bruns chauds de même teinte (page `#231E1A`, surface `#2C2621`, profond `#1A1613`, texte `#EAE0D3`, bronze `#AE8A56`). Aucun gris minéral, aucune respiration « pierre ».
  - **Faux verre** : `Panel` désactive `backdrop-filter` (`[backdrop-filter:none]`). Dans le corps des pages, le « verre » est un dégradé brun opaque à 86 → 66 % posé sur un aplat brun : rien ne passe derrière. Résultat : des rectangles bruns à bord clair, pas de la matière. Seuls la navigation, la barre et la carte du Hero sont de vrais verres (sur photo).
  - **Une seule intensité de verre** (`glass-light` partout, `glass-dark` sur photo) ; pas de verre minéral, pas de verre photographique dédié.

## 6. Défauts visuels
| # | Où | Problème | Impact | Correction | Prio |
|---|---|---|---|---|---|
| V1 | `FactsBand.jsx` (sous le Hero) | Plaque étroite de 4 faits en petit texte (14 px) ; sur mobile, liste verticale serrée sous un logo isolé ; sur `main`, contient « Réponse sous 48 h » et « Alberto ou Matteo » | Le premier bloc après le Hero n'apprend presque rien au visiteur | Reconstruction complète (LOT 2) : voir §15 | P0 |
| V2 | `PageHeader.jsx` | Contenu repoussé à **294–464 px** sur 900 à 1440 ; **220–504 px** sur 812 à 375 (article : 504 px, soit 62 % de l'écran) ; + 64 px de `pt-block` | Le contenu utile sort du premier écran | Bandeau compact : titre + chapeau court, porte réduite, hauteur cible ≤ 240 px desktop / ≤ 200 px mobile | P0 |
| V3 | `index.css` `.glass-light` + `Panel` | Verre sans flou ni fond à traverser | Aspect « rectangle transparent » | Système de surfaces : fond de page avec matière (lumière, grain, photo) + 3 verres + bronze | P0 |
| V4 | Toutes pages | Cartes dans des cartes : `Row`/détails bordés `bg-shell` dans un `Panel` : 19 sur /realisations, 14 sur /devis, 13 sur /a-propos, 12 sur /faq (mesuré) | Cadres imbriqués, bruit visuel | Une seule surface par groupe ; rangées sans fond, séparées par filets ou espace | P1 |
| V5 | Pages internes | Même composition partout : titre Prata + `Panel` pleine largeur | Monotonie, photos réduites | Compositions par fonction (asymétrie, photo pleine hauteur, verre photographique sur image) | P1 |
| V6 | Réalisations | Photo et maquette 3D à parts égales dans chaque carte | La preuve (photo réelle) perd la moitié de sa place | Photo dominante, 3D en vignette ou retirée des cartes | P1 |
| V7 | Palette | Brun / doré partout, bronze sur chaque libellé (`text-gold-light`) | Lourd, daté | Palette minérale (§15) ; bronze réservé à l'action et à la sélection | P0 |
| V8 | Photos | Sources 900–1400 px, `facade-garages` agrandie depuis ~420 px | Flou en grand | Ne pas dépasser la taille native ; demander des originaux | P1 |

## 7. Défauts UX
| # | Où | Problème | Correction | Prio |
|---|---|---|---|---|
| U1 | Hero (branche) | Intro automatique qui bloque le défilement (geste = saut à la fin) | Revenir au Hero de `main` piloté par le défilement | P0 |
| U2 | `/services` | Exploration libre de la 3D comme mode principal ; brief : narration guidée | Séquence au défilement + liste accessible (LOT 4) | P1 |
| U3 | `/devis` | 3 étapes denses ; pas de questions par métier ; pas de province ; « Immeuble », « Plusieurs prestations », « Travaux intérieurs » absents ; budget sans « Je ne connais pas encore » | QCM 8 étapes adaptatif (LOT 5) | P1 |
| U4 | Contacts | Deux numéros et trois prénoms visibles ; WhatsApp = numéro d'Alberto | Matteo seul (§8 du brief) — voir décision D2 | P0 |
| U5 | Navigation | `main` : FAQ dans la barre ; branche : Notre méthode | Garder la branche (méthode = réassurance), FAQ en pied et sur les pages | P3 |
| U6 | Mobile | Barre d'action fixe + bandeaux hauts : peu d'espace utile au premier écran | Bandeaux compacts (V2) | P1 |

## 8. Défauts fonctionnels
| # | Où | Problème | Correction | Prio |
|---|---|---|---|---|
| F1 | `api/lead.js` | Aucune sauvegarde : si la boîte de réception perd le message, la demande est perdue ; pas de référence de dossier | Stockage des demandes + référence (décision D5) | P1 |
| F2 | Pièces jointes | Plafond 3 Mo au total (limite de corps Vercel 4,5 Mo) ; envoyées en pièce jointe d'e-mail | Envoi direct vers un stockage privé (URL signée), lien sécurisé dans l'e-mail | P1 |
| F3 | E-mails | Textes en dur dans `api/lead.js` ; aucun modèle de suivi | Modèles centralisés + déclenchement manuel (décision D6) | P1 |
| F4 | Double soumission | Bouton désactivé pendant l'envoi, mais pas d'identifiant d'idempotence | Clé d'idempotence par dossier | P2 |
| F5 | Envoi réel | Resend non configuré ; non testé en conditions réelles | Variables Vercel (côté client) | P0 avant mise en ligne |

## 9. Défauts techniques
| # | Où | Problème | Correction | Prio |
|---|---|---|---|---|
| T1 | `vite.config.js` / `App.jsx` | Un seul paquet JS pour tout le site | Découpage par route (`React.lazy`) **avant** toute 3D | P1 |
| T2 | `House3D` (CSS 3D) | Plans plats, aucune matière, rendu « maquette » | Remplacement (LOT 4) | P1 |
| T3 | `Panel` | `backdrop-filter` coupé pour la performance → faux verre | Flou réel seulement là où un fond le justifie ; sinon matière sans flou mais assumée | P1 |
| T4 | Hero branche | 2 implémentations divergentes (main / PR #7) | Une seule : celle de `main` | P0 |

## 10. État du SEO
- **Bon** : `<title>` et description par route (ex. « Toiture : charpente, couverture, zinguerie \| Chaudrel »), JSON-LD (LocalBusiness, Service, FAQPage, Article, ContactPage), hreflang, sitemap 28 URL, `robots.txt` (bloque `/api/`, `/c/`), `llms.txt`, redirections 301 `/fr/*`, H1 unique par page, alt renseignés.
- **À améliorer** : H1 de l'accueil = slogan (« Du premier plan à la dernière clé. ») — acceptable car le `<title>` porte le sens, mais un H2 descriptif doit suivre immédiatement (bloc sous le Hero) ; textes des pages métiers courts (200 à 270 mots mesurés dans `<main>`, titres et listes compris) ; maillage interne métier ↔ réalisations ↔ conseils à renforcer ; Core Web Vitals à mesurer de nouveau après la 3D.
- Interdit : pages locales artificielles.

## 11. Ressources disponibles
- **Photos réelles** (`public/photos`) : 18 extérieurs (briques, châssis, portes, façades enduites, toitures, allée, garages, extension en chantier). Aucune intérieure, aucune piscine, aucun jardin fini, aucune paire avant/après valide.
- **Image d'ambiance** : `hero.webp` (banque d'images, Hero de `main`).
- **Logo** : `public/logo-cream.svg`, `logo-ink.svg`, tracés dans `Logo.jsx` ; kit complet dans `marque/` (logo, carte, coffret, réseaux, signature e-mail `public/email/signature-logo.png`).
- **Typographies** : Prata, Albert Sans (variable), Marcellus (mot CHAUDREL), locales.
- **Historique 3D** : essai three.js (`7e6b3da`) avec géométrie et textures **calculées** — abandonné ; utile seulement comme mise en garde.

## 12. Ressources manquantes
| Ressource | Pour | Qui |
|---|---|---|
| Modèle 3D architectural professionnel (GLB) ou rendu Blender | LOT 4 (réalisme demandé) | à commander ou acheter (décision D4) |
| Textures PBR et HDRI | LOT 4 | disponibles gratuitement (licence CC0 : Poly Haven, ambientCG) |
| Photos intérieures, piscine, jardin, portrait de Matteo, originaux haute définition | pages métiers, 3D, À propos | Chaudrel |
| Numéro WhatsApp de Matteo (ou confirmation du numéro actuel) | contact public | Chaudrel |
| Adresse officielle de réception des demandes (`info@…`) | devis, e-mails | Chaudrel |
| Compte de stockage (si D5 = oui) | dossiers et fichiers | toi (création de compte) |

## 13. Risques techniques
| Risque | Gravité | Parade |
|---|---|---|
| Réalisme 3D en temps réel sur mobile (poids, chauffe, batterie) | élevée | images de rendu pré-calculées pour mobile, 3D temps réel seulement sur appareils capables ; chargement à la demande |
| Refaire « maison propre » faute de vrai modèle (déjà arrivé : `7e6b3da`) | élevée | ne pas commencer le LOT 4 sans ressource validée |
| three.js ≈ 150 ko gzip + modèle 1–4 Mo | moyenne | paquet séparé, Draco/Meshopt + KTX2, après découpage par route |
| `ViewTimeline` absent de Safari/Firefox | moyenne | le Hero de `main` a déjà le repli `scroll` ; même schéma pour la 3D |
| Stockage de données personnelles (RGPD) | moyenne | région UE, accès privé, durée de conservation, mentions de confidentialité |
| Composants 21st.dev : code **payant** à l'extraction, écrits en TS/shadcn | faible | s'en inspirer (aperçus gratuits) et écrire nos composants ; achat seulement avec accord |
| Limites par IP derrière le proxy Vercel non vérifiées | faible | test sur une prévisualisation configurée |

## 14. Dépendances à envisager
| Dépendance | Usage | Verdict |
|---|---|---|
| `three` (+ `@react-three/fiber`, `@react-three/drei`) | 3D temps réel | **si** D4 retient le temps réel ; chargées à la demande |
| `gsap` + ScrollTrigger | narration au défilement | **non** a priori : `ViewTimeline` + repli (déjà utilisés par le Hero de `main`) et Motion suffisent ; à réévaluer au LOT 4 |
| `@supabase/supabase-js` ou `@vercel/blob` | dossiers, fichiers | selon D5 |
| 21st.dev | inspiration (verre liquide, étapes, révélation de texte) | aucune installation ; adaptation maison |

---

## 15. Plan d'intervention en six lots

Règles communes : branche `claude/clever-shannon-vvwwuo` (PR #8 brouillon), aucun commit sur `main`, aucune fusion, aucun déploiement. Cycle par lot : audit → plan → code → tests → revue → corrections → tests → validation. Tests à 1440, 1024, 768, 375 ; e2e et axe à chaque lot.

### LOT 2 — Design system et bloc sous le Hero
- **Palette minérale** (tokens `src/styles/tokens.css`, `tailwind.config.js`) : charbon (fond), graphite (surfaces), ardoise (profond), gris minéral (intermédiaire), pierre (respiration), ivoire (texte), bronze (action, sélection), doré chaud (détails rares). Contrastes AA vérifiés par script.
- **Surfaces** : verre fumé (panneaux principaux), verre photographique (sur image, vrai flou), verre minéral (surfaces secondaires, sans flou, grain léger), état bronze (sélection). Un fond de page avec matière (lumière directionnelle, grain) pour que le verre ait quelque chose à traverser.
- **Composants de référence** : `Panel` refondu (variantes par fonction), `Row` sans fond dans un panneau, `PageHeader` compact.
- **Bloc sous le Hero** (remplace `FactsBand`) — fonction : répondre en 5 secondes à « qui, quoi, où, comment commencer » juste après la promesse.
  - Proposition : bandeau horizontal en verre fumé posé à cheval sur la fin du Hero ; à gauche une phrase descriptive (H2 SEO : « Entreprise de rénovation à Schaerbeek, dans toute la Belgique »), au centre les six métiers en accès direct (icône + nom, lien vers la page), à droite l'action (devis) et Matteo joignable. Mobile : phrase, puis métiers en défilement horizontal, puis action.
  - Faits non validés retirés (48 h).
- Fichiers : `tokens.css`, `index.css`, `tailwind.config.js`, `ui/index.jsx`, `layout/ContactList.jsx`, `sections/PageHeader.jsx`, `sections/FactsBand.jsx` (remplacé), `DESIGN.md`.
- Validation : planche de référence (captures 1440/375) approuvée par toi avant application aux pages.

### LOT 3 — Hero de `main` et accueil
- Restaurer **à l'identique** `Hero.jsx` de `main` (défilement, `hero.webp`, carte finale), en ne touchant qu'aux textes validés par toi (D1). Vérifier les animations, le repli sans `ViewTimeline`, la réduction des animations.
- Accueil recomposé avec le nouveau système : bloc sous le Hero, réalisations (photo dominante), métiers, méthode, zone, Matteo, clôture.
- Fichiers : `sections/Hero.jsx`, `index.css` (`.door-*`), `pages/Home.jsx`, sections associées.
- Validation : séquence du Hero identique à `main` (captures comparées), aucun saut de mise en page.

### LOT 4 — Maison 3D (après décision D4)
- Étude de faisabilité courte sur le modèle retenu, puis : maison trois-quarts, coupe partielle, matériaux PBR (CC0), éclairage HDRI + ombres, caméra en 8 temps au défilement, zones (toiture, façade, garage, intérieur, terrasse, jardin, piscine) avec panneau de verre, photo réelle et lien métier.
- Mobile : images pré-rendues ou scène allégée ; sans WebGL / réduction des animations : séquence d'images fixes et liste.
- Fichiers : `sections/House3D.jsx` (remplacé), `sections/HouseExplorer.jsx`, `styles/house.css`, nouveau dossier `src/three/`, `pages/Services.jsx`, `pages/Home.jsx`, `vite.config.js`.
- Validation : 60 i/s sur ordinateur, pas de régression LCP > 10 %, mémoire libérée au démontage, rendu approuvé par toi.

### LOT 5 — Pages internes, devis QCM, e-mails
- Pages : bandeaux compacts, compositions variées, photos dominantes ; Matteo seul partout (site, JSON-LD, e-mails, FAQ).
- Devis : 8 étapes (nature, bien, localisation + province, détails conditionnels par métier, budget avec « je ne sais pas » / « je préfère ne pas dire », délais, documents, coordonnées), brouillon, récapitulatif modifiable, vérification e-mail conservée, idempotence.
- Serveur : selon D5 (dossier + référence + fichiers privés) ; modèles d'e-mails centralisés selon D6.
- Fichiers : `pages/*.jsx`, `data/quote.js` (+ questions par métier), `api/lead.js`, `api/otp.js`, nouveaux `api/_lib/templates/*`, `tests/*`.
- Validation : parcours complet e2e par métier, erreurs serveur simulées, envoi réel sur prévisualisation configurée.

### LOT 6 — Finition et validation
Revue visuelle complète, 4 largeurs, clavier, contrastes, CWV mobile, sécurité (uploads, stockage), e-mails réels, 3D, rapport final.

---

## 16. Décisions qui te reviennent
| # | Question | Recommandation |
|---|---|---|
| D1 | Textes du Hero de `main` en conflit (Alberto, « 48 h », numéro d'Alberto, ancienne liste de métiers) : corriger ces seuls textes ? | Oui : remplacer par Matteo, retirer « 48 h », liste des six métiers. Composition et animation inchangées. |
| D2 | Le WhatsApp public (`32477273118`) est le numéro d'Alberto. | Fournir le WhatsApp de Matteo ; à défaut, WhatsApp retiré et téléphone de Matteo seul. |
| D3 | Garder `hero.webp` (image d'ambiance de banque) comme sur `main` ? | Oui, puisque `main` est la référence ; jamais légendée comme chantier. |
| D4 | Modèle 3D : (a) commander / acheter un modèle architectural (budget à fixer) ; (b) modéliser nous-mêmes en code avec textures CC0 (réalisme moyen, déjà échoué une fois) ; (c) rendus pré-calculés (Blender) joués au défilement. | (a) + (c) pour mobile ; (b) seulement comme repli. **Aucun achat sans ton accord.** |
| D5 | Stocker les demandes et fichiers (Supabase UE ou Vercel Blob, comptes gratuits à créer par toi) ou rester sur l'e-mail seul ? | Stocker (référence de dossier, fichiers > 3 Mo, rien de perdu). |
| D6 | Modification des e-mails par Chaudrel : (a) fichiers de modèles dans le dépôt (modif. par un développeur) ; (b) table de modèles + petite page privée pour envoyer les suivis depuis un dossier. | (a) au LOT 5, (b) seulement si Chaudrel doit envoyer lui-même les suivis. |
| D7 | 21st.dev : le code des composants est payant à l'extraction. | Inspiration seulement, composants écrits pour Chaudrel. |
| D8 | Branche : continuer sur `claude/clever-shannon-vvwwuo` (PR #8) ? | Oui : elle contient tout le produit ; le Hero de `main` y sera réintégré. |
| D9 | Ton ancienne adresse Gmail reste dans l'historique public du dépôt. | À décider : réécriture d'historique (destructive) ou non. |
