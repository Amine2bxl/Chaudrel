# Prompt — refonte Chaudrel de A à Z

À coller tel quel dans une nouvelle session Claude Code ouverte sur le dépôt `Amine2bxl/Chaudrel`, avec les photos du client et les 4 images de référence.

---

```text
normal mode. stop caveman. stop ponytail. Vise la qualité de finition, pas le plus petit diff.

# Mission
Refonte complète du site de Chaudrel Rénovation (Schaerbeek, depuis 2009), de A à Z : structure, contenus, direction artistique, navigation desktop et mobile, toutes les pages. Pars de `main`, travaille sur la branche de la session, livre en lots, ne fusionne jamais dans `main`.

Le but n'est pas d'être joli, c'est d'être cru. Un propriétaire qui va confier sa maison et un budget important doit sentir en 10 secondes : « ils savent faire, ils sont sérieux, je sais à qui je parle, je sais quoi faire ensuite ». Chaque décision (section, image, phrase, bouton) se justifie par la confiance ou par l'étape suivante. Sinon, elle saute.

# À lire avant toute chose (sources de vérité)
CLAUDE.md, PRODUCT.md, DESIGN.md, docs/VERIFICATION.md, docs/ARCHITECTURE-SITE.md (structure validée), docs/memory/STATE.md + DECISIONS.md (D-031, D-032), src/data/* (site.js, services.js, projects.js, method.js, faqs.js).
Skills à charger : impeccable (contexte du projet, puis la référence new-work, puis craft-floor avant d'éditer), emil-design-eng (mouvement, interactions), design-taste-frontend (contrôle final). Le brief du client prime sur les règles des skills.

# Règles non négociables
1. Zéro invention. Aucun chiffre, délai, prix, avis, commune, année, matériau ou métier qui ne soit pas dans src/data ou confirmé par écrit. S'il manque une donnée, on laisse l'emplacement vide ou on le masque, puis on liste la question. Faits validés aujourd'hui : fondée en 2009 ; deux fondateurs, Alberto (chantier, technique) et Matteo (dessin, matériaux, relation client) ; un seul interlocuteur ; devis gratuit, sans engagement, détaillé poste par poste (fourniture et pose séparées) ; réponse sous 48 h ; toute la Belgique depuis Schaerbeek ; les 6 métiers de services.js.
2. Provenance de chaque photo : vrai chantier, banque d'images ou IA. Seuls les vrais chantiers vont dans Réalisations. Une image d'IA ou de banque ne sert que d'ambiance, sans légende de chantier. Ne pas commiter d'images de tiers (les références Pinterest restent hors du dépôt, qui est public).
3. Jamais « architecte » ni « plan d'architecte » : c'est un titre protégé en Belgique. On écrit « Plans et conception ».
4. Mots bannis sans preuve : d'exception, luxe, haut de gamme, prestige, sur mesure, artisanal, restauration, passion, excellence, « n°1 ».
5. Ce qui existe déjà et qu'on garde : routes et slugs, /api/lead et sa chaîne de repli, les variables Vercel, le pré-rendu, le sitemap, la CSP, les polices auto-hébergées, les redirections de vercel.json, le coffret /c/, /liens, les mentions légales.
6. Accessibilité WCAG 2.2 AA. `prefers-reduced-motion` coupe tout mouvement. Focus visible. Cibles tactiles de 44 px minimum. Un seul H1 par page, aucun saut de niveau de titre.
7. Performance : aucune boucle d'animation infinie, rien qui calcule à l'arrêt. Animations en CSS ou WAAPI, sur transform et opacity uniquement. Images en WebP avec variantes 480/800/1200, `loading="lazy"` partout sauf l'image d'ouverture (`fetchpriority="high"`), largeur et hauteur toujours renseignées. Objectif Lighthouse mobile ≥ 90 sur chaque critère. Aucune nouvelle dépendance lourde.
8. Français (fr-BE) à l'écran. Code, identifiants et commits en anglais.

# Direction artistique — s'imprégner des 4 références
Références : (1) une maquette de site beige (intérieur classique en photo dans un grand cadre arrondi, encart de plan posé sur la photo, cartes blanches aux titres en serif, flèches dans des cercles) ; (2) une planche de matériaux (noyer, bois rainuré, marbre, pierre beige, poignées en bronze foncé, lin, pastilles de couleur, capitales très espacées) ; (3) un mur d'enduit sculpté en vagues sous une lumière chaude rasante ; (4) l'appli « Azure & Oak » (photos dans des cadres arrondis, gros titres serif, petites capitales espacées pour les lieux, filtres en pastilles, barre d'onglets flottante en bas, parcours de réservation avec carte récapitulative).
On prend leur esprit, pas leurs pixels : calme, chaud, tactile, éditorial ; beaucoup d'air ; la matière et la lumière font le luxe, pas les effets.

Couleurs (noir, gris foncé, brun, beige, doré). Une couleur = un rôle :
- ivoire #F4EFE8 : fond de page ; carte #FBF8F3 ; lin #EAE2D6 : surfaces alternées ; greige #CFC6BB : filets et pastilles
- noir chaud #1F1A17 : texte, bouton principal ; charbon #2B2623 : sections sombres, pied de page ; noyer #4A3526 : moments sombres chauds
- texte secondaire #6B5F55 (5,4:1 sur ivoire) ; taupe #A89584 : décor seulement, jamais du texte
- bronze #AE8A56 : le seul accent (filets, icône active, gros titres en accent) ; bronze lisible #7D6035 pour les petits textes sur fond clair (5,1:1) ; doré clair #C9A876 sur fond sombre (6,7:1)
- Rythme : la page est claire. Un ou deux moments sombres seulement (Méthode ou l'appel final, et le pied de page). Pas de dégradé décoratif, pas de verre généralisé.

Typographie : Prata pour les titres (relevée sur le logo, déjà utilisée sur la carte de visite et les t-shirts) et Albert Sans pour le reste. Prata n'a pas d'italique : le mot mis en accent dans un titre passe en bronze, jamais en faux italique. Petites capitales espacées (11–12 px, interlettrage 0,16 em) pour les surtitres, les lieux et les catégories, comme « SANTORINI, GREECE » dans la référence 4. Titres grands, textes courts et petits (16–17 px, 65 caractères par ligne au plus).

Formes : cartes et images à 12 px d'arrondi, grand cadre d'ouverture à 20 px, champs à 10 px. Boutons et filtres en pastille. Ombres très douces et chaudes (0 1px 2px rgb(31 26 23/.04), 0 10px 30px rgb(31 26 23/.07)). Filets de 1 px greige. Grain d'enduit très léger sur l'ivoire (moins de 4 %, image statique). Signature unique, tirée de la référence 3 : le bord bas du cadre d'ouverture suit une courbe douce, comme un enduit. Elle n'apparaît nulle part ailleurs.

Images : toujours dans un cadre arrondi, avec une marge de page (jamais collées aux bords), une étalonnage chaud et cohérent. Signature « du premier plan à la dernière clé » : quand un chantier a un croquis ou un plan, une petite carte du plan (bord ivoire, ombre douce) se pose sur la photo finie. Une seule grande image par écran.

Icônes : trait fin de 1,5 px, extrémités arrondies, à partir de src/components/ui/Icons.jsx (pas de lucide). Flèche dans un cercle de 36 px, en contour, sur les cartes cliquables.

Mouvement (emil-design-eng) :
- entrées au défilement : fondu + 12 px, 240 ms, cubic-bezier(.22,1,.36,1), en cascade de 40 ms ;
- appui : scale(.97) ;
- survol : 180 ms ;
- aucun rebond, aucun ease-in, aucun scale(0), aucune parallaxe lourde, aucun curseur personnalisé.

# Navigation (demande explicite du client)
Desktop, épurée comme la référence 1 :
- logo à gauche (monogramme CR + CHAUDREL RÉNOVATION en capitales espacées + « SCHAERBEEK · BELGIQUE » en très petit) ;
- 4 liens : Réalisations · Savoir-faire · Matériaux · Notre histoire, en Albert Sans 14 px ;
- à droite, une pastille contour « Parler de votre projet » ;
- pas de barre visible en haut de page. Au défilement, fond ivoire à 88 % + flou léger + filet de 1 px en bas, sans changement de hauteur ;
- lien actif : trait bronze de 1 px sous le texte ; survol : le trait se dessine de gauche à droite (180 ms).

Mobile, comme la référence 4 :
- en haut : logo à gauche, bouton menu à droite (icône à deux traits). Le menu s'ouvre en plein écran ivoire : toutes les pages en Prata 32 px (Réalisations, Savoir-faire, Matériaux, Méthode, Notre histoire, FAQ), puis la pastille « Parler de votre projet », Appeler et WhatsApp ;
- en bas : barre d'onglets flottante, décollée de 12 px des bords et de la zone sûre, arrondi 22 px, carte #FBF8F3 à 92 % + flou, filet greige, ombre douce, hauteur 64 px. 4 onglets icône + libellé 11 px : Accueil · Réalisations · Savoir-faire · Contact. Onglet actif : icône pleine noir chaud, libellé en 600, petit point bronze. « Contact » ouvre une feuille montante (Parler de votre projet, Appeler Alberto, Appeler Matteo, WhatsApp, e-mail). La barre remplace l'actuelle MobileBar et se cache quand un champ de formulaire a le focus ;
- accessibilité : `nav aria-label`, `aria-current="page"`, ordre de tabulation logique, piège du focus dans le menu et la feuille, Échap pour fermer.

# Structure (détail dans docs/ARCHITECTURE-SITE.md)
Appel principal unique sur tout le site : « Parler de votre projet » → /devis, avec « Devis gratuit · réponse sous 48 h » à côté. Un seul bouton principal par écran. Titres de 8 mots au plus, textes de 25 mots au plus.

Accueil (7 écrans max sur ordinateur, 11 sur téléphone) :
1. Ouverture. Surtitre « RÉNOVATION COMPLÈTE · BRUXELLES ET BELGIQUE » à l'intérieur du H1, puis « Du premier plan à la dernière clé. » (« dernière clé » en bronze). Une ligne de texte, le bouton principal, un lien vers les réalisations. Grande photo de chantier fini, avec l'encart d'un vrai plan.
2. Pourquoi Chaudrel : 4 faits validés sur une ligne entre deux filets.
3. Réalisations : 3 chantiers (1 grand, 2 moyens).
4. Savoir-faire : 3 domaines (Intérieur · Enveloppe · Extérieur).
5. Méthode : 4 étapes, en moment sombre, avec photo de plans ou de croquis.
6. Matériaux : planche façon référence 2, 5–6 matériaux réels avec pastilles.
7. Fondateurs : photo sur chantier, rôles, lignes directes.
8. Avis : masqué tant que non validés.
9. Appel final.

Réalisations :
- filtres en pastilles Tout · Intérieur · Enveloppe · Extérieur, comme la référence 4 ;
- cartes : photo, nom en Prata, LIEU · MÉTIER en petites capitales, flèche ;
- fiche chantier : photo plein cadre, ligne de faits, « Le lieu » et « Notre intervention » (40 mots chacun au plus), galerie avec croquis et avant/après si c'est une vraie paire, métiers mobilisés, chantier suivant, appel.

Savoir-faire : les 3 domaines et leurs 6 métiers. Page métier :
- ce que nous prenons en charge (groupes de services.js) ;
- matériaux du métier ;
- réalisations liées ;
- 2 ou 3 questions ;
- appel pré-rempli `/devis?metier=`.

Matériaux (nouvelle page /materiaux, menu desktop) : familles (bois, pierre et céramique, enduits et plâtre, briques et façade, toiture et zinguerie), uniquement les matériaux réellement fournis. Pour chacun : photo en gros plan, nom, une ligne, métiers où il sert. Section « Choisis avec vous » : Matteo accompagne le choix des matériaux.

Méthode (/methode) :
- 4 étapes ; chacune a une photo (visite, plans et croquis, chantier, remise des clés) et « ce que vous recevez » ;
- « La relation » : un interlocuteur, comment on vous tient informé (uniquement ce qui est validé) ;
- zone d'intervention (carte de Belgique) ;
- 3 questions.

Notre histoire (/a-propos) :
- « Depuis 2009. » ;
- récit en 3 paragraphes courts (les finitions intérieures, métier d'origine ; puis les chantiers complets ; toute la Belgique), aucun jalon inventé ;
- les fondateurs en portrait ;
- Pourquoi nous : 4 engagements ;
- Nos relations : partenaires et fournisseurs seulement s'ils sont fournis ;
- informations : siège, TVA, assurance RC une fois confirmée.

Parler de votre projet (/devis), sur le modèle du parcours de réservation de la référence 4 :
- formulaire en 4 étapes avec barre de progression : projet, lieu et calendrier, budget facultatif, coordonnées et photos. On garde les champs et l'API actuels ;
- carte récapitulative avant l'envoi ;
- colonne « Et ensuite ? » : réponse sous 48 h, visite gratuite, devis détaillé ;
- confirmation claire.

FAQ : 3 thèmes (Devis et budget · Chantier · Métiers et zone).

Pied de page (charbon) : Chaudrel (adresse, TVA), Savoir-faire, Explorer, Contact (Alberto, Matteo, e-mail, WhatsApp, réseaux, fiche Google quand elle existe), mentions légales.

# Photos du client
Elles arrivent classées par dossier : facade, toit, piscine, ouvertures, plans, croquis, maquettes-3d, chantier, materiaux, interieurs, terrasses, jardin, vues-aeriennes, divers.
1. Inventaire : un tableau `docs/PHOTOS.md` (fichier, dossier, provenance, chantier, emplacement prévu, alt).
2. Conversion dans `public/photos/` au format WebP avec les variantes existantes (voir src/lib/image.js et src/data/image-variants.json) ; noms en kebab-case parlants.
3. Placement : facade et toit → Enveloppe ; piscine, terrasses, jardin → Extérieur ; interieurs → Intérieur ; plans, croquis, maquettes-3d → encarts de plan, Méthode, fiches chantier ; chantier → Méthode et Notre histoire ; materiaux → Matériaux ; vues-aeriennes → zone ou ouverture de remplacement.
4. Textes alternatifs factuels (ce que montre la photo), jamais flatteurs.

# SEO (dans le même chantier)
- title ≤ 60 caractères, description de 120 à 155 caractères, alignés sur les vrais métiers ;
- JSON-LD réécrit à partir de services.js (aujourd'hui il cite encore cuisine, électricité…) ;
- le canonical reste https://chaudrelrenovation.be (le domaine sera relié à Vercel par le client) ;
- sitemap à jour avec /materiaux ;
- un H1 contenant « rénovation » et « Bruxelles ».

# Façon de travailler
Lot 0 : lire, poser les questions bloquantes (une seule fois, regroupées), écrire le plan.
Lot 1 : jetons de couleur, typographie, formes, navigation desktop et mobile, menu, feuille Contact, pied de page.
Lot 2 : accueil.
Lot 3 : réalisations et fiches.
Lot 4 : savoir-faire, pages métier, matériaux.
Lot 5 : méthode, notre histoire, FAQ, devis.
Lot 6 : SEO, performance, accessibilité, finitions.
À chaque lot :
- `npm run build` sans erreur ;
- captures à 1440 et 390 px (plus 768 pour l'accueil), avec états survol et focus, menu et feuille ouverts ;
- zéro erreur console ;
- `impeccable detect` sur les fichiers modifiés ;
- commit, push, aperçu Vercel vérifié ;
- DESIGN.md et docs/memory mis à jour (décisions numérotées après D-032).
Ne jamais annoncer un résultat sans l'avoir vérifié par une commande. À la fin, lister ce qui n'a pas été vérifié.

# Questions à poser si les réponses ne sont pas déjà fournies
1. Cuisines, salles de bain et châssis : faits par Chaudrel ? Si oui, ajout dans Intérieur et Enveloppe.
2. Qui dessine les plans, croquis et maquettes 3D (Matteo, en interne) ?
3. Pour chaque chantier : commune, type de bien, année, accord du client pour les photos.
4. Liste des matériaux réellement utilisés, et des partenaires ou fournisseurs qu'on peut citer.
5. Assurance RC (attestation), horaires réels, fiche Google.
```
