---
name: Chaudrel Rénovation
description: Rénovation complète et six métiers du bâtiment, depuis Schaerbeek dans toute la Belgique.
colors:
  page: "#231E1A"
  raised: "#2C2621"
  inset: "#1D1916"
  deep: "#1A1613"
  text: "#EAE0D3"
  paper: "#EAE0D3"
  paper-text: "#24221E"
  bronze: "#AE8A56"
  bronze-light: "#CDAE7E"
  paper-bronze: "#6E532C"
  action: "#8C6B3E"
  action-hover: "#7D5F36"
  error: "#E8917A"
typography:
  display:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2.6rem, 4.9vw, 4.6rem)"
    lineHeight: 1.02
    letterSpacing: "-0.024em"
  h1:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.8vw, 4.25rem)"
    lineHeight: 1.04
  h2:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(1.95rem, 3.4vw, 3.1rem)"
    lineHeight: 1.08
  h3:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(1.4rem, 2vw, 1.75rem)"
    lineHeight: 1.18
  h4:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
  lead:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(1.075rem, 1.35vw, 1.25rem)"
    lineHeight: 1.6
  body:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.7
  caption:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
  label:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.2em"
    textTransform: uppercase
  wordmark:
    fontFamily: "Marcellus, Georgia, serif"
rounded:
  photo: "4px"
  field: "10px"
  pill: "9999px"
spacing:
  section: "clamp(4.5rem, 9vw, 8.5rem)"
  block: "clamp(2.25rem, 4vw, 4rem)"
  group: "clamp(1.5rem, 2.4vw, 2.25rem)"
  gutter: "20px / 32px / 48px"
  page-max: "1320px"
components:
  button-solid: { background: "{colors.action}", text: "#FFFFFF", rounded: "{rounded.pill}", height: "40 / 48 / 56px" }
  button-soft: { background: "text 9%", text: "{colors.text}", rounded: "{rounded.pill}" }
  button-line: { border: "1px text 28%", text: "{colors.text}", rounded: "{rounded.pill}" }
  field: { background: "{colors.raised}", border: "1px text 16%", focus: "bronze + 3px halo", rounded: "{rounded.field}" }
---

# Design System : Chaudrel Rénovation

> Remplace le système « verre » de la V2 (D-013). Décisions : `docs/DESIGN_DECISIONS.md` (DD-01 à DD-12).

## Vue d'ensemble

**Une monographie de chantiers.** Le site se lit comme le livre d'un bureau qui construit : de vraies
photos de chantiers sur une grille stricte, des légendes factuelles, des filets d'un pixel comme des traits
de plan, et une maquette de maison dessinée en CSS 3D qui sert d'outil de découverte. Il refuse la grande
photo de stock avec trois boutons et l'empilement de cartes de verre.

- Nuit chaude dominante (choix client), champs papier crème en alternance, nuit profonde pour la clôture.
- Le bronze ne sert qu'à ce qui s'allume ou agit : filets, page courante, parties de la maquette, boutons.
- Prata pour les titres, Albert Sans pour le reste, petites capitales espacées pour les légendes seulement.
- Aucune carte comme structure de section ; le verre (flou) n'existe que sur la barre de navigation au défilement.
- Mouvement en CSS sur la carte graphique, rien qui tourne à l'arrêt, tout neutralisé par `prefers-reduced-motion`.

## Couleurs

Jetons dans `src/styles/tokens.css`, exposés par Tailwind. Les noms gardent leur rôle d'origine : à la
racine, `bg-cream` est le fond nuit et `text-ink` le texte crème. Dans un champ `.on-light` (papier), les rôles
s'inversent : `bg-cream` crème, `text-ink` encre foncée, `text-gold-light` bronze foncé lisible.

| Rôle | Valeur | Usage |
|---|---|---|
| Page | #231E1A | fond de page (`Section tone="night"`) |
| Profond | #1A1613 | pied de page, avant/après (`tone="deep"`) |
| Papier | #EAE0D3 | champs alternés (`tone="paper"`) |
| Texte | #EAE0D3 | jamais de blanc pur ; opacité minimale 55 % sur la nuit, 70 % sur le papier (AA) |
| Bronze | #AE8A56 | filets, repères, parties allumées |
| Bronze clair | #CDAE7E | texte bronze sur la nuit (7,8:1) |
| Action | #8C6B3E | boutons pleins, texte blanc (4,9:1) |

## Typographie

Échelle en `clamp()` (voir frontmatter) : `.t-display` (hero), `.t-h1` (en-tête de page), `.t-h2` (section),
`.t-h3` (objet : métier, chantier), `.t-h4` (information, Albert Sans 600), `.t-lead`, `.t-body`, `.t-small`,
`.t-caption`, `.t-label` (petites capitales, jamais au-dessus d'un titre). `text-wrap: balance` sur les titres.
Espaces insécables avant `: ; ? !` : `scripts/fr-typo.mjs` (vérifié par `npm test`).

## Composition

- Grille de 12 colonnes, conteneur 1320 px, marges 20 / 32 / 48 px.
- Rythme : `py-section` entre champs, `mt-block` du titre au contenu, groupes à `group`.
- En-tête de page (`PageHeader`) : fil d'Ariane, H1 sur 10 colonnes, chapeau à 56 caractères, actions, filet.
- `SectionHead` : titre à gauche (7 colonnes), phrase d'appui et lien à droite (4 colonnes).
- Variations voulues d'une section à l'autre : hero photo / texte, phrase de position sur papier, index de
  métiers avec maquette collante, mosaïque asymétrique, étapes sur une ligne, texte + carte de Belgique.

## Composants

- **Boutons** (`Button`) : `solid` (action), `soft` (voile 9 %), `line` (trait) ; pilule ; `active:scale-[0.97]`.
- **Photo** (`Figure`) : cadre à ratio fixe, `object-position` par photo, dimensions déclarées, volet au défilement.
- **Photo à venir** (`PhotoSlot`) : dessin au trait sur hachures, « Photo à venir » + sujet ; masqué par `PENDING.showPlaceholders`.
- **Maquette** (`House3D`, `HouseExplorer`) : plans CSS 3D en `em`, parties allumées en bronze, caméras par métier,
  repères projetés en 2D, clic sur les parties ; version « maquette blanche » sur le papier.
- **Listes à filets** : métiers, contacts (`ContactRows`), FAQ (`details` natif), sommaire d'article.
- **Dialogues natifs** : fenêtre de contact (feuille en bas sur mobile), agrandissement des photos.
- **Champs** (`.field`) : fond surélevé, bord 16 %, focus bronze avec halo ; erreurs reliées par `aria-describedby`.

## Mouvement

- Entrée de page : textes en `enter-rise` (décalés de 60 à 380 ms), photo du hero qui s'ouvre depuis son bord
  gauche (`enter-door`, `clip-path`), comme la porte du logo.
- Défilement : `Reveal` (opacité + translation), volet des photos, filets qui se tracent.
- Maquette : caméra en transition de 0,9 s (Services), ou liée au défilement par view-timeline (fiches chantier).
- Transitions de page : View Transitions natives. `prefers-reduced-motion` neutralise tout.

## À ne pas faire

Cartes de verre comme structure, dégradés décoratifs, sur-titres, photos de stock présentées comme chantiers,
texte sous 55 % d'opacité sur la nuit ou 70 % sur le papier, animation qui tourne à l'arrêt.
