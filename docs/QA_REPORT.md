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
| `LEAD_TO_EMAIL` | destinataire des demandes | à créer ; sans elle, repli provisoire sur l'adresse de test |
| `LEAD_BCC_EMAIL` | copie cachée (facultatif) | — |
| `OTP_SECRET` | clé de signature des codes de vérification (32 octets aléatoires) | à créer |

Les résultats des lots suivants sont ajoutés ci-dessous.
