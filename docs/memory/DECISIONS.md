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
- Date : 2026-11-21 · Statut : acceptée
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
- Date : 2026-11-21 · Statut : acceptée
- Décision : crème #FCF4EC, encre #24221E, nuit #191714, bronze #AE8A56 (+ #7D6035 lisible sur crème, #C9A876 sur nuit) ; Prata (titres, proche du monogramme) et Albert Sans (proche du wordmark).
- Alternatives écartées : Bodoni Moda (contraste trop fin), Montserrat (trop large en texte courant).
- Conséquences : noms Tailwind inchangés (cream, ink, bark, gold…), seules les valeurs ont changé.

## D-007 — Photo d'ambiance du hero
- Date : 2026-11-21 · Statut : acceptée (provisoire)
- Contexte : `hero.webp` est une photo de banque d'images, pas un chantier.
- Décision : le client garde cette photo d'ambiance ; aucune légende ne la présente comme un chantier Chaudrel.
- Conséquences : à remplacer dès qu'une vraie photo de qualité existe (docs/VERIFICATION.md).

## D-008 — Performance d'abord, rien à l'arrêt
- Date : 2026-11-21 · Statut : acceptée (remplace la partie Lenis de D-005)
- Contexte : demande client « 120 fps partout, aucune énergie, chargement ultra rapide », effet « cage » du hero.
- Décision : défilement natif (Lenis retiré), entrées en CSS, hero et cartes pilotés par ViewTimeline / animation-timeline, polices auto-hébergées, variantes d'images 480/800/1200, plus aucune boucle infinie.
- Conséquences : 0 callback rAF et ~1 ms CPU sur 5 s au repos (mesuré) ; Motion ne sert qu'aux menus, dialogue et pastille de navigation.

## D-009 — Sombre dominant adouci
- Date : 2026-11-21 · Statut : acceptée (choix client parmi 3)
- Statut mis à jour 2026-12-12 : remplacée par D-019 (univers beige).
- Décision : page #231E1A, texte #EAE0D3 (12,7:1), sections profondes #1A1613, crème seulement en encarts. Rôles Tailwind inchangés, inversés à la racine ; `.on-dark` / `.on-light` restaurent le sens premier.
- Conséquences : tout `text-cream` doit vivre dans un bloc `.on-dark` ; libellés sur bronze en `text-bark`.

## D-010 — Hero court, cartes empilées, avant/après à poignée
- Date : 2026-11-21 · Statut : acceptée (choix client)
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
- Date : 2026-11-21 · Statut : acceptée (choix client par QCM)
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

## D-017 — Satoshi pour tout le texte, téléchargée au build
- Date : 2026-12-12 · Statut : acceptée (choix client : « Satoshi partout »)
- Contexte : point 9 du brief (finitions UI) demande Satoshi Medium pour la nav et les boutons. Trois polices sur un site = trop.
- Décision : Satoshi (Fontshare, variable 300-900) remplace Albert Sans pour tout le texte du site ; Prata reste pour les titres. La licence ITF FFL autorise l'auto-hébergement mais interdit la publication dans un dépôt public (§ 02) : `scripts/fonts.mjs` télécharge le woff2 officiel au `dev`/`build` dans `public/fonts/` (ignoré par Git), avec contrôle de signature `wOF2`.
- Alternatives écartées : commiter le fichier (violation de licence, dépôt public) ; API Fontshare en direct (requête tierce, CSP à ouvrir, IP des visiteurs envoyées hors UE).
- Conséquences : si Fontshare ne répond pas au build, le site part avec system-ui (avertissement dans les logs Vercel) → relancer le déploiement. Le kit de marque (`marque/`, `studio/`) reste en Albert Sans (hors périmètre) ; la dépendance `@fontsource-variable/albert-sans` reste pour `studio/coffret.cjs`.

## D-018 — Précision architecturale : rayon 2 px, filets, presque pas d'ombre
- Statut mis à jour 2026-12-12 : partie « rayon 2 px » remplacée par D-019 (6 px / 14 px) ; filets et ombres rares conservés.
- Date : 2026-12-12 · Statut : acceptée (brief client, point 9)
- Décision : un seul rayon `--r: 2px` (boutons, champs, cartes, fenêtres, photos) ; plus de pilules ; seuls les points-repères, la radio et la poignée de l'avant/après restent ronds. Pas de boîte dans une boîte : rangées, FAQ et provinces deviennent des lignes séparées par des filets dans la carte. Ombres retirées des boutons et des cartes de page ; ombre courte seulement sur ce qui flotte (dialogue, carte du hero, barre mobile). Bord bronze qui suivait le pointeur retiré.
- Navigation : barre pleine largeur sur la grille de la page, liens centrés (grille 1fr/auto/1fr), transparente en haut puis voilée au défilement (CSS `animation-timeline`), CTA « Demander un devis » en filet bronze (ne concurrence pas le hero).
- Remplace : la partie « Controls are pills / 24-32 px » de D-006 et du DESIGN.md d'avant.
- Hero : seulement les rayons modifiés ; la photo de référence (intérieur contemporain sombre) et les points 1 à 8 du brief restent à recevoir.

## D-019 — Univers beige : dégradé continu, rayons doux, symétrie
- Date : 2026-12-12 · Statut : acceptée (brief client + 3 références ; hero « photo plein cadre » choisi par le client)
- Contexte : le client veut « full codé en beige », des nuances dorée / beige foncé / beige clair / crème « pas par bloc ou section » mais en zones dégradées, des bords arrondis, des images symétriques, plus de visuels, une DA épurée.
- Décision : un seul fond sur toute la page (`.site-ground` : crème, sable, dune, or pâle en nappes + grain), sections transparentes ; encre #211A15, or #B08D57 seul accent ; rayons 6 px (contrôles) / 14 px (cartes, photos) ; photos fondues dans le fond (masque) ; nav crème sur photo puis encre au défilement (CSS) ; hero = photo plein cadre + rangée des 4 faits ; planche « Les matières de nos métiers » (6 matières tirées des métiers listés, traits dorés) ; grille des chantiers symétrique ; bandeaux photo en ouverture des pages intérieures.
- Remplace : D-009 (sombre dominant), la partie rayon de D-018, l'animation de porte du hero (D-004 reste l'historique du choix).
- Alternatives écartées : sections à fonds alternés (refusé par le brief), hero porte conservé (le client a choisi la photo plein cadre).
- Conséquences : le pied de page n'est plus un bloc sombre ; tout texte sur photo passe par `.on-dark`. Les photos réelles (ciel gris) reçoivent un léger réchauffement dans les bandeaux de page (`.photo-warm`).

## D-020 — Images IA : ambiance seulement
- Date : 2026-12-12 · Statut : acceptée (choix client : « Ambiance seulement »)
- Décision : les images générées (Grok, Gemini) servent d'ambiance (hero, bande d'intérieur, matières, ouvertures de pages). Jamais dans Réalisations, une page chantier ou un avant/après, jamais légendées comme un chantier Chaudrel. Emplacements dans `src/data/visuals.js`, consignes dans `docs/VISUELS-IA.md`. Une ligne « Certaines images d'ambiance sont générées par IA. » au pied de page dès la première image en ligne.
- Alternatives écartées : présenter des chantiers générés comme des réalisations (tromperie) ; générer côté serveur via un service payant (pas d'accord pour un usage payant).
- Conséquences : en attendant, textures Poly Haven (CC0) pour la planche et photos réelles / d'archive ailleurs ; l'intégration (recadrage, WebP, tailles) est faite par Claude à la réception.
