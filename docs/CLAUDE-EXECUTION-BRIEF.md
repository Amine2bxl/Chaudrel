# Chaudrel Rénovation — Brief directeur d'exécution Claude

**Statut :** cahier des charges validé par le propriétaire le 28 novembre 2026  
**Dépôt :** https://github.com/Amine2bxl/Chaudrel  
**Branche de travail :** `claude/chaudrel-complete-refonte`  
**Branche de production à préserver :** `main`  
**Document de référence :** ce brief + l'état réel du code sur la branche de travail.  
**Autorisation :** commencer le développement sur cette branche. Aucun merge vers `main`, aucune publication ni modification de production sans accord explicite du propriétaire.

---

## 0. Mandat

Réaliser une refonte complète, cohérente et professionnelle de Chaudrel Rénovation à partir du dépôt existant. Ne pas repartir de zéro et ne pas remplacer une fonctionnalité utile sans justification. Le travail couvre l'architecture UX, le design UI, le copywriting intégral, les médias, les interactions, les performances, le SEO, l'accessibilité et le parcours de demande de devis.

Le site doit devenir un outil commercial premium, humain, crédible et efficace, destiné aux propriétaires qui sont soit en phase de réflexion, soit prêts à demander un devis.

**La composition de chaque page doit être pensée de A à Z.** Ne pas simplement choisir des images, écrire des textes et les empiler. Concevoir chaque écran comme une composition éditoriale complète : ordre, hiérarchie, rythme, proportions, cadrage, densité, espaces, alignements, transitions, points focaux, interactions et responsive. Chaque élément doit avoir une raison éditoriale, esthétique, informative ou commerciale.

Ne pas publier de contenu inventé. Toute information inconnue reste explicitement provisoire ou est masquée jusqu'à validation.

## 1. Règles d'exécution non négociables

1. Travailler exclusivement sur `claude/chaudrel-complete-refonte` ou des branches de travail dérivées de celle-ci.
2. Ne jamais pousser directement sur `main`, ne jamais fusionner, ne jamais déployer en production sans approbation explicite.
3. Avant toute modification, refaire un audit du dépôt, de la branche, des dépendances, des routes, des assets, des composants, des fonctions serveur et de la configuration. L'audit précédent était statique ; vérifier le code actuel, ne pas considérer les anciens rapports comme vérité.
4. Respecter le stack réellement présent. Ne pas migrer de framework ou remplacer l'architecture sans preuve d'un besoin majeur.
5. Conserver et améliorer les fonctionnalités pertinentes existantes : portfolio, pages métiers, carte, formulaire, API e-mail, pré-rendu, navigation, pages légales et système privé `/c/#id.clé`.
6. Ne pas supprimer ni modifier le système privé `/c/#id.clé` sans audit de compatibilité et nécessité démontrée.
7. Ne pas inventer d'adresse, numéro, fondateur actif, certification, garantie, assurance, témoignage, chantier, matériau, chiffre, délai ou promesse.
8. Ne pas afficher un délai garanti de réponse tant qu'il n'est pas confirmé.
9. Ne pas produire un faux devis automatisé : le formulaire génère une demande structurée et un récapitulatif, pas un prix final.
10. Éviter les longs paragraphes, les répétitions, le remplissage, le jargon marketing, l'AI slop et les animations gratuites.
11. Les informations inconnues sont isolées dans une liste de contenus à valider. Ne pas bloquer toute l'implémentation pour des coordonnées ou biographies provisoires.
12. Livrer à chaque lot : périmètre, décisions, fichiers touchés, tests exécutés et résultats, risques restants, captures/preview si disponibles.
13. Enchaîner les lots de manière ordonnée. Si une décision produit non couverte est nécessaire, proposer une recommandation argumentée et documenter l'hypothèse ; ne pas improviser une donnée commerciale.
14. Ne jamais déclarer un test exécuté s'il ne l'a pas été. Si l'environnement ne permet pas un test, le signaler précisément.

## 2. Positionnement et identité commerciale

- Entreprise de rénovation avec la rénovation complète au cœur de son offre.
- Six domaines : rénovation complète, finitions intérieures, aménagement extérieur, toiture, façade, piscine.
- Clientèle prioritaire : particuliers propriétaires ; visiteurs en réflexion et visiteurs prêts à demander un devis.
- Tous types et toutes tailles de projets, sans exclure les interventions ciblées.
- Zone d'intervention : toute la Belgique.
- Promesse : accompagnement de bout en bout.
- Travaux principalement réalisés en interne ; ne jamais prétendre que chaque prestation est toujours réalisée exclusivement par Chaudrel.
- Différenciants à mettre en valeur avec preuves réelles : qualité des réalisations et finitions, maîtrise des différents métiers, accompagnement personnalisé, transparence, relation humaine et proximité, implication des responsables.
- Positionnement tarifaire perçu : premium.
- Ton : professionnel, premium, clair, humain, rassurant, jamais prétentieux.
- Les visiteurs doivent comprendre immédiatement ce que Chaudrel réalise, où, comment le projet se déroule et quelle est la prochaine étape.

Les rôles de Matteo, Lorenzo et Alberto et la transition de direction restent provisoirement vagues. Ne pas attribuer de titres ou rôles publics non confirmés. Préparer une structure éditoriale adaptable. Les coordonnées officielles seront confirmées ultérieurement.

## 3. Architecture cible

Navigation principale :
- Accueil
- Services
- Réalisations
- Notre méthode
- À propos
- CTA principal « Demander un devis »

Pages complémentaires :
- `/conseils` et pages d'articles
- `/faq`
- `/devis`
- `/contact`
- mentions légales / confidentialité
- page de liens existante
- page 404

Services :
- rénovation complète
- finitions intérieures
- aménagement extérieur
- toiture
- façade
- piscine

Réalisations :
- galerie générale avec filtres pertinents
- fiches détaillées des chantiers suffisamment documentés

Accueil : conserver le principe des huit sections, en optimiser la composition et l'ordre si les tests UX le justifient :
1. Hero avec photographie réelle d'une réalisation Chaudrel
2. Signature Chaudrel
3. Nos métiers
4. Nos réalisations
5. Avant / Après
6. Notre méthode
7. À propos
8. Conversion / devis

La carte de la Belgique peut être intégrée dans la section la plus pertinente. Ne pas créer de section uniquement pour remplir.

## 4. UX et direction UI

Créer une identité premium architecturale, minimaliste, intemporelle, avec chaleur humaine. Le résultat doit évoquer une entreprise de rénovation sérieuse et haut de gamme, pas un template SaaS ni un site généré par IA.

### Composition obligatoire de chaque page et section

Pour chaque section, définir et implémenter :
- rôle dans le parcours client et étape AIDAS ;
- message principal et information à retenir ;
- point focal et ordre de lecture ;
- hiérarchie H1/H2/texte/labels/CTA ;
- composition texte-image : proportions, alignements, position, recadrage ;
- ratio et dimensions responsives des images ;
- quantité de contenu visible au premier écran et densité ;
- rythme vertical, marges, espacements et transitions avec les sections adjacentes ;
- contraste, lisibilité, longueur des lignes et largeur des paragraphes ;
- interactions, états hover/focus/active/loading/error/success ;
- comportement précis desktop, tablette et mobile ;
- justification de chaque animation ou effet ;
- alternative accessible si l'interaction ou le média échoue.

Ne jamais placer une photo uniquement pour remplir un vide. Ne jamais utiliser une image d'illustration comme preuve d'un chantier Chaudrel. Ne pas déformer les photos. Ne pas imposer un recadrage qui coupe l'élément architectural essentiel. Utiliser des ratios et focal points cohérents. Les images doivent être optimisées, chargées intelligemment et dotées d'alt text descriptifs utiles.

### Art direction et système visuel

- Typographie éditoriale avec échelle et hiérarchie cohérentes.
- Palette, surfaces, bordures, ombres, rayons et grilles documentés dans un système de design.
- Contrastes accessibles.
- Mise en page avec respiration, alignements rigoureux et densité contrôlée.
- Photographies réelles privilégiées ; ambiance architecturale premium.
- Animations discrètes, utiles, respectant `prefers-reduced-motion`.
- Éviter les effets génériques, les cartes répétées, les glassmorphismes gratuits, les dégradés décoratifs, les énormes titres sans fonction, les grilles monotones et les interfaces surchargées.

### Responsive

Concevoir mobile comme une expérience dédiée et non comme une réduction desktop. Repenser ordre des contenus, recadrages, interactions tactiles, navigation, CTA, densité et formulaires. Vérifier au minimum 320/375/390/768/1024/1440 px, ainsi que les tailles intermédiaires.

## 5. Page Services : maison 3D interactive

Fonctionnalité stratégique à construire sur `/services` :
- représentation 3D ou pseudo-3D architecturale de qualité, avec vraie lisibilité des zones ;
- exploration libre ;
- sélection de six zones : ensemble du bâtiment/rénovation complète, intérieur/finitions, jardin-terrasse/aménagement extérieur, toit/toiture, murs extérieurs/façade, piscine ;
- clic desktop et interaction tactile mobile ; hover seulement comme aide secondaire ;
- sélection visuellement claire et retour à la vue globale ;
- panneau/contenu contextuel : nom du métier, introduction courte, prestations principales, visuel ou réalisation associée, lien « Découvrir ce métier » et CTA devis ;
- liste alternative accessible des six métiers ;
- chargement progressif, fallback utile et contenu disponible si WebGL/3D échoue ;
- aucune interaction ne doit bloquer l'accès aux prestations.
Évaluer la solution technique selon qualité, accessibilité, poids, stabilité mobile et coût de maintenance. Un prototype CSS ancien existe sur une branche historique ; l'inspecter comme référence uniquement, ne pas le reprendre aveuglément. Ne pas ajouter Three.js ou une grosse dépendance sans bénéfice mesurable.

## 6. Copywriting intégral

Tous les textes doivent être réécrits de A à Z, pas seulement corrigés. Créer un copy deck centralisé et cohérent, couvrant toutes les pages et tous les états UI :
- navigation, boutons, CTA, labels, titres, paragraphes, descriptions ;
- page d'accueil et chaque section ;
- page Services et les six pages métiers ;
- portfolio, filtres, fiches projets, légendes ;
- Notre méthode ;
- À propos ;
- Conseils et articles ;
- FAQ ;
- formulaire, aides, erreurs, validation, vérification e-mail, récapitulatif, confirmation ;
- Contact, footer, 404, pages légales ;
- SEO titles, meta descriptions, Hn, alt, Open Graph et données structurées ;
- messages système et états vides.

Méthodes de conception :
- AIDAS : Attention, Intérêt, Désir, Action, Satisfaction ;
- JTBD : besoin concret du propriétaire ;
- PAS quand utile ;
- traitement des objections et réduction de l'incertitude ;
- psychologie de décision, architecture de choix et diminution de la charge cognitive ;
- preuve sociale authentique ;
- information progressive : essentiels d'abord, détails ensuite.

Chaque bloc de texte doit avoir une fonction, une cible, un message et un emplacement. Écrire court, spécifique, naturel et lisible. Pas de remplissage, de superlatifs gratuits, de répétition des mêmes arguments ou de slogans abstraits. Le contenu doit répondre aux questions réelles des prospects : travaux couverts, déroulement, budget, délais (sans inventer), suivi, fiabilité, finitions et étapes suivantes.

Le copywriting ne doit pas créer de faits. Marquer clairement les contenus qui attendent une validation interne. Ne pas publier des articles SEO génériques ou des pages locales artificielles.

## 7. Pages métiers

Conserver six pages distinctes si l'audit confirme leur pertinence SEO et UX. Éviter six templates avec le même texte simplement renommé. Chaque page doit inclure, selon les informations disponibles :
- besoin / situations auxquelles le métier répond ;
- prestations réellement proposées ;
- limites et éventuels partenaires ;
- processus ou points techniques utiles ;
- photos et réalisations associées ;
- questions spécifiques ;
- liens internes contextuels ;
- CTA adapté.

La liste détaillée des prestations existantes dans `src/data/services.js` est une base à vérifier contre la réalité de l'entreprise. La filtration et le traitement de l'eau de piscine peuvent relever d'un partenaire spécialisé ; ne pas les présenter comme une prestation directement exécutée par Chaudrel sans confirmation.

## 8. Réalisations et preuves commerciales

Le portfolio actuel est une base à préserver, mais chaque projet public doit être documenté. Ne jamais inventer un récit à partir d'une simple photo.

Créer/maintenir une structure de fiche projet contenant :
- identifiant interne ;
- type de bien et type de chantier ;
- localisation publiable et autorisation ;
- contexte / demande du client ;
- situation initiale ;
- travaux réellement effectués ;
- étapes ;
- contraintes et difficultés ;
- solutions apportées ;
- matériaux / techniques vérifiés ;
- résultat final ;
- photos avant, pendant et après ;
- dates si disponibles ;
- autorisations d'utilisation et anonymisation ;
- liens vers les métiers concernés.

Les comparaisons avant/après doivent représenter le même lieu et des points de vue comparables. Si la paire n'est pas authentique, ne pas afficher de slider. Ne pas présenter des photos de banque d'images comme des réalisations.

Un document/questionnaire séparé de collecte chantier sera préparé ultérieurement. Pour le développement, mettre en place le modèle de données et les emplacements sans inventer les contenus.

## 9. Formulaire de devis

Créer un parcours fluide, rapide et rassurant, dans une seule expérience sans redirection superflue :
1. type de travaux, type de bien, localisation ;
2. questions conditionnelles selon le projet ;
3. description du besoin, échéance, budget approximatif, photos/documents facultatifs ;
4. coordonnées et moyen de contact préféré ;
5. vérification de possession de l'adresse e-mail ;
6. récapitulatif complet modifiable ;
7. confirmation explicite de l'envoi ;
8. état de succès animé et accessible.

Le système de vérification doit être réel (ex. code à usage unique envoyé à l'adresse fournie), avec expiration, limitation de tentatives, limitation d'envoi et protection contre l'abus. Une simple validation de syntaxe n'est pas une vérification d'adresse.

Après confirmation :
- transmettre la demande et les pièces jointes à l'adresse Chaudrel configurée ;
- envoyer au prospect un récapitulatif et une confirmation de réception ;
- présenter les prochaines étapes sans délai garanti ;
- gérer proprement les échecs et éviter les doubles envois.

Destinataire temporaire : `amineazouzi2009@gmail.com`, stocké dans une configuration centralisée et facile à modifier. Remplacer plus tard par l'adresse officielle confirmée. Ne jamais disperser l'adresse dans les composants.

Le formulaire produit une demande structurée, pas un devis chiffré. Le budget peut être facultatif si cela réduit la friction ; justifier son caractère obligatoire ou non. Ne pas demander une information qui ne sert ni à qualifier le projet ni à le traiter.

Auditer l'API existante, Resend, pièces jointes, validation serveur, taille/types de fichiers, rate limiting, spam, secrets, erreurs et délivrabilité. Ne jamais exposer de clé API. Revoir la sauvegarde locale actuelle : ne pas persister inutilement des données personnelles ou pièces jointes. Ajouter les informations de confidentialité et consentements requis, avec vérification juridique appropriée.

## 10. Contact et CTA

- CTA principal du site : « Demander un devis ».
- Téléphone et WhatsApp comme accès secondaires dès que les coordonnées seront confirmées.
- CTA secondaires contextuels selon la page.
- Prévoir une page Contact accessible en plus de la fenêtre/modale existante si utile.
- Coordonnées actuelles à considérer comme provisoires jusqu'à confirmation.
- Ne pas inventer de numéro, adresse ou disponibilité.

## 11. Conseils / articles

Créer une architecture éditoriale utile, avec catégories raisonnables et fiches d'articles. Prioriser les questions concrètes des propriétaires : préparation d'une rénovation, choix et entretien des matériaux, toiture, façade, finitions, aménagement extérieur, étapes d'un chantier, comparaison de devis. Les sujets techniques doivent être vérifiés. Chaque article doit avoir auteur/validation, date, sources quand nécessaire, lien vers les métiers et CTA non intrusif. Pas de génération massive de pages SEO.

## 12. SEO, langues et migration

- Français uniquement pour le lancement.
- Architecture préparée pour néerlandais et anglais et traduction automatique ultérieure ; ne pas afficher des langues non prêtes.
- SEO national par métier ; zone de service toute la Belgique.
- Contenus uniques, utiles, originaux, cohérents avec l'expérience réelle.
- Optimiser images, alt, noms de fichiers, dimensions, formats, chargement, Open Graph.
- Métadonnées, canonical, sitemap, robots, données structurées, maillage interne.
- Corriger `llms.txt` s'il existe et vérifier toutes ses informations.
- Harmoniser données structurées, marque, services et coordonnées.
- Auditer les routes indexables et le pré-rendu.
- Inventorier exhaustivement les anciennes URL du domaine et mettre en place des redirections permanentes pertinentes avant migration. Ne pas se limiter aux quelques anciennes routes connues.
- Préserver l'autorité SEO et éviter les 404, duplications et chaînes de redirection.

## 13. Sécurité, accessibilité et performance

- WCAG 2.2 AA comme objectif.
- Navigation clavier, focus visible, contrastes, labels, erreurs annoncées, lecteurs d'écran.
- `prefers-reduced-motion`.
- Formulaires validés côté client et serveur.
- Limitation de débit, protection spam, contrôle MIME/taille, stockage sécurisé.
- RGPD : minimisation, information, consentement si requis, durée de conservation, suppression et gestion des pièces jointes.
- Core Web Vitals : LCP, INP, CLS.
- Images responsive AVIF/WebP, dimensions réservées, lazy loading hors écran, priorité maîtrisée pour le hero.
- Code splitting et chargement différé des expériences lourdes.
- Pas de grosse animation si elle dégrade le rendu mobile.
- Tester au minimum les largeurs 320, 375, 390, 768, 1024 et 1440 px.

## 14. Analytics et conversion

Instrumenter et vérifier les événements, sans collecter de données personnelles inutiles :
- vues de pages et parcours ;
- clics CTA devis ;
- ouverture du formulaire ;
- progression par étape ;
- erreurs et abandons ;
- vérification e-mail réussie/échouée ;
- envoi réussi/échoué ;
- clic téléphone / WhatsApp ;
- demande de rendez-vous si le parcours le permet.

Mesurer taux de conversion par page, abandon du formulaire, trafic SEO qualifié, demandes de devis, demandes de rendez-vous, appels et clics WhatsApp. Respecter le consentement applicable avant tout outil de suivi non essentiel.

## 15. Plan de livraison recommandé

Découper le projet en lots avec dépendances, mais commencer maintenant :

**Lot 0 — Audit technique de départ**
- vérifier le HEAD et le diff de la branche de travail ;
- inventaire des routes, composants, assets, contenu, API, SEO, déploiement ;
- exécuter build, lint et tests disponibles ;
- relever risques et fonctionnalités à préserver ;
- produire un plan détaillé et les critères d'acceptation.

**Lot 1 — Fondations design, contenu et architecture**
- tokens, composants, typographie, grille, responsive ;
- architecture de contenu et copy deck complet ;
- navigation, footer, routes et composants partagés.

**Lot 2 — Accueil et pages institutionnelles**
- accueil, méthode, à propos, contact, FAQ ;
- compositions photo/texte étudiées pour chaque section.

**Lot 3 — Services**
- page Services, maison interactive, six pages métiers ;
- alternative accessible, performance et fallback.

**Lot 4 — Réalisations**
- galerie, filtres, fiches, avant/après authentiques ;
- modèle de données chantier prêt pour la collecte.

**Lot 5 — Devis et contact**
- formulaire, vérification e-mail, récapitulatif, API, emails, sécurité, états UX.

**Lot 6 — Conseils, SEO et finition**
- blog, contenus SEO, redirections, métadonnées, données structurées, llms.txt, analytics, audit accessibilité et performance.

Les lots peuvent être réordonnés si les dépendances techniques le justifient. Ne pas sacrifier l'expérience, la qualité des textes ou les tests pour aller plus vite.

## 16. Critères d'acceptation globaux

Le site n'est pas terminé tant que :
- toutes les routes et tous les états UI ont un contenu final ou clairement signalé provisoire ;
- la composition de chaque page est cohérente et responsive ;
- aucune photo n'est trompeuse ou utilisée sans droit ;
- tous les CTA et liens fonctionnent ;
- les six métiers sont compréhensibles et distincts ;
- la maison 3D est utilisable au clavier et au tactile et possède un fallback ;
- le formulaire vérifie réellement l'adresse, envoie une demande et gère les erreurs sans perte de données ;
- les emails et pièces jointes sont testés ;
- les redirections historiques sont recensées et vérifiées ;
- les pages et métadonnées SEO sont cohérentes ;
- les données personnelles sont protégées ;
- les tests automatisés et manuels passent ;
- les performances mobile sont satisfaisantes ;
- le site a été vérifié en FR, sans faux contenu NL/EN ;
- les informations commerciales non confirmées sont absentes du contenu public.

## 17. Éléments provisoires / à collecter

Ne bloquent pas le démarrage :
- rôles exacts de Matteo, Lorenzo et Alberto ;
- histoire et chronologie de l'entreprise ;
- coordonnées officielles, téléphone, WhatsApp, e-mail, adresse ;
- dossiers détaillés des chantiers, photos et autorisations ;
- témoignages clients authentiques ;
- assurances, certifications, garanties et qualifications ;
- limites précises de couverture ou prestations sous-traitées ;
- configuration finale de l'envoi e-mail.

Maintenir un fichier `docs/CONTENT-VALIDATION.md` ou équivalent recensant chaque fait à valider, son emplacement et son statut. Aucun placeholder interne ne doit fuiter sur le site publié.

---

## Instruction de démarrage à Claude

Commence immédiatement sur cette branche. Fais d'abord le Lot 0, puis attaque les lots dans l'ordre de dépendance sans attendre une nouvelle phase de réflexion générale. Tu as l'autorisation de développer, tester et corriger sur cette branche. Tu n'as PAS l'autorisation de fusionner vers `main`, de déployer en production, de changer le domaine ou de publier des informations non confirmées.

À chaque étape, privilégie la qualité réelle du résultat plutôt que le nombre de composants ou la quantité de code. La qualité de la composition visuelle — textes, photographies, images, visuels, espaces, proportions, rythme et responsive — est aussi importante que la qualité du code. Pour chaque page, livre une expérience intentionnelle, crédible, accessible, rapide et orientée vers la conversion.
