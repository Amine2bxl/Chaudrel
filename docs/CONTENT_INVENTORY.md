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
| Numéro et e-mail du site historique | le site historique affiche **0475 46 17 13** et **info@chaudrel.be**, différents des numéros et de l'e-mail utilisés ici | www.chaudrelrenovation.be (relevé 2026-11-28) | non (ceux de la V2 sont affichés) | confirmer lesquels sont officiels |
| « Entreprise familiale », responsables présents sur les chantiers | affiché (accueil, à propos) | site historique de Chaudrel (« société familiale », « notre patron est présent sur le chantier ») | oui | confirmer la formulation |
| « Le devis distingue fourniture et pose » | FAQ, page Finitions | pratique décrite dans la V2, origine non tracée | oui | confirmer |
| Partie technique d'une piscine (filtration) | « se précise à la visite » | aucune | neutre | dire si Chaudrel la réalise ou passe par un partenaire |
| Adresse de notification des devis | provisoire : adresse de test du brief, à saisir dans `LEAD_TO_EMAIL` (aucune valeur dans le code) | brief | jamais affichée | variable Vercel `LEAD_TO_EMAIL` (obligatoire) |

## 2. Contenus du site

| Page | Rédaction | Faits à confirmer dedans |
|---|---|---|
| Accueil | finalisé | portraits, photos avant/après |
| Services + 6 métiers | finalisé (intro, prestations, approche, FAQ, SEO par métier) | prestations détaillées, partenaire piscine, photos finitions et piscine |
| Réalisations + fiches | finalisé : descriptions factuelles des photos ; champs besoin/contraintes/solutions/étapes prêts et masqués | lieux, années, besoins, matériaux, autorisations |
| Méthode | finalisé, aucun délai | — |
| À propos | finalisé, sans rôles ni récit inventé | rôles, portraits |
| Contact | finalisé ; horaires masqués | horaires, coordonnées officielles |
| FAQ | finalisé (3 thèmes, 12 questions) | fourniture/pose |
| Conseils | 5 articles finalisés, sans chiffre ni règle locale affirmée (renvois aux sources officielles) | relecture métier par Chaudrel conseillée |
| Devis (libellés, aides, erreurs, confirmations, e-mails) | finalisé | délai de réponse (non affiché) |
| Légal | finalisé, séparé en mentions légales et confidentialité | NACE, assurance, date de constitution |
| Métadonnées, alt, JSON-LD, llms.txt | finalisé ; llms.txt généré au build depuis les données | — |

Ce tableau est complété à chaque lot (colonne « Rédaction » → « finalisé »).
