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

## D-031 — Repartir de main : structure d'abord, puis DA beige, brun, noir, doré
- Date : 2026-12-12 · Statut : acceptée (choix client) ; structure détaillée en attente de validation
- Numérotation : reprise après D-030 (PR #8) pour éviter les collisions entre branches ouvertes.
- Contexte : audit externe (« Dans la maison », noir/or) et quatre refontes ouvertes en parallèle (#7, #8, #9, #11). Le client envoie 4 références (intérieur beige avec encart de plan, planche de matériaux, mur d'enduit, appli Azure & Oak) et demande de repenser toute la structure avant le visuel.
- Décision : partir de `main`. 1) structure : `docs/ARCHITECTURE-SITE.md` (6 métiers en 3 domaines, un seul appel « Parler de votre projet », accueil en 7 écrans maximum) ; 2) DA : noir, gris foncé, brun, beige, doré, bords très légèrement arrondis.
- Alternatives écartées : la palette de l'audit (#0A0A0A, Playfair/Inter, jamais de texte sur fond clair) ; repartir de la PR #11.
- Conséquences : remplace D-009 (sombre dominant) et le verre généralisé de D-013 lors de la passe visuelle ; zéro invention inchangé (D-002) ; « plan d'architecte » banni (titre protégé), à formuler « Plans et conception » si Chaudrel dessine en interne.

## D-032 — Navigation épurée, barre d'onglets mobile, page Matériaux
- Date : 2026-12-12 · Statut : remplacée en partie par D-047 (navigation du haut et ordre des onglets ; la page /materiaux et le menu plein écran restent) — acceptée à l'origine (demande client)
- Décision : desktop épuré, comme la maquette beige (logo, Réalisations · Savoir-faire · Matériaux · Notre histoire, pastille contour « Parler de votre projet », aucune barre visible en haut de page). Mobile comme l'appli « Azure & Oak » : barre d'onglets flottante Accueil · Réalisations · Savoir-faire · Contact (feuille montante) et menu plein écran. Page /materiaux, puisque le client fournit photos et textes de matériaux.
- Conséquences : remplace la MobileBar actuelle et la barre d'action proposée dans ARCHITECTURE-SITE.md ; prompt de refonte complet dans `docs/PROMPT-REFONTE.md`.

## D-033 — Images IA : utilisables partout, sans mention, jamais comme chantier
- Date : 2026-12-12 · Statut : acceptée (choix client)
- Contexte : le client fournit 17 images générées (Grok / Gemini) à partir des consignes de `docs/VISUELS-IA.md` ; aucune vraie photo nouvelle n'est encore arrivée.
- Décision : les images IA servent d'ambiance sur tout le site (ouverture, domaines, métiers, méthode, matériaux), sans ligne « générée par IA » à l'écran (demande explicite du client). Elles restent hors de Réalisations et des fiches chantier, ne sont jamais légendées comme un chantier ni présentées en avant / après. Provenance tenue dans `docs/PHOTOS.md`.
- Alternatives écartées : mention en pied de page (refusée par le client) ; images IA dans Réalisations (contraire à la règle « seuls les vrais chantiers »).
- Conséquences : remplacer chaque image IA par une vraie photo dès qu'elle existe ; aucune légende ne cite de commune, d'année ni de client sur une image IA.

## D-034 — Ouverture de l'accueil : image d'ambiance IA (remplace D-007)
- Date : 2026-12-12 · Statut : amendée par D-042 (l'image reste, derrière la porte du hero restauré ; plus de cadre à bord d'enduit)
- Décision : le grand cadre d'ouverture montre `salon-moulures.webp` (IA), sans légende de chantier. La preuve réelle suit immédiatement (bande de faits, puis Réalisations). L'ancienne photo de banque `hero.webp` n'est plus utilisée.
- Conséquences : à remplacer par une vraie photo de chantier fini dès que possible.

## D-035 — Neuf métiers : cuisines, salles de bain, châssis et portes ajoutés
- Date : 2026-12-12 · Statut : acceptée (confirmation client) ; détail des postes à valider
- Décision : Intérieur (Rénovation complète, Finitions intérieures, Cuisines, Salles de bain), Enveloppe (Façade, Toiture, Châssis et portes), Extérieur (Aménagement extérieur, Piscine). Les postes des nouveaux métiers ne reprennent que des postes déjà cités dans `services.js`.
- Conséquences : nouvelles pages `/services/cuisines`, `/services/salles-de-bain`, `/services/chassis-et-portes` (pré-rendues, sitemap) ; JSON-LD réécrit depuis `services.js`.

## D-036 — Plans et croquis dessinés par Matteo
- Date : 2026-12-12 · Statut : acceptée (confirmation client)
- Décision : l'étape 2 de la méthode devient « Plans et devis » : Matteo dessine les plans et croquis, puis le devis poste par poste suit. Jamais « architecte » ni « plan d'architecte » (titre protégé). Aucune mention de maquette 3D.

## D-037 — Monde visuel de la refonte : ivoire, noir chaud, bronze ; cadre à bord d'enduit
- Date : 2026-12-12 · Statut : remplacée par D-042 (demande client du 2026-12-12) ; le mouvement (240 ms, 12 px, scale(.97), 180 ms) reste en vigueur
- Décision : page claire (ivoire #F4EFE8, cartes #FBF8F3, lin #EAE2D6, filets greige #CFC6BB) ; texte noir chaud #1F1A17, secondaire #6B5F55 ; bronze #AE8A56 seul accent (#7D6035 pour les petits textes, #C9A876 sur sombre) ; moments sombres charbon #2B2623 (méthode, pied de page). Prata pour les titres, Albert Sans pour le reste, petites capitales espacées pour lieux et catégories. Cartes 12 px, cadre d'ouverture 20 px, champs 10 px, pastilles. Signature unique : le bord bas du cadre d'ouverture suit une courbe d'enduit, avec l'encart du « premier plan » posé dessus. Mouvement : entrées fondu + 12 px en 240 ms, appui scale(.97), survol 180 ms, rien en boucle.
- Conséquences : remplace D-009 (sombre dominant) et le verre généralisé de D-013 ; `DESIGN.md` réécrit à la fin de la refonte.

## D-038 — Menu et feuille Contact en `<dialog>` natif, sans Motion
- Date : 2026-12-12 · Statut : acceptée (lot 1)
- Contexte : l'ancienne fenêtre de contact et le menu mobile reposaient sur Motion (AnimatePresence) et un piège de focus écrit à la main.
- Décision : `MenuScreen` (dans `Navbar.jsx`) et `ContactSheet.jsx` sont des `<dialog>` ouverts par `showModal()` ; le navigateur gère le focus, Échap, l'inertie du fond et le retour du focus ; l'ouverture et la fermeture sont en CSS (`@starting-style`, `allow-discrete`). Un toucher sur le voile ferme la feuille. Le défilement est figé par `html:has(dialog[open])`.
- Alternatives écartées : garder Motion (JavaScript à chaque image, plus de code) ; Popover API (pas de modalité ni d'inertie du fond).
- Conséquences : sans `@starting-style` (navigateurs anciens), les fenêtres apparaissent sans animation, sans perte de fonction. `useContactDialog` reste l'unique point d'entrée (`openDialog(source)`).

## D-039 — Une vraie photo avant une image IA, dès qu'elle montre le métier
- Date : 2026-12-12 · Statut : acceptée (lot 2, dans le cadre de D-033)
- Décision : les images des métiers Façade, Toiture, Châssis et portes, Aménagement extérieur sont de vraies photos de chantier (facade-garages, pf-4, pf-3, maison-brique). Les images IA restent pour l'intérieur, la piscine, les trois domaines, la méthode et les gros plans de matériaux, faute de vraie photo.
- Alternatives écartées : tout en IA pour l'homogénéité visuelle (moins crédible : « le but n'est pas d'être joli, c'est d'être cru »).
- Conséquences : `docs/PHOTOS.md` tient les emplacements ; chaque vraie photo reçue remplace l'image IA correspondante.

## D-040 — Chaque chantier nomme ses métiers ; le filtre des réalisations vit dans l'adresse
- Date : 2026-12-12 · Statut : acceptée (lot 3)
- Contexte : la fiche chantier doit lister les « métiers mobilisés » et préremplir l'appel (`/devis?metier=`). Déduire les métiers des `projectTags` de services.js rattachait « Rénovation complète » à tout chantier de façade.
- Décision : `projects.js` porte `services` (slugs de services.js), établi à partir des postes déjà listés dans `works` ; le premier sert à l'appel prérempli. Le filtre de /realisations s'écrit en `?domaine=` par `history.replaceState` (état du routeur conservé), pas par le routeur : `useTransitionedLocation` remonte la page à chaque changement d'adresse.
- Alternatives écartées : correspondance automatique par catégories (imprécise) ; filtre en état local seul (pas de lien partageable, pas de retour sur la sélection).
- Conséquences : un nouveau chantier doit renseigner `services`. `/devis` doit lire `?metier=` (lot 5). Les domaines sans chantier publié (Intérieur aujourd'hui) n'ont pas de filtre.

## D-041 — Pages métier construites depuis les données, sans galerie IA
- Date : 2026-12-12 · Statut : acceptée (lot 4)
- Contexte : le plan prévoyait une galerie par métier (wc-zellige, gouttière, abri de jardin, carport, piscine au crépuscule). Sous un titre de métier, une suite d'images se lit comme « nos réalisations » ; or ce sont des images IA (D-033).
- Décision : une page métier montre une seule image d'en-tête (vraie photo dès qu'elle existe, D-039), puis uniquement des données : postes (`groups`), matériaux (`materials.js`, champ `services`), vrais chantiers qui citent le métier (`projects.js`, champ `services`, D-040), FAQ, métiers voisins du même domaine. Une section sans donnée n'est pas affichée. Les `projectTags` de services.js sont supprimés au profit de `projectsForService`. Le bouton d'en-tête nomme le métier (`projectOf`) et préremplit `/devis?metier=`. Les liens `/services#domaine` défilent jusqu'à l'ancre au changement de page (`scrollToHashOrTop` dans App).
- Alternatives écartées : galerie IA par métier (trompeuse) ; correspondance chantiers / métiers par catégories (imprécise, voir D-040).
- Conséquences : Cuisines, Salles de bain, Finitions intérieures, Rénovation complète et Piscine n'ont aujourd'hui aucun chantier publié : leur page s'arrête aux postes, matériaux, questions et voisins. Les images IA de galerie restent en réserve (`docs/PHOTOS.md`).

## D-042 — Retour à la direction sombre du `main`, avec la nouvelle structure et les nouvelles images
- Date : 2026-12-12 · Statut : remplacée par D-048 le 2026-12-15 (demande client écrite, remplace D-037, amende D-034)
- Contexte : après les lots 1 à 4 en clair, le client écrit : « je préfère une DA un peu plus sombre, brun etc. », « il faut des dégradés de couleurs […] en mode sombre avec du brun, noir, doré et bronze », « reprend la DA du main juste avec les nouvelles structures et photos », « remet l'ancien hero », « reprend l'ancien footer », « en dessous de Chaudrel Rénovation enlève Schaerbeek Belgique », « améliore les CTA », « évite les blocs dans les blocs ». Référence préférée : des diapositives « épurées, cinématiques, sombres et chaudes, on se sent comme à la maison ». Le site lui paraît « trop zoomé » à 100 % sur Mac ; il le trouve juste à 85-90 %.
- Décision : jetons redéfinis en rôles sombres sans changer leurs noms (`ivory` = fond espresso #16110E, `ink` = crème #EEE4D7, `card`/`linen`/`greige` = surfaces et filets, `charcoal` #0E0B09, `walnut` #2E2017, bronze #B08D57, `bronze-ink` #C8A673, `gilt` #E1C69A). Dégradés : halo bronze en haut de page, bande « tombée de la nuit » (`.bg-dusk`), mot d'accent en bronze brossé, voiles noirs sur photo. Bureau rendu à 87,5 % (`html{font-size:87.5%}` dès 1024 px), tailles des composants en rem. Hero de porte du `main` restauré (porte qui s'ouvre au défilement sur `salon-moulures.webp`, carte de verre « Bienvenue chez vous. »). Pied de page du `main` restauré. Navigation en capsule de verre ; logo sans sous-ligne. Bouton principal en bronze brossé, libellé « Demander un devis gratuit » / « Devis gratuit ». En-têtes de pages intérieures en plan de cinéma : la photo se fond dans la page par masques CSS, sans cadre ; sans photo, le monogramme en filigrane. Plus de planche dans une bande ni de carte autour d'une liste.
- Alternatives écartées : garder le clair et ajouter des moments sombres (ne répond pas à la demande) ; renommer tous les jetons (diff énorme, aucun gain pour le visiteur) ; `zoom: 0.875` (inégal selon les navigateurs, casse les mesures du hero).
- Conséquences : `DESIGN.md` réécrit (la version claire reste dans l'historique git) ; contrastes recalculés sur fond sombre ; les captures des lots 1 à 4 ne sont plus à jour.

## D-043 — Matteo, seul interlocuteur affiché
- Date : 2026-12-12 · Statut : acceptée (demande client écrite : « oublie Alberto, tout va sur Matteo maintenant »)
- Décision : un seul fondateur dans `site.js` (`founders`, `phones`) ; menu, feuille Contact, pied de page, hero, liens, devis, mentions légales et données structurées ne citent que Matteo. Plus de « cofondateur », « entreprise familiale », « deux fondateurs ». Section `Interlocutor` partagée (accueil, notre histoire).
- Alternatives écartées : garder Alberto en second numéro (contraire à la demande).
- Conséquences : `testimonials.js` (masqué, non validé) cite encore Alberto ; à revoir avant toute publication d'avis. `docs/VERIFICATION.md` garde l'ancienne ligne téléphone pour mémoire. Le portrait de Matteo manque (initiale en attendant).

## D-044 — FAQ en trois thèmes
- Date : 2026-12-12 · Statut : acceptée (lot 5)
- Décision : `faqs.js` expose `FAQ_THEMES` (Devis et budget, Chantier, Métiers et zone) et `FAQS` (liste à plat pour le JSON-LD) ; `faqsById` sert la page Méthode. La réponse « Quels travaux » est générée depuis `DOMAINS`, elle suit services.js.
- Conséquences : une nouvelle question entre dans un thème ; aucune réponse sans source dans `src/data` ou `docs/VERIFICATION.md`.

## D-045 — Devis en quatre étapes, choix du métier sur photos
- Date : 2026-12-12 · Statut : acceptée (lot 5, demande client « remet les devis avec les visuels directement »)
- Décision : Projet (métier sur cartes photo, bien, surface, description), Lieu et calendrier, Budget (facultatif, « Passer cette étape »), Coordonnées. `?metier=` présélectionne le métier. Récapitulatif avec l'image du métier choisi, à droite sur ordinateur, avant les boutons à la dernière étape sur téléphone. Champs, pot de miel, brouillon local, `/api/lead` et chaîne de repli inchangés ; la page de remerciement ne promet plus d'e-mail de confirmation.
- Alternatives écartées : un long formulaire sur une page (abandon) ; budget obligatoire (frein, et la FAQ dit qu'il n'est pas exigé).
- Conséquences : `QUOTE_FALLBACK_EMAIL` reste une adresse de test (TODO_VALIDATION).

## D-046 — Images IA agrandies, vraies photos intactes
- Date : 2026-12-12 · Statut : acceptée (demande client : « les images doivent être de la meilleure qualité »)
- Décision : les images d'ambiance IA (1344 px à l'origine) sont agrandies localement et gratuitement par Real-ESRGAN x4plus jusqu'à 2880 px de grand côté, les gros plans de matériaux jusqu'à 1600 px ; variantes 480 / 800 / 1200 / 1600 / 2400. Les vraies photos de chantier ne passent pas au modèle : il invente des textures (essai sur pf-3, rendu « plastique »).
- Alternatives écartées : service payant d'agrandissement (aucun achat sans accord) ; agrandir aussi les vraies photos (moins crédible).
- Conséquences : poids des originaux plus élevé dans le dépôt ; les vraies photos restent à demander en pleine résolution au client.


## D-047 — Phase 1 : système de layout, barre et métiers de la PR 9
- Date : 2026-12-15 · Statut : acceptée (brief client « PHASE 1 », layout seul ; réponses : devis de la PR 13 gardé tel quel, « la navbar de la PR 9, super propre, premium, pas de AI slop »)
- Contexte : cadre en rem (1190 px de contenu 1110 à 1440 à cause du zoom 87,5 %), capsule de barre non alignée sur le contenu, logo recomposé en texte, trois composants d'en-tête aux marges différentes (H1 63 ou 81 px, hauteurs 378 à 808 px), marges de section faites à la main (`pt-0`, doubles vides autour des bandes dusk), boutons en pastilles de trois hauteurs, accueil hors de l'ordre de référence.
- Décision : cadre en px (`--container` 1320, `--gutter` clamp(20px, 3.5vw, 48px)) ; jetons de barre (`--nav-top/h/pad/inset`) qui posent le logo sur le bord du contenu à toutes les largeurs ; `--space-header` pour tous les en-têtes ; classe `.sec` et règle `.sec + .sec` pour le rythme ; H1 intérieurs en `t-h1`. Barre de la PR 9 : vrai logo (tracé du mot CHAUDREL tiré de `marque/logo/chaudrel-logo-cream.svg`), navigation de référence Accueil · Nos métiers · Réalisations · Notre entreprise · Contact (remplace D-032), verre fumé au défilement seulement, reflet au pointeur supprimé (`usePointerGlow`). Boutons en rectangles 10 px, flèche nue. Accueil : hero, signature, métiers (`TradesPanels` de la PR 9 sur les jetons PR 13), réalisations, avant / après (si une vraie paire existe), méthode, à propos, devis. Hero : barre du premier écran comme la PR 9 (devis + numéro), repères et carte finale sur le cadre.
- Alternatives écartées : garder la capsule pastille (non alignée, « AI slop ») ; reprendre Material UI de la PR 9 (+65 Ko, contraire à D-008) ; sur-titres retirés d'office (contenu, à trancher en phase 2).
- Conséquences : planche de matériaux retirée de l'accueil (page `/materiaux` gardée) ; onglets mobiles Accueil · Métiers · Réalisations · Contact ; « Savoir-faire » devient « Nos métiers » à l'écran (titres SEO inchangés) ; planchers de lisibilité (caps 11 px, notes 12 px) ; `DESIGN.md` mis à jour.

## D-048 — Phase 2 : retour à la lumière, en-têtes courts, une seule convention de page
- Date : 2026-12-15 · Statut : remplacée par D-049 pour les couleurs (palette claire, bouton ardoise, `.on-dark`) ; la mise en page reste en vigueur (brief client « RESTRUCTURATION UX/UI & HARMONISATION VISUELLE » ; réponses : palette « Ivoire chaud + ardoise », hero « la porte claire mais le texte en dessous […] je le veux en clair ») · Remplace D-042
- Contexte : site jugé trop sombre, trop lourd, fatigant à lire ; en-têtes de 45 à 106 % de l'écran (H1 63 px), sur-titres, filigranes, halos, dégradés de texte, bandes sombres répétées, arguments répétés sur une même page.
- Décision : rôles clairs sur `:root` (fond ivoire #F5F1EA, texte ardoise #23272B, gris minéral #ECE8E1, filets #D9D3CA, bronze #9A7646 en petites touches, `bronze-deep` #86663A pour le mot d'accent) ; portée `.on-dark` qui remappe les mêmes rôles en ardoise (un composant écrit une fois sert aux deux). Un seul moment ardoise par page (`Section tone="charcoal"`, méthode de l'accueil) plus le pied de page ; appel final sur bande gris minéral ; bouton principal ardoise. Plus de dégradé décoratif, de texte en dégradé, de halo, ni de verre hors barre défilée. Échelle : `t-h1` clamp(2.125rem…3.5rem), `t-h2` clamp(1.75rem…2.75rem), `t-display` retiré ; `--space-header`, `--space-section`, `--space-block` réduits. Un seul en-tête de page (`PageHero` : H1 explicite, une phrase, puis filtres ou contenu ; photo facultative en cadre) remplace `PageHeader` ; sur-titres supprimés (titres explicites : Notre entreprise, Notre méthode, Questions fréquentes, Demande de devis, Demande envoyée, Page introuvable). Fiches : photo bornée à min(64svh, 36rem), contenu sous le titre. Hero de porte sur ivoire, titre en ardoise pleine, carte finale pleine ; repères de coin retirés. Méthode : étapes en rangées uniformes, bloc « La relation » retiré (redit les étapes) ; « Un seul interlocuteur » retiré des engagements de Notre entreprise (dit juste au-dessus).
- Alternatives écartées : blanc pur générique (perd l'identité) ; garder les bandes sombres et seulement éclaircir le texte (ne répond pas à « beaucoup moins de noir ») ; garder des sur-titres partout (le brief les tolère « si nécessaire », les titres explicites suffisent).
- Conséquences : `DESIGN.md` réécrit (la version sombre reste dans l'historique git) ; contrastes : ardoise 13,4:1, secondaire 6,0:1, bronze-ink 5,8:1, bronze-deep 4,7:1 ; le détecteur signale le fond « crème » (choix du client, gardé). Titres SEO et méta inchangés ; H1 de certaines pages changés.

## D-049 — Sombre doré partout, mise en page de la phase 2 gardée ; mur éclaté sur l'accueil
- Date : 2026-12-15 · Statut : acceptée (demande client « remet le thème sombre dorée mix, et améliore la section matériaux […] mise en page spéciale » ; réponse : « Sombre doré partout ») · Remplace D-048 pour les couleurs, rétablit les couleurs de D-042 · **Valeurs de couleur et mur détouré remplacés par D-050** (2026-12-15)
- Contexte : après la phase 2 claire, le client veut retrouver l'ambiance sombre et dorée de la PR 13 (D-042), sans perdre les en-têtes courts ni l'allègement des textes ; il redemande les matériaux sur l'accueil, et a des structures 3D dans ses dossiers locaux (jamais joints à la session : aucun dossier partagé).
- Décision : jetons et classes de D-042 restaurés depuis `3eca806` (espresso #16110E, crème #EEE4D7, bronze brossé `.btn-bronze`, halo, `bg-dusk`, verre de barre et de carte du hero), puis espacements, `t-h1` / `t-h2` et `PageHero` de D-048 réappliqués ; `.on-dark` clair et variante `outlineLight` supprimés. Méthode de l'accueil et appel final en tombée de la nuit, pied de page charbon. Accueil : nouvelle section « Un mur, couche par couche. » après les réalisations : le rendu `mur-en-couches.webp` détouré (OpenCV GrabCut + masques du sol, `mur-en-couches-detoure.webp`, 742 px, transparent) flotte sur un halo bronze avec cinq repères numérotés ; légende de cinq couches (Plafonnage, Maçonnerie, Isolation, Brique de parement, Châssis) reliées à des postes réels de `services.js` ; survol ou focus d'une couche allume son repère. Dessous : une matière par famille absente du mur (parquet, carrelage, zinguerie), en bande à défilement aimanté sur téléphone. Données : `WALL` et `BOARD` dans `materials.js`.
- Alternatives écartées : sombre seulement sur l'accueil (incohérence entre pages) ; mélange clair / sombre par section (l'ancien problème de « bandes sombres répétées ») ; mur en plaque crème encadrée (fait une plaque claire sur la page sombre, D-042) ; grille de six échantillons (petites images répétées, refusée en phase 2).
- Conséquences : `DESIGN.md` réécrit (« La pièce, le soir » + règles de mise en page de D-048) ; en-têtes toujours 28–56 % de l'écran ; le rendu du mur est une illustration IA, jamais légendé comme chantier (D-033). Les structures 3D du client restent à intégrer quand un dossier sera partagé.

## D-050 — Phase 4 : sombre doré nuancé de brun, mur et matériaux en vraie 3D, plus de listes à filets
- Date : 2026-12-15 · Statut : acceptée (brief client de la phase 4 ; réponses : « Sombre et dorré mais ajoute des petite nuances claire, soit de beige tres foncé proche du brun / dun brun foncé, dorée etc » ; « image et texte trop epais […] mobile […] trop grand, trop long a defiler les images tu peux les mettre cote a cote, les texte sont illisibles tellement ils sont long, le footer est enorme ») · Remplace D-049 pour les valeurs de couleur et le mur de l'accueil · **Pastilles arrondies et polices Prata / Albert Sans remplacées par D-052** (2026-12-15)
- Contexte : le client trouve le site trop noir, trop épais et trop long sur téléphone ; il veut un mur 3D dont chaque couche se soulève au survol, la fin des « lignes de texte encadrées avec des flèches », des CTA à texte blanc, la carte de Belgique sur l'accueil, une matériauthèque en 3D réaliste et des textes courts partout.
- Décision : couleurs éclaircies vers le brun (page #1A1410, carte #2A211A, bordure #43372D, nouvelle teinte `umber` #3A2E24 pour les bandes), voiles adoucis ; bouton principal en bronze brossé plus sombre à libellé #FFF8EE (4,7:1 au plus clair). Corps 16 px poids 380, titres réduits (H1 30–48 px). Mur modélisé dans Blender, cinq couches indépendantes (entrée éclatée, respiration, soulèvement au survol, infobulle, clic vers le métier). Matériauthèque : onze échantillons Blender tournant sous le pointeur (bandes WebP de neuf vues chargées au premier survol), filtres en pastilles. Listes à filets et flèches remplacées par des pastilles (`Pills`, `.chip`) et des cartes douces ; cartes de chantier et de métier à légende posée sur la photo ; deux cartes par rangée sur téléphone. Pied de page compact. Carte de Belgique interactive sur l'accueil. Textes réécrits courts depuis les mêmes faits.
- Alternatives écartées : garder le mur IA détouré avec repères (pas de vraie profondeur, ne se soulève pas) ; vidéo ou WebGL pour les matériaux (poids, dépendance, moteur 3D pour onze objets) ; photos d'ambiance recadrées (rognées, floues, pas la matière seule) ; bouton bronze clair à texte foncé (le client veut du blanc ; le texte clair sur le bronze clair ne passait pas 4,5:1).
- Conséquences : `DESIGN.md` mis à jour (couleurs, typographie, mur, matériauthèque, règles : pas de listes à filets). Scripts reproductibles : `scripts/blender/wall.py`, `scripts/wall-layers.py`, `scripts/blender/materials.py`, `scripts/material-sprites.py` (bpy 5.3.1, Cycles CPU). Recadrages `mat-*.webp` et mur détouré retirés (historique git). Les échantillons sont des illustrations, jamais un chantier (D-033).


## D-051 — Phase 5 : le nom seul, des bulles sur les photos, un hero plus clair
- Date : 2026-12-15 · Statut : acceptée (retour client de la phase 5 : « tout doit être propre, clair, simple », « arrête de justifier », « les textes, mets-les dans les bulles, dans les cadres », « le héros est trop sombre, trop vide », « derrière les murs 3D ajoute du glow indépendant », « intègre [les images piscine, extérieur, chantier] au site ») · Complète D-050
- Contexte : chaque carte, panneau ou couche portait une phrase qui justifiait son nom ; titres de chantier à rallonge (« Façades enduites », « Abords et garages ») ; bloc « pourquoi nous » en colonnes de texte inégales ; hero assombri par trois voiles (brun en multiplication, charbon 90 % / 55 %, gauche 70 %) et vide autour d'une petite carte ; mur 3D avec une accroche et une ligne par couche ; dix images envoyées dont cinq nouvelles.
- Décision : le nom seul partout. Cartes de chantier et de métier : plus de voile ni de ligne, le nom dans une bulle de verre (`.card-label`) ; panneaux de métiers sans extrait ; titres de chantier = noms de métier (Aménagement extérieur, Châssis, Façade, Toiture, Extension, Portes d'entrée ; slugs inchangés). Bloc « pourquoi nous » : quatre badges égaux, icône + quelques mots (Depuis 2009, Un seul interlocuteur, Devis poste par poste, Réponse sous 48 h). Mur : plus d'accroche ni de ligne (`line` retiré de `WALL`), infobulle au nom seul, deux lueurs arrière sur leur propre rythme qui glissent vers la couche active, pastilles avec la vignette du rendu de chaque couche. Hero : voiles allégés, carte réduite au titre, une ligne et deux boutons, quatre repères de métiers posés dans la pièce (Plafonnage, Châssis, Peinture, Sols) ; couches invisibles inertes (`pointer-events` animé). Méthode de l'accueil en cartes photo à bulle. Images : cinq nouvelles (`chantier-echafaudage`, `charpente-toiture`, `toits-bruxelles`, `margelle-piscine`, `plafonnage-chantier`) + quatre en réserve, en galeries « Inspirations » sur six pages métier et à l'étape Chantier.
- Comparaison demandée : hero villa (`hero.webp`, Unsplash) contre salon, captures envoyées au client ; le salon reste en place en attendant son choix.
- Alternatives écartées : bandeau de chiffres géants (2009 · 1 · 0 € · 48 h : gabarit « métrique de hero » trop vu) ; galerie d'images sans titre (se lirait comme nos chantiers, règle du lot 4 / D-033) ; impulsion infinie sur les repères du hero (contraire à D-008).
- Conséquences : `DESIGN.md` mis à jour (hero, badges, panneaux, cartes, méthode, mur, images, règles). La règle du lot 4 « pas de galerie IA sur les pages métier » devient « galerie titrée Inspirations ». Bug corrigé au passage : au téléphone, la carte finale invisible du hero captait les appuis sur « Devis gratuit » et le numéro du premier écran. Les cinq nouvelles images sont traitées comme des ambiances (même lot que les images IA) tant que le client ne dit pas qu'elles viennent de ses chantiers.

## D-052 — Phase 6 : polices rares, rectangles plats, pages sans filtre, méthode sur l'accueil, halo et grain
- Date : 2026-12-15 · Statut : acceptée (retour client de la phase 6 : « parlons de votre projet […] décalé avec un dégradé bizarre », « la carte de Belgique […] remettre les communes et pas diviser par régions », « enlève les CTA dégueulasses de boutons de filtre qui sont arrondis […] des rectangles du même ratio que les CTA devis mais en beaucoup moins épais », « enlève les filtres dans les pages métier et réalisations […] les titres des pages […] ensuite les sous-catégories avec des sous-titres distincts », « des polices super niches », « intègre directement la page notre méthode sur la home page », « les mêmes infos que la page /liens […] arrière-plan flou », « aplatis un peu le CTA […] ajoute une icône téléphone », « enlève tous les petits sous-titres », « Pourquoi nous confier la maison […] ajoute des visuels », « le petit dégradé au-dessus de chaque page […] joue avec ça », « améliore la petite texture granuleuse ») · Complète D-051, remplace D-050 pour les pastilles et les polices
- Décision : polices Gloock (titres), Familjen Grotesk (texte, 400), Castoro Titling (capitales gravées `.t-caps` et intertitres `.t-sub`), auto-hébergées via @fontsource ; `marque/`, `studio/`, `/c/` gardent Prata / Albert Sans. Filtres, choix et étiquettes en rectangles plats de 6 px (`--r-tag`) : `.chip`, `Pills`, `.wall-chip`, choix du devis, contacts du pied de page. /services et /realisations sans filtre : le titre de page seul, puis un intertitre `.t-sub` par domaine (ancres `#interieur`, `#enveloppe`, `#exterieur` ; « Voir les chantiers » et les fiches pointent vers `/realisations#domaine`) ; une rangée par domaine sur grand écran. Phrase sous le titre retirée de tous les en-têtes de page, de la feuille Contact, de Matteo et de « Choisis avec vous » (gardées : confirmation d'envoi du devis, intro des fiches métier, aide du champ budget). Notre entreprise : « Une entreprise de rénovation née à Schaerbeek en 2009. » dans le corps avec un paragraphe d'histoire écrit uniquement à partir des faits validés, trois photos du récit, « Pourquoi nous confier la maison » en bande terre avec photo et trois badges du langage de l'accueil. Carte : Bruxelles et les dix provinces une à une (comme la PR 9), point doré sur le siège, halo contenu. Méthode : la page reprise telle quelle sur l'accueil (`MethodSteps`, `#methode`, trois questions), lien vers /methode retiré, menu « Méthode » vers `/#methode`, /methode toujours servie. Contact : entrées de /liens (réalisations, métiers, réseaux, adresse, TVA), fond flou 10 px, défilement interne sur petit écran. Barre : devis 38 px (44 avant) et carré téléphone `tel:` Matteo à côté. Appel final centré sous un halo « lampe » (fin de la bande tombée de la nuit et de la lueur en coin). Halo du haut plus contrasté (cœur doré) ; nouveau grain `grain-fin.webp` (256 px, points clairs et sombres, 25 Ko) posé sous le corps, les bandes terre, les halos et le menu.
- Alternatives écartées : vraies communes sur la carte (aucune liste de communes desservies validée ; les communes des anciens chantiers avaient été retirées car non vérifiées, f20a059) ; grain en calque fixe au-dessus de tout (risque sur le LCP et grain sur les photos) ; supprimer /methode (anciens liens et sitemap) ; polices interdites par le socle de design (Fraunces, Cormorant, Playfair…).
- Conséquences : `DESIGN.md` mis à jour (polices, intertitre, formes, barre, menu, Contact, en-tête de page, carte, Notre entreprise, méthode, appel final, halos, grain). `grain.png` retiré (historique git). Le paramètre `?domaine=` n'est plus lu : l'ancienne adresse affiche la page entière.


## D-053 — Gabarit métier, photos au vrai format, retour d'Albert Sans (consigné après coup)
- Date : 2026-12-15 · Statut : acceptée (livrée par le commit `806ded0`, fusionné avec la PR 13, sans entrée ici à l'époque ; reconstituée le 2026-12-16 depuis le message du commit et les commentaires `D-053` du code) · Complète D-052 ; **corps et capitales : remplace D-052** ; disposition des fiches et de Notre entreprise remplacée par D-054
- Décision : pages métier en phrases à côté de photos d'inspiration au vrai format, matériaux gardés, chantiers et FAQ retirés de la fiche, bande de devis discrète ; Réalisations en rangées justifiées (ni recadrage ni zoom) ; premier intertitre posé à côté du titre de page ; Notre entreprise en zigzag ; corps revenu en Albert Sans, petits titres et capitales en Albert Sans demi-gras (Castoro trop fin, Gloock trop fin sous 24 px) ; grain adouci, verre de barre plus dense, flou du Contact renforcé, halos dorés ; carte du hero avec les quatre faits (section des badges retirée) ; carte en provinces tramées de points, légende en deux colonnes ; pages légales et bandeau cookies (mesure seulement avec accord).
- Conséquences : `DESIGN.md` n'avait pas suivi (polices) : corrigé avec D-054.

## D-054 — Fiches en zigzag, trio titre / sous-titre / paragraphe, photos 4K, application sans zoom
- Date : 2026-12-16 · Statut : acceptée (demande du client du 2026-12-16 : images « toujours en 4K », jamais pixelisées sur mobile ou Windows ; chantiers de l'accueil au vrai format, plus petits, 4 à 5 ; métiers de nouveau verticaux sur mobile ; pages métier en zigzag, « titre, sous-titre, paragraphe, partout, avec la même taille » ; « — Enveloppe » décalé à côté du titre ; fiches chantier sur la même structure ; Notre entreprise en trois sections zigzag, Matteo photo à gauche, « Pourquoi nous confier la maison » photo à droite, siège et TVA retirés ; devis décalé et colonne droite bloquée ; menu plus clair ; pied de page mobile trop gros ; « vraie PWA », pas de zoom ni de défilement latéral) · Complète D-053, remplace D-053 pour la disposition des fiches, de Notre entreprise et de l'intertitre de page ; amende D-046 pour l'agrandissement
- Contexte : les `srcset` s'arrêtaient à la variante 800 / 1200 et n'incluaient pas la source : flou sur écran Retina. Beaucoup de photos sources faisaient 900 à 1920 px.
- Décision : `srcset` = variantes + source (`responsive-images.mjs`, `imageAttrs`), variante 3200 ajoutée ; 31 photos affichées agrandies à 3840 px (Real-ESRGAN general-x4v3, débruitage 0,5, CPU local), sprites `mat3d` à 960 px. Composant `Zig` (texte 5 colonnes, image 7, côtés alternés, texte puis image sur téléphone) et trio `ZIG` (`t-h2`, `.t-caps` bronze, `t-lead`) partagé par l'en-tête des fiches, les fiches métier et chantier, Notre entreprise et Matteo. Intertitres de domaine sous le titre. Accueil : cinq chantiers en rangées justifiées 3 + 2 / 2 + 2 + 1 ; panneaux de métiers empilés sous 1024 px. Devis : en-tête compact (titre à gauche, étape et nom de l'étape à droite, barre dessous), « Type de travaux » masqué visuellement, récapitulatif non collant. Menu : rangées à icône et tuiles. Pied de page : liens de pages masqués sur téléphone. PWA : `user-scalable=no`, `touch-action: pan-x pan-y`, `overflow-x: clip`, `gesturestart` bloqué, couleurs sombres du manifeste, cache du service worker v4.
- Alternatives écartées : agrandir seulement les images IA (le client voit le flou sur les vraies photos aussi ; les originaux en pleine résolution ne sont pas disponibles) ; x4plus pour les vraies photos (rendu « plastique ») ; grille 3 colonnes recadrée pour l'accueil (le client veut le vrai format) ; bloquer aussi le zoom clavier sur ordinateur (accessibilité).
- Conséquences : dépôt plus lourd (`public/photos` ≈ 66 Mo, + ~60 Mo). Le blocage du zoom sur téléphone va contre la recommandation WCAG 1.4.4 (Lighthouse le signale) : choix assumé à la demande du client, réversible en une ligne dans `index.html`. `DESIGN.md` et `docs/PHOTOS.md` mis à jour.

## D-055 — Convertir : un message répété, des promesses expliquées, plus de verre
- Date : 2026-12-23 · Statut : acceptée (retour du client, message dicté) · Amende D-051 (nom seul), D-052 (en-têtes sans phrase), D-053 (bandeau devis des métiers), D-054 (chantiers sur l'accueil)
- Contexte : site jugé « trop générique et plat, trop axé visuel et image alors qu'il doit vraiment convertir ». Demandes : moins de glassmorphisme, accès facile aux autres pages depuis le hero, pas de « Bienvenue chez vous » mais ce que fait l'entreprise, meilleurs repères et réassurance, menu dépliant des métiers plus propre avec titres à 90°, images qui racontent des promesses et non des chantiers (titre, texte, CTA), dire qui on est, CTA à chaque endroit, message martelé.
- Décision : un seul message, « Toute votre rénovation. Un seul interlocuteur. » (`MESSAGE`), repris au hero, dans un bandeau bronze et à l'appel final. Repères tirés de faits validés seulement (`KPIS`). Bandeau d'accès aux quatre pages épinglé en bas du hero. Sections `WhoWeAre`, `MessageBand`, `Promises`. Métiers en accordéon. En-têtes intérieurs avec phrase et boutons. Onglet « Devis » au centre de la barre mobile. Classe `.glass` et jetons supprimés.
- Alternatives écartées : inventer des chiffres (chantiers livrés, satisfaction) ; retirer la porte du hero (signature du site) ; garder les cinq chantiers sur l'accueil (contraire à la demande).
- Conséquences : accueil plus long sur téléphone (environ 9 850 px à 390 au lieu de 6 350) ; les vrais chantiers ne sont plus que sur `/realisations` ; les feuilles « Exemple » des promesses sont des illustrations, sans prix ni durée.

## D-056 — Ultra clair : photos nues, une idée par section, valeurs ajoutées
- Date : 2026-12-23 · Statut : acceptée (retour du client : « les badges ne doivent pas cacher les images, pas de surcharge de texte et d'image, ultra clair, propre, valeurs ajoutées, reprend quand même la DA d'avant ») · Amende D-055
- Contexte : avec D-055, l'accueil était passé de 300 à 917 mots, avec des fiches « exemple » posées sur les photos, une carte opaque sur le hero et un aplat bronze étranger à la DA.
- Décision : plus rien sur les photos (étiquettes, cartes, fiches) ; noms et textes dessous. Hero : la pièce nue, un titre, le devis ; repères de métiers en points, nom au survol. Section « qui nous sommes » réduite à une phrase et quatre valeurs ajoutées en chiffres (`VALUES`, remplace `KPIS`). Section des promesses retirée : la méthode dit déjà la même chose avec image, titre et phrase. Bandeau du message en brun du site. Un seul bouton dans les en-têtes.
- Alternatives écartées : revenir entièrement à D-054 (perd le message et les appels à l'action demandés) ; remettre les photos dans les onglets repliés (neuf images de plus).
- Conséquences : environ 400 mots sur l'accueil ; page plus courte qu'avant D-055 sur ordinateur et sur téléphone.
