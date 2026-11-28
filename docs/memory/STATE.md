# STATE

## Objectif
Refonte intégrale du site Chaudrel selon le brief du 2026-11-28 (stratégie, DA architecturale, 6 métiers, maison 3D interactive, réalisations, devis avec vérification e-mail, SEO, QA). Kit de marque dans `marque/` (inchangé).

## État actuel
- Branche `claude/clever-shannon-vvwwuo`, partie de la PR #7 (maison 3D). PR #5 = ancien site figé (ne pas fusionner sauf retour arrière).
- Suivi détaillé : `docs/PROJECT_STATUS.md` (lots), `docs/IMPLEMENTATION_PLAN.md`, `docs/DESIGN_DECISIONS.md`, `docs/CONTENT_INVENTORY.md`, `docs/ASSET_INVENTORY.md`, `docs/QA_REPORT.md`.
- LOT 0 (audit) fait. Lots 1 à 9 : voir PROJECT_STATUS.

## Décisions clés
- D-002 : réécriture libre, zéro invention.
- D-006 : crème/nuit/bronze, Prata + Albert Sans (logo). D-009 : nuit dominante, crème en champs.
- D-008 : perf d'abord, animations CSS sur la carte graphique.
- D-014/D-015 : `marque/` + `studio/` ; page de remerciement chiffrée.
- D-016 : domaine chaudrelrenovation.be.
- D-018 : boutons à plat (bronze sombre, voile clair).
- D-026 : refonte selon le brief — plus de cartes de verre partout (remplace D-013), hero = vraie photo (remplace l'intro de la porte D-019/D-023/D-024/D-025), maison 3D = outil de découverte (/services, métiers, fiches).
- D-027 : trois responsables (Matteo, Lorenzo, Alberto), rôles non publiés tant que non confirmés.
- D-028 : informations en attente regroupées dans `PENDING` (`src/data/site.js`) ; emplacements photo identifiés tant que `showPlaceholders`.
- D-029 : devis = saisie → code e-mail (HMAC, sans base) → récapitulatif → envoi ; brouillon sans coordonnées, en `sessionStorage`.

## Prochaines étapes
1. Exécuter les lots 1 à 9 (PROJECT_STATUS).
2. Chaudrel : fournir les informations de `docs/CONTENT_INVENTORY.md` §1 et les photos de `docs/ASSET_INVENTORY.md`.
3. Vercel : `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, `LEAD_TO_EMAIL`, `OTP_SECRET` ; relier chaudrelrenovation.be ; créer info@.
4. Carte de visite et coffret : voir `marque/` (inchangé par la refonte).

## Questions ouvertes
- Rôles des responsables, transition, horaires, délai de réponse, partenaires (châssis, piscine).
- Fichier vectoriel natif du logo chez le graphiste ?
