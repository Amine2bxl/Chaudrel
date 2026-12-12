# Plan de la refonte — décembre 2026

Base : `main` (2cfea4a) + documents de la PR #12 (`docs/ARCHITECTURE-SITE.md`, `docs/PROMPT-REFONTE.md`, D-031, D-032). Branche : `claude/awesome-cannon-ekxvqv`. Rien n'est fusionné dans `main`.

## Réponses du client (12/12, D-033 à D-036)

1. Les 17 images jointes sont générées par IA (Grok / Gemini). Utilisables partout sur le site, sans mention « générée par IA ». On les garde hors de Réalisations et des fiches chantier (règle 2 du brief : seuls les vrais chantiers y vont).
2. Ouverture de l'accueil : image IA d'ambiance (salon à moulures), jamais légendée comme un chantier.
3. Chaudrel réalise lui-même cuisines, salles de bain, châssis et portes : 9 métiers en 3 domaines.
4. Matteo dessine les plans et croquis : l'étape 2 de la méthode devient « Plans et devis ». Pas de mention de 3D.

## Métiers (9) et domaines (3)

| Domaine | Métiers |
|---|---|
| Intérieur | Rénovation complète · Finitions intérieures · Cuisines · Salles de bain |
| Enveloppe | Façade · Toiture · Châssis et portes |
| Extérieur | Aménagement extérieur · Piscine |

Les postes des trois nouveaux métiers ne reprennent que des postes déjà présents ailleurs dans `services.js` (démolition, électricité et plomberie, carrelage, menuiserie, finitions…), marqués `TODO_VALIDATION` jusqu'à confirmation du détail.

## Lots

| Lot | Contenu | Vérification |
|---|---|---|
| 0 | Plan, inventaire `docs/PHOTOS.md`, images converties, contrat de direction | — |
| 1 | Jetons (couleur, type, formes, ombres, grain), navigation desktop, barre d'onglets et menu plein écran mobile, feuille Contact, pied de page | build, captures 1440 / 390, menu et feuille ouverts |
| 2 | Accueil : ouverture à bord en courbe + encart de plan, faits, réalisations, savoir-faire, méthode (moment sombre), planche de matériaux, fondateurs, appel final | build, captures 1440 / 768 / 390 |
| 3 | Réalisations (filtres en pastilles par domaine) et fiches chantier | build, captures |
| 4 | Savoir-faire, pages métier, page /materiaux (nouvelle route, pré-rendu, sitemap) | build, captures |
| 5 | Méthode, Notre histoire, FAQ en 3 thèmes, devis en 4 étapes avec récapitulatif | build, captures, envoi en repli 503 |
| 6 | SEO (titles, descriptions, JSON-LD depuis services.js), accessibilité, performance, finitions, revue, DESIGN.md, mémoire | Lighthouse mobile, `impeccable detect`, revue |

## Ce qui ne change pas

Routes et slugs, `/api/lead` et son repli 503, variables Vercel, pré-rendu, sitemap, CSP, polices auto-hébergées, redirections de `vercel.json`, coffret `/c/`, `/liens`, mentions légales.

## Questions encore ouvertes (non bloquantes : l'emplacement reste vide ou masqué)

1. Pour chaque chantier : commune, type de bien, année, accord du client pour publier les photos.
2. Liste des matériaux réellement fournis ; partenaires et fournisseurs qu'on peut citer. En attendant, la page Matériaux ne montre que les matériaux cités dans `services.js`.
3. Assurance RC (attestation), horaires réels, fiche Google.
4. Détail des postes pour cuisines, salles de bain, châssis et portes.
5. Photos des fondateurs (portraits et sur chantier) ; vrais plans ou croquis pour l'encart de l'ouverture ; dossiers de photos réelles.
