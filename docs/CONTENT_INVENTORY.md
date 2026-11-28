# CONTENT_INVENTORY — Textes et informations à confirmer

Règle : aucune information commerciale, réalisation, certification, coordonnée ou preuve n'est inventée.
Toute donnée modifiable vit dans `src/data/*`. Les informations en attente sont regroupées dans
`PENDING` (`src/data/site.js`) : un drapeau par information, `false` = non publiée.

## 1. Informations à fournir ou confirmer par Chaudrel

| Information | Valeur actuelle | Source | Publiée ? | Où la changer |
|---|---|---|---|---|
| Rôles de Matteo, Lorenzo, Alberto | aucun rôle affiché | brief (volontairement en attente) | noms seulement | `BRAND.team` |
| Transition entre les responsables | rien d'affiché | brief | non | — |
| Histoire de l'entreprise | « fondée en 2009 à Schaerbeek » | BCE (constitution 15/06/2009) reprise de la V1 | oui, sans autre récit | `BRAND.founded` |
| Adresse publique | Rue Henri Stacquet 49-51, 1030 Schaerbeek | site historique / V1 | oui (contact, légal) | `BRAND.address` |
| Téléphones | Matteo +32 493 97 25 17 · Alberto +32 477 27 31 18 | site historique / V1 | oui | `BRAND.phones` |
| E-mail public | info@chaudrelrenovation.be | V1 | oui | `BRAND.email` — la boîte doit exister avant la mise en ligne |
| WhatsApp | +32 477 27 31 18 | par défaut, non confirmé | oui | `BRAND.whatsapp` |
| Horaires | provisoires | — | **non** | `BRAND.hours`, `PENDING.hours` |
| Délai de réponse | « 48 h » noté confirmé dans PRODUCT.md, mais listé « à confirmer » dans le brief | contradictoire | **non** | `BRAND.promises.responseTime`, `PENDING.responseTime` |
| TVA / n° d'entreprise | BE 0812.283.245 | V1 (BCE) | oui (pied de page, légal) | `BRAND.vat` |
| Code NACE | 43.910 Travaux de couverture | V1 | légal seulement | `Legal` |
| Assurance RC | AXA Belgium, police 010.330.000.014 | V1 | légal seulement | `Legal` — demander l'attestation |
| Certifications, agréments | aucun connu | — | non | — |
| Garanties (décennale…) | aucune connue | — | non | — |
| Témoignages | 6 avis V1 d'origine inconnue | V1 | **non** (`TESTIMONIALS_VALIDATED = false`) | `src/data/testimonials.js` |
| Note / fiche Google | inexistante | — | non | `GOOGLE_REVIEWS_URL` |
| Chiffres (projets, satisfaction) | aucun | — | non | — |
| Prix, fourchettes, durées de chantier | aucun | — | non | — |
| Zone d'intervention | toute la Belgique | confirmé par le client (août 2026) | oui | `BRAND.zone` |
| Travaux avec partenaires (châssis, technique piscine) | inconnu | marques visibles sur des photos | non affirmé | — |
| Prestations détaillées par métier | postes du site historique (`services.js`) | chaudrelrenovation.be | oui | `src/data/services.js` |
| Détails des chantiers (lieu, année, besoin, contraintes, matériaux) | non renseignés | — | champs masqués si vides | `src/data/projects.js` |
| Autorisation de publier les photos | non confirmée | — | photos publiées (déjà publiques sur le site historique) | — |
| Adresse de notification des devis | provisoire : adresse de test d'Amine (`LEAD_TO_EMAIL` absent) | brief | jamais affichée | variable Vercel `LEAD_TO_EMAIL` |

## 2. Contenus du site

| Page | Rédaction | Faits à confirmer dedans |
|---|---|---|
| Accueil | à réécrire (LOT 2) | — |
| Services + 6 métiers | à réécrire (LOT 3-4) | prestations par métier, partenaire piscine |
| Réalisations + fiches | descriptions factuelles des photos (existantes), structure enrichie (LOT 5) | lieux, années, besoins, matériaux |
| Méthode | à réécrire (LOT 6) | aucun délai |
| À propos | à réécrire (LOT 6) | rôles, portraits, histoire |
| Contact | à créer (LOT 6) | horaires |
| FAQ | à réécrire (LOT 6) | — |
| Conseils | à créer (LOT 6) | contenu général, sans chiffre ni règle locale affirmée |
| Devis (libellés, aides, erreurs, confirmations, e-mails) | à réécrire (LOT 7) | délai de réponse |
| Légal | à séparer et mettre à jour (LOT 6) | NACE, assurance |
| Métadonnées, alt, JSON-LD, llms.txt | à réécrire (LOT 8) | — |

Ce tableau est complété à chaque lot (colonne « Rédaction » → « finalisé »).
