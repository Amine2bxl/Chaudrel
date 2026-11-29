# QA_REPORT — Tests et anomalies

## Référence avant refonte (LOT 0, 2026-11-28, commit aa4f685)

| Contrôle | Résultat | Méthode |
|---|---|---|
| `npm run build` | OK, 21 pages pré-rendues, sitemap 20 URL | terminal |
| Console (9 routes, 1440 px) | aucune erreur ni avertissement | Playwright/Chromium |
| Débordement horizontal (9 routes, 1440 px) | aucun | `scrollWidth - innerWidth` |
| Tests automatisés | aucun dans le projet | — |
| Poids JS | 297 ko (97 ko gzip) + React 141 ko (45 ko gzip) | sortie Vite |

## Anomalies relevées à l'audit

| # | Anomalie | Gravité | Lot |
|---|---|---|---|
| A1 | Photos de métiers mal attribuées (piscine, finitions, extérieur) | élevée (crédibilité) | 1 |
| A2 | Hero en photo de banque d'images | élevée | 2 |
| A3 | Paires avant/après qui ne montrent pas le même lieu | élevée | 5 |
| A4 | Brouillon du devis : données personnelles et fichiers en `localStorage` sans expiration | moyenne (RGPD) | 7 |
| A5 | Total des pièces jointes mal calculé côté client (`reduce`) | moyenne | 7 |
| A6 | Pas de vérification d'e-mail ni de récapitulatif avant envoi | élevée (brief) | 7 |
| A7 | Types de fichiers vérifiés sur le type MIME déclaré seulement | moyenne (sécurité) | 7 |
| A8 | Métadonnées annonçant des métiers non présentés (cuisine, salle de bain, électricité…) | moyenne (SEO) | 8 |
| A9 | Anciennes URL `/fr/*` du site historique sans redirection | élevée (SEO) | 8 |
| A10 | Notification interne avec un numéro codé en dur dans l'e-mail de confirmation | faible | 7 |

## Configuration requise pour les fonctions serveur (Vercel)

| Variable | Rôle | État |
|---|---|---|
| `RESEND_API_KEY` | envoi des e-mails (code, notification, confirmation) | à créer |
| `LEAD_FROM_EMAIL` | expéditeur vérifié chez Resend (domaine chaudrelrenovation.be) | à créer |
| `LEAD_TO_EMAIL` | destinataire des demandes | à créer, obligatoire (adresse provisoire du brief pendant les tests) |
| `LEAD_BCC_EMAIL` | copie cachée (facultatif) | — |
| `OTP_SECRET` | clé de signature des codes de vérification, 32 caractères aléatoires ou plus (`openssl rand -base64 32`) | à créer |

Les résultats des lots suivants sont ajoutés ci-dessous.

## Résultats après refonte (2026-11-28, branche claude/clever-shannon-vvwwuo)

| Contrôle | Résultat | Méthode |
|---|---|---|
| `npm run build` | OK : 30 pages pré-rendues + 404.html, sitemap 28 URL, llms.txt généré | terminal |
| `npm test` (API + données + typographie) | 20/20 tests verts, `fr-typo --check` propre | `node --test` |
| Parcours de devis de bout en bout | OK à 1280 et 390 px : présélection `?metier=`, erreurs, photo allégée, téléphone exigé pour WhatsApp, code envoyé, mauvais code refusé, récapitulatif modifiable, envoi avec pièce jointe, accusé de réception, brouillon effacé | `tests/e2e/quote.e2e.cjs` contre `scripts/serve-local.mjs` (Resend simulé) |
| Recette des routes | 30 routes × 375 / 768 / 1440 px : statut, H1 unique, title ≤ 70, description, canonical, JSON-LD valide, alt + dimensions des images, aucun débordement horizontal, aucune erreur console ; 29 liens internes vérifiés | `tests/e2e/site.e2e.cjs` |
| Accessibilité | axe-core WCAG 2.0/2.1/2.2 A-AA à 1440 px sur toutes les routes : 0 violation (état final, animations figées) | axe-core 4.10 |
| Interactions | maquette 3D (liste, clic sur la piscine, lien `#facade`), filtre des réalisations, galerie (flèche, Échap), fenêtre de contact, menu mobile | `tests/e2e/site.e2e.cjs` |
| Performance (390 px, CPU ×4, 9 Mb/s, 170 ms) | LCP 0,67 à 1,95 s ; CLS 0,000 partout ; temps bloquant ~90 à 230 ms ; JS 66 ko gzip + React 45 ko gzip | PerformanceObserver dans Chromium |

### Non vérifié
- Safari, Firefox (pas de view-timeline : la maquette des fiches chantier s'affiche directement dans sa vue finale), vrais téléphones.
- Envoi réel des e-mails : les variables Resend ne sont pas configurées ; tout le parcours a été testé avec un Resend simulé.
- Redirections 301 de `vercel.json` : vérifiées par test de cohérence avec le routeur, pas sur un déploiement Vercel.
- Lecteurs d'écran réels (VoiceOver, NVDA) : seulement la structure (axe, rôles, libellés).

## Analytics

Aucun outil branché : `track()` ne fait rien, aucun cookie, pas de bandeau requis. Événements prêts
(`src/lib/analytics.js`) : clic devis (avec source), début, étape, abandon, code envoyé, adresse vérifiée,
échec de vérification, récapitulatif affiché, envoi, succès, erreur, téléphone, WhatsApp, e-mail, ouverture de
la fenêtre de contact, réseaux sociaux, page métier, choix sur la maquette, consultation et filtre des
réalisations, avant/après, article lu.

Pour activer : un outil sans cookie (Vercel Web Analytics ou Plausible) évite le consentement ; il suffit de
charger son script (et d'ajouter son domaine à la CSP de `vercel.json`). GA4 exigerait un bandeau de
consentement : non recommandé à ce stade.

## Recette après la correction DA (D-030, 2026-11-28)

| Contrôle | Résultat | Méthode |
|---|---|---|
| `npm run build` | OK, 30 pages pré-rendues, sitemap 28 URL | terminal |
| `npm test` | 20 tests OK, typographie française OK | node --test, fr-typo |
| Parcours de devis (e2e) | 9 étapes OK : présélection, erreurs, photo allégée, code faux / bon, modification depuis le récapitulatif, envoi avec pièce jointe, accusé, brouillon effacé, aucune erreur console | Playwright, e-mails simulés |
| Recette du site (e2e) | 30 routes × 375 / 768 / 1440 : aucun débordement, aucune erreur console, axe WCAG 2.0/2.1/2.2 AA sans violation, 29 liens internes valides ; maquette, filtre, galerie, fenêtre de contact, menu mobile OK | Playwright + axe-core |
| Comparaison visuelle PR #7 / résultat | accueil, métier (toiture), réalisations, devis à 1440 : même identité (verre, bronze, Prata, intro de la porte) ; toutes les pages à 1440 et 12 à 390 relues | captures Chromium |
| Intro de la porte | logo, ouverture, devise, passage vers la photo : OK à 1440 et 390 | captures à 0,4 s / 1,4 s / 4 s |

Non vérifié : Safari, Firefox, vrais téléphones ; envoi réel des e-mails (Resend non configuré) ; rendu sur Vercel.

## Revue de sécurité indépendante (2026-11-28, commit 1572325)

Aucune faille critique ni élevée ; aucun chemin d'envoi sans adresse vérifiée. Corrigé :

| # | Constat | Correctif |
|---|---|---|
| M1 | Une page tierce pouvait déclencher l'envoi de codes (`fetch` en `no-cors`, corps `text/plain`), variantes `+tag` / points Gmail hors limite | `fromOwnForm` : JSON obligatoire, `sec-fetch-site` = `same-origin` ; clé de limite `mailboxKey` ; plafonds 20 codes / IP / jour et 80 / instance / jour ; le formulaire affiche téléphone et WhatsApp sur un refus 429 ou une erreur 5xx |
| F2 | Une vérification permettait des envois illimités pendant 1 h | preuve valable 20 min ; 2 demandes par heure et par adresse |
| F3 | Compteur qui grossit sans fin au-delà de la limite | liste bornée à `max + 1` |
| F4 | Adresse Gmail personnelle en repli, en clair dans un dépôt public | repli supprimé ; `LEAD_TO_EMAIL` obligatoire ; adresse retirée du code et des docs (elle reste dans l'historique git) |
| F5 | Faux PDF / MP4 acceptés sur leur en-tête | `%%EOF` exigé ; boîte `ftyp` contrôlée ; octets réencodés après vérification |
| Info | Hôte Google Fonts inutile dans la CSP ; pas de HSTS explicite ; jetons de code et preuves non typés ; `OTP_SECRET` ≥ 16 ; serveur local ouvert sur toutes les interfaces | CSP resserrée ; `Strict-Transport-Security` ; champ `t` (`otp` / `proof`) vérifié, jeton à plus de deux parties refusé ; `OTP_SECRET` ≥ 32 ; serveur local sur 127.0.0.1, chemins confinés à `dist/`, `%` mal formé géré |

Tests : 24 tests API et données (dont origine, variantes d'adresse, jeton de code refusé comme preuve, limite par adresse, faux fichiers). Non vérifié sur Vercel : écrasement de `x-forwarded-for`, présence de `sec-fetch-site` derrière le proxy, plan Resend.

