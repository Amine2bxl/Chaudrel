# IMPLEMENTATION_PLAN — Refonte intégrale Chaudrel

Lots séquentiels, une seule mission. Chaque lot : audit → plan → conception → code → build → captures 375 / 768 / 1440 → corrections → docs → commit.

## Architecture cible

### Navigation
Accueil · Services · Réalisations · Notre méthode · À propos — CTA « Demander un devis ».
Secondaire (menu mobile, pied de page) : Conseils, FAQ, Contact, Mentions légales, Confidentialité.

### Routes
| Route | Page | Mode |
|---|---|---|
| `/` | Accueil | Persuader |
| `/services` | Six métiers + maison 3D interactive | Expérience |
| `/services/:slug` ×6 | Page métier | Persuader |
| `/realisations` | Galerie filtrable | Expérience |
| `/realisations/:slug` | Fiche chantier | Expérience |
| `/methode` | Notre méthode | Lire |
| `/a-propos` | À propos | Persuader |
| `/contact` | Contact | Opérer |
| `/conseils`, `/conseils/:slug` | Conseils | Lire |
| `/faq` | FAQ | Lire |
| `/devis` | Demande de devis | Opérer |
| `/mentions-legales`, `/confidentialite` | Légal | Lire |
| `/liens` | Liens (bios réseaux, noindex) | Opérer |
| `*` | 404 | — |

Redirections permanentes (vercel.json + routeur) : `/fr/*` du site historique, `/legal/politique-mentions`, `/link`, `/links`.

## Compositions (wireframes)

Grille 12 colonnes, gouttière 24/32 px, marges 20 / 32 / 48 px. Alternance de champs « nuit » (fond dominant) et de champs « papier » crème.

### Accueil
1. **Hero** (nuit, ≥ 100svh − nav). Desktop : texte 6 col. (H1, chapeau, deux CTA, ligne de faits), photo réelle verticale 6 col. jusqu'au bord droit, légende factuelle sous la photo. Mobile : photo pleine largeur 4/5 en tête, puis H1, chapeau, CTA.
2. **Signature** (papier) : une phrase de position en Prata sur 8 col., puis trois colonnes séparées par des filets (plusieurs métiers, devis poste par poste, responsables joignables).
3. **Nos métiers** (nuit) : à gauche titre + lien vers la maison 3D ; à droite index des six métiers (nom en Prata, phrase de valeur). Desktop : survol/focus d'une ligne → la maquette 3D tourne vers la partie concernée dans un cadre collant.
4. **Nos réalisations** (nuit) : mosaïque asymétrique (1 grande 7 col. + 2 empilées 5 col.), légendes sous les images, lien vers la galerie.
5. **Avant / après** : comparateur accessible (curseur + boutons). Rendu seulement avec une paire valide ; sinon emplacement identifié (drapeau `SHOW_PLACEHOLDERS`).
6. **Notre méthode** (papier) : quatre étapes sur une ligne horizontale (verticale sur mobile), lien vers /methode.
7. **À propos + zone** (nuit) : texte entreprise + trois responsables (portraits à venir) ; carte de Belgique (provinces) dans la même section.
8. **Conversion** : bandeau de clôture du pied de page (devis, téléphone, WhatsApp).

### /services
En-tête (H1 + intro). Scène : maison 3D (7 col.) + panneau (5 col.) : liste des six métiers (contrôle accessible) puis fiche du métier choisi (titre, introduction, prestations, visuel, « Découvrir le métier », « Demander un devis »). Clic/toucher sur la maison = choix du métier ; bouton « Vue d'ensemble ». Mobile : scène 4/3, puces des métiers défilantes, fiche dessous. Puis index des six métiers (liens) — l'alternative sans 3D.

### Page métier
En-tête (fil d'Ariane, H1, intro, CTA). Visuel : photo réelle si elle existe, sinon maquette 3D cadrée sur la partie. Prestations par groupes (papier, colonnes à filets). « Comment nous l'abordons » : 3 à 4 points concrets propres au métier. Réalisations liées. Questions du métier. Autres métiers. Clôture.

### Réalisations
En-tête + filtre par métier. Grille éditoriale variée (première fiche en grand). Fiche : en-tête + méta (type de projet, bien, lieu, année si confirmés), grande photo, récit + données (besoin, travaux, contraintes, solutions, matériaux : affichés seulement si renseignés), maquette 3D des parties traitées, galerie (agrandissement), avant/après si valide, services liés, précédent/suivant.

### Méthode
En-tête, quatre étapes en blocs alternés (ce qui se passe, ce que vous recevez), questions du déroulement, clôture. Aucun délai promis.

### À propos
En-tête, texte entreprise, trois responsables (portraits et rôles à confirmer), ce qui distingue l'approche, zone (carte), identité légale, clôture.

### Contact
En-tête ; colonne principale : devis en ligne, téléphones, WhatsApp, e-mail, siège ; colonne latérale : quoi préparer, lien conseil.

### Conseils
Index éditorial des articles ; article : titre, chapeau, sommaire, sections, métiers liés, clôture.

### Devis
1 Projet (type, bien, description, pièces jointes) → 2 Lieu et calendrier → 3 Coordonnées (+ moyen de contact préféré) → 4 Code reçu par e-mail (en ligne) → 5 Récapitulatif modifiable → envoi → confirmation. Colonne latérale : la demande qui se construit, coordonnées directes.

## Lots

| Lot | Contenu | Dépendances |
|---|---|---|
| 0 | Audit, plan, inventaires, docs de suivi | — |
| 1 | Jetons, CSS, primitives, Navbar, Footer, MobileBar, en-tête de page, données centralisées (`PENDING`, responsables, photos) | 0 |
| 2 | Accueil | 1 |
| 3 | /services + `House3D` interactive (zones cliquables, piscine, terrasse, jardin, intérieur) | 1 |
| 4 | Six pages métiers (contenu `approach`, visuels) | 3 |
| 5 | Réalisations, fiches, avant/après, agrandissement | 1, 3 |
| 6 | Méthode, À propos, Contact, FAQ, Conseils (+ articles), légal séparé, 404, liens | 1 |
| 7 | Devis : API OTP (HMAC), récapitulatif, notifications, sécurité fichiers, brouillon, tests `node --test` | 1 |
| 8 | Copywriting final, SEO (routes, JSON-LD, sitemap, redirections, llms.txt) | 2–7 |
| 9 | Analytics, e2e Playwright toutes routes 375/768/1440, a11y, perf, revue indépendante, PR | 8 |
