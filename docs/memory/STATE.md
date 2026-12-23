# STATE

## Objectif
Site vitrine + devis de Chaudrel Rénovation, refondu (PR #13 fusionnée dans `main`). « Le but n'est pas d'être joli, c'est d'être cru. »
2026-12-16 : demande du client (D-054) faite sur `claude/kind-curie-lo2jsr` (PR draft vers `main`, jamais fusionnée par Claude) : fiches en zigzag, trio titre / sous-titre / paragraphe, photos 4K, Notre entreprise en trois sections, devis compact, menu et pied de page mobile, PWA sans zoom.

2026-12-23 : retour du client (D-055) : le site doit convertir, moins de verre, message martelé, promesses expliquées, CTA partout. Branche `claude/confident-gates-0j06yr`, posée sur celle de D-054 (sa PR contient donc aussi la PR #15).
2026-12-23, second retour (D-056) : rien sur les photos, pas de surcharge, ultra clair, valeurs ajoutées, retour à la DA d'avant. Même branche, même PR (17).

## État actuel
- Pages : accueil, 9 métiers, réalisations + fiches, matériaux, méthode (aussi sur l'accueil `#methode`), notre entreprise, FAQ, devis en 4 étapes, contact (= /liens), pages légales, bandeau cookies.
- Couleurs (D-050) : page #1A1410, carte #2A211A, bandes `umber` #3A2E24, crème #EEE4D7, bronze brossé à libellé #FFF8EE.
- Polices (D-053) : Gloock (titres), Albert Sans (texte, capitales en demi-gras). `marque/`, `studio/`, `/c/` : Prata / Albert Sans.
- Formes (D-052) : filtres, choix, étiquettes en rectangles plats 6 px ; aucune pastille arrondie.
- Fiches (D-054) : `Zig` + trio `ZIG` (t-h2, caps bronze, t-lead) dans l'en-tête et chaque rangée ; photos au vrai format ; sur téléphone, texte puis image.
- Accueil (D-056) : hero de porte (pièce nue, titre et devis, bandeau d'accès aux pages), qui nous sommes + quatre valeurs ajoutées, métiers en accordéon (titres à 90°, rangées sous 1024 px), méthode, mur 3D, bandeau du message, carte `#zone`, 3 questions, appel final. Environ 400 mots (917 avec D-055). Pas de chantiers sur l'accueil.
- Photos : rien posé dessus, le nom et le texte dessous (métiers, chantiers, devis). Aucun verre.
- Message unique : `MESSAGE` et `VALUES` dans `src/data/site.js`. En-têtes : titre, une phrase courte, un bouton devis. Onglet « Devis » bronze sur téléphone.
- Notre entreprise : 3 rangées zigzag (2009 Schaerbeek / maison entière / toute la Belgique), Matteo photo à gauche, « Pourquoi nous confier la maison » photo à droite ; bloc siège / TVA retiré (dans le pied de page).
- Images : `srcset` = variantes 480…3200 + source ; 31 photos agrandies à 3840 px (general-x4v3, dn 0,5) ; sprites `mat3d` 960 px.
- PWA : pas de zoom ni de défilement latéral sur téléphone (choix client, contraire à WCAG 1.4.4, réversible dans `index.html`) ; cache SW v5.
- Contrôle (2026-12-23, Chromium) : build 29 pages ; accueil de 375 à 1440 et 12 pages à 390 / 1440 sans débordement ni erreur console ; accordéon au clavier et au toucher.
- Non vérifié : vrais appareils, Safari, Firefox, aperçu Vercel (SSO), Lighthouse depuis D-052.
- Bloquant SEO hors code : chaudrelrenovation.be sert encore l'ANCIEN site → relier le domaine au projet Vercel.
- Coffret `/c/`, `/liens`, `/api/lead` et sa chaîne de repli, CSP, redirections : inchangés. Ancien site : branche `archive/site-v2-avant-refonte`.

## Décisions clés
- D-002 : réécriture libre, zéro invention. D-003 : cible = propriétaires, rénovations complètes.
- D-008 : perf d'abord — défilement natif, CSS/WAAPI, rien à l'arrêt.
- D-014 : `marque/` (client) + `studio/` (modèle) ; site à la racine. D-016 : domaine chaudrelrenovation.be.
- D-015 : page de remerciement privée chiffrée, clé dans le fragment du QR.
- D-033 : images IA et rendus 3D jamais présentés comme un chantier (hors Réalisations).
- D-034 (amendée) : `salon-moulures.webp` derrière la porte du hero.
- D-035 : neuf métiers en trois domaines. D-036 : Matteo dessine plans et croquis ; jamais « architecte ».
- D-038 : menu et feuille Contact en `<dialog>` natif + CSS. D-039 : vraie photo de chantier avant image IA.
- D-043 : Matteo seul interlocuteur affiché. D-044 : FAQ en trois thèmes. D-045 : devis en 4 étapes.
- D-046 (amendée par D-054) : agrandissement local Real-ESRGAN ; vraies photos aussi depuis D-054.
- D-050 : brun nuancé, 3D Blender. D-051 : le nom seul, bulles sur photos. D-052 : rectangles plats, méthode sur l'accueil, halo et grain.
- D-053 : gabarit métier, rangées justifiées, Albert Sans (consigné après coup).
- D-056 : photos nues, une idée par section, valeurs ajoutées, DA d'avant.
- D-055 (amendée) : convertir : message répété, promesses expliquées, accordéon, repères, plus de verre, CTA partout.
- D-054 : zigzag + trio, intertitres sous le titre, photos 4K, devis compact, menu, pied de page mobile, PWA sans zoom.

## Prochaines étapes
1. Retours du client sur D-056 ; chiffres à valider pour de meilleurs repères (chantiers livrés, avis Google, garantie) ; vrais appareils (iPhone 16 Pro Max, Android, Windows).
2. Vraies photos en pleine résolution (remplacent les agrandissements) ; portrait de Matteo ; vraie photo pour le hero.
3. Lot 6 : SEO (titres ≤ 60, descriptions 120–155, JSON-LD depuis services.js), a11y, code mort (`Panel`, `Media`, `Label`, variante `image` de `PageHero`), LCP de /materiaux, sort de /methode.
4. Hors code : relier le domaine à Vercel ; fiche Google ; photos des matériaux posés.

## Questions ouvertes
- Images de la phase 5 (échafaudage, charpente, toits, margelle, plafonnage) : IA ou vrais chantiers ? Traitées en ambiances.
- Communes desservies, années et accord des clients pour chaque chantier publié.
- Matériaux et partenaires réellement utilisés ; postes exacts Cuisines, Salles de bain, Châssis et portes.
- Horaires réels, avis Google, chiffres validés (docs/VERIFICATION.md). WhatsApp sur le numéro de Matteo ?
- Adresse de repli du devis (`QUOTE_FALLBACK_EMAIL` = adresse de test).
- `testimonials.js` (masqué) cite encore Alberto.
- Dossiers locaux du client injoignables tant qu'aucun dossier n'est partagé (Remote Control).
