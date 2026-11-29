# STATE

## Objectif
**Mission master du 2026-11-29 (6 lots séquentiels, validation à chaque lot)** : LOT 1 (audit) livré dans `docs/AUDIT_V3.md`, en attente de validation. Hero de référence = celui de `main` (piloté par le défilement), plus celui de la PR #7. Matteo seul contact public. Palette minérale, verre stratégique, 3D réaliste guidée au défilement, devis QCM 8 étapes.

Refonte structurelle, fonctionnelle et technique du site Chaudrel (brief du 2026-11-28) **dans l'identité visuelle de la PR #7** (D-030). Kit de marque dans `marque/` (inchangé).

## État actuel
- Branche `claude/clever-shannon-vvwwuo`, PR #8 (brouillon, contient la PR #7). PR #5 = ancien site figé.
- Lots 0 à 9 faits (PROJECT_STATUS). Correction DA faite : couche visuelle PR #7 restaurée, toutes les pages PR #8 recomposées en cartes de verre ; recette verte (build, 20 tests, e2e devis, e2e site 30 routes × 3 largeurs avec axe).
- Suivi : `docs/PROJECT_STATUS.md`, `docs/DESIGN_DECISIONS.md`, `docs/CONTENT_INVENTORY.md`, `docs/ASSET_INVENTORY.md`, `docs/QA_REPORT.md`. Système visuel : `DESIGN.md`.

## Décisions clés
- D-002 : réécriture libre, zéro invention.
- D-006 / D-009 : nuit chaude, bronze, Prata + Albert Sans (logo).
- D-016 : domaine chaudrelrenovation.be.
- D-027 : trois responsables (Matteo, Lorenzo, Alberto), rôles non publiés tant que non confirmés.
- D-028 : informations en attente dans `PENDING` (`src/data/site.js`).
- D-029 : devis = saisie → code e-mail (HMAC, sans base) → récapitulatif → envoi.
- D-030 : **PR #7 = langage visuel, PR #8 = produit.** Toute page se construit avec `PageHeader`, `Panel`, `Row` / `Chip` / `GroupLabel`, boutons bronze en pilule ; aucune nouvelle identité. Remplace la partie DA de D-026.
- D-030 (exception, remplacée par la mission du 2026-11-29) : le Hero de référence devient celui de `main`, `hero.webp` compris (décision D3 de AUDIT_V3).

## Prochaines étapes
0. LOT 2 **refusé** par le client (2026-11-29) : `main` est la référence visuelle (palette, verre, échelle, compositions). Comparatif et plan de correction : `docs/COMPARATIF_MAIN_LOT2.md`, en attente de validation. Rien de généralisé, pas de LOT 3.
1. Validation visuelle du client ; photo de chantier 1920 px pour le hero.
2. Revue de sécurité faite et corrigée (QA_REPORT) ; à revérifier sur un déploiement Vercel configuré.
3. Chaudrel : informations de `docs/CONTENT_INVENTORY.md` §1 et photos de `docs/ASSET_INVENTORY.md`.
4. Vercel : `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, `LEAD_TO_EMAIL` (obligatoire, plus de repli dans le code), `OTP_SECRET` (≥ 32 caractères) ; relier le domaine ; créer info@.
5. Fusion et mise en production : seulement avec l'accord explicite du client.

## Questions ouvertes
- Rôles des responsables, horaires, délai de réponse, partenaires (châssis, piscine).
- Garder la photo réelle derrière la porte ou revenir à l'image d'ambiance PR #7 ?
- Fichier vectoriel natif du logo chez le graphiste ?
