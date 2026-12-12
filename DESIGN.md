---
name: Chaudrel Rénovation
description: Façades, toitures, châssis et rénovations complètes, depuis Schaerbeek dans toute la Belgique.
colors:
  cream: "#F3ECE2"
  shell: "#F9F5EF"
  sand: "#E4D6C2"
  dune: "#D6C2A6"
  ink: "#211A15"
  bark: "#221B16"
  gold: "#B08D57"
  gold-hover: "#BF9C66"
  gold-light: "#D8BF92"
  gold-deep: "#6E5126"
  green: "#3D6B4E"
  error: "#9A3B23"
typography:
  display:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2.375rem, 5.2vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(1.875rem, 3.7vw, 3.125rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.016em"
  subtitle:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.6vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  numeral:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1
  menu:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.1
  name:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.1
  name-card:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.15
  plate:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(0.9375rem, 1.2vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.22em"
  note:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.16em"
  name-sm:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.1
  control:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  nav:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1
  label:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.24em"
rounded:
  base: "6px"
  large: "14px"
  logo: "13px"
spacing:
  group: "clamp(1.75rem, 2.5vw, 2.5rem)"
  block: "clamp(2.5rem, 4.5vw, 4.5rem)"
  section: "clamp(3rem, 5vw, 5rem)"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.bark}"
    rounded: "{rounded.base}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.gold-hover}"
    textColor: "{colors.bark}"
  button-outline-light:
    textColor: "{colors.cream}"
    rounded: "{rounded.base}"
    height: "48px"
    padding: "0 24px"
  button-outline-gold:
    textColor: "currentColor"
    rounded: "{rounded.base}"
    height: "40px"
    padding: "0 16px"
  nav:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    height: "76px"
  card:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.ink}"
    rounded: "{rounded.large}"
  photo:
    rounded: "{rounded.large}"
  field:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "14px 18px"

---

# Design System: Chaudrel Rénovation

## Overview

**Creative North Star: "Une planche de matières, à la lumière du soir"**

Since December 2026 (client brief, three references: a dusk terrace poster with a centred serif title and a row of facts between hairlines, a warm taupe living room annotated with fine gold lines, a materials moodboard with dot-and-line callouts) the site is a beige world. One continuous ground runs the length of every page: cream, sand, dune and pale gold melting into each other in soft pools, with a fine paper grain. No section has a flat colour block of its own; colour changes are zones inside the gradient, never edges. The logo's bronze door survives as the one metal: the quote button, rules, markers, callout lines.

Photographs carry the page. The home page opens on a full-bleed photograph (no more door animation), every inner page on a photographic band; both dissolve into the beige ground instead of ending on an edge. Corners are softly rounded (6px controls, 14px cards and photos). Grids are symmetric: a centred last row, a centred plate, centred titles over photos. Motion stays one authored moment per page and costs nothing at rest.

**Key Characteristics:**
- One page-long gradient ground (cream, sand, dune, pale gold) with grain; sections are transparent.
- Gold as the only accent; ink text, never pure black on pure white.
- Prata for titles and plate captions, Satoshi for everything else.
- 6px / 14px radii; hairlines rather than nested boxes.
- Photos dissolve into the ground (mask), never boxed on a flat colour.
- Two kinds of image never mixed: real job photos (the proof) and ambience images (stock, CC0 textures, AI) that are never presented as a Chaudrel job (D-007, D-020).

## Colors

Warm beiges with one brushed-gold accent. Tailwind names keep their roles (`bg-cream` page, `text-ink` text). `.on-dark` exists only for text set on photographs (light gold, green and red variants).

### Primary
- **Gold** (#B08D57): primary button fill with a Bark label (5.5:1), rules, callout lines, markers, active-page line, focus ring. Not used for body text on beige (2.6:1).
- **Gold Hover** (#BF9C66): primary button hover.
- **Light Gold** (#D8BF92): gold on photographs; the warm pools of the ground.
- **Deep Gold** (#6E5126): gold-toned text and icons on beige (6.2:1 on cream, 4.6:1 on the darkest zone).

### Neutral
- **Cream** (#F3ECE2): the ground's lightest tone and the page colour (`bg-cream`).
- **Shell** (#F9F5EF): cards, fields, light glass.
- **Sand** (#E4D6C2): image placeholders, gradient zones.
- **Dune** (#D6C2A6): the ground's darkest pools.
- **Ink** (#211A15): titles and text, 14.6:1 on cream, 10.8:1 on the darkest zone; secondary at 70% (5.0:1 at worst), never below 70% for body text.
- **Bark** (#221B16): photo overlays and the label on gold.

### Named Rules
**The One Metal Rule.** Gold is the only accent. Green means "done and verified", red means error; neither is decorative.

**The No Block Rule.** No section paints its own background. Tone changes come from the page-long ground (`.site-ground`), positioned in percentages of the whole page, so they read as zones, not bands.

## Typography

**Display Font:** Prata (with Georgia, serif)
**Body Font:** Satoshi (Fontshare, variable 300–900, with system-ui, sans-serif). Licence ITF FFL: self-hosting on the site is allowed, publishing the file in a public repository is not, so `scripts/fonts.mjs` downloads it at build time into `public/fonts/` (git-ignored).

**Character:** Prata carries the monogram's high contrast into every title and, in tracked capitals, into plate captions (the moodboard voice); Satoshi is calm and precise at 14–15px.

### Hierarchy
- **Display** (400, clamp(2.75rem, 7.4vw, 6rem), 1.0): the home headline over the photo.
- **Headline** (400, clamp(2.375rem, 5.2vw, 4.25rem), 1.04): page H1 over the page band, closing call.
- **Title** (400, clamp(1.875rem, 3.7vw, 3.125rem), 1.08): section H2.
- **Subtitle** (Satoshi 600, clamp(1.1875rem, 1.6vw, 1.375rem), 1.3): H3 under serif titles.
- **Lead / Body** (400, 1.0625–1.25rem / 1.0625rem, 1.6 / 1.7): max 66ch.
- **Name / Name card** (Prata 400, 1.75rem / 1.5rem): founder and step names; project card titles.
- **Plate** (Prata 400, clamp(0.9375rem, 1.2vw, 1.0625rem), 0.22em, uppercase): plate footer captions.
- **Note** (Satoshi 600, 0.6875rem, 0.16em, uppercase): material names on the plate.
- **Control** (Satoshi Medium 500, 15px): buttons. **Nav** Satoshi Medium 14px.
- **Label** (500, 0.6875rem, 0.24em, uppercase): meta, card markers, fact labels. Never above a heading.

### Named Rules
**The Two Voices Rule.** Serif titles and captions, sans everything else; hierarchy comes from the contrast between the two, never from bold serif.

## Layout

One page container (max 1320px, 20/32/48px gutters). Three vertical intervals only: `section`, `block`, `group`. Body sections are transparent on the ground: a Prata title, then the content. Symmetry: centred titles over photos, a centred materials plate, a project grid whose incomplete last row is centred. Inner pages open on a photographic band (58–62svh) with the title centred low; every page ends on the same call-to-action card. Mobile: one column, a glass action bar fixed at the bottom (quote + contact), hidden while a page call-to-action is on screen.

## Elevation & Depth

Depth comes from the ground and the photographs, not from shadows. In-page cards carry one hairline edge and no shadow. A warm short shadow is kept for what floats (contact dialog, mobile bar).

### Shadow Vocabulary
- **Soft** (`0 1px 2px rgb(74 54 32 / .08), 0 14px 32px -18px rgb(74 54 32 / .4)`): resting floating surfaces.
- **Lift** (`0 2px 4px rgb(74 54 32 / .1), 0 30px 60px -30px rgb(74 54 32 / .5)`): hover, open panels.
- **Glass light** (shell 66% → 30% gradient, 1px ink 8% edge): cards in every section, the links page, the dialog. In-page cards drop `backdrop-filter`.
- **Navigation veil** (cream 82% + `blur(14px)`): transparent over the opening photo, where the bar's text is cream; over the first 96px of scroll a CSS scroll-driven animation fades the veil in and turns the text to ink. Without `animation-timeline` support: veil and ink always. `/liens` has no photo: ink from the start.

### Named Rules
**The Dissolve Rule.** A full-width photo never ends on an edge: `.photo-dissolve` (mask to transparent over the last 12–16vh) or `.photo-band` (both ends) melts it into the ground.

## Shapes

Two radii: 6px (`--r`: buttons, fields, chips, small controls) and 14px (`--r-lg`: cards, photos, plate tiles, dialogs). Dots stay round (markers, bullets, radio, callout dots). The door trapezoid from the logo remains the only ornamental shape (logo, icons).

## Components

### Buttons
- **Shape:** 6px radius, heights 40 / 48 / 52px, Satoshi Medium 14–15px.
- **Primary** (`solid`): Gold fill, Bark label, fine arrow that slides 3px on hover.
- **Secondary** (`outlineLight` on photos / `outline` on beige): 1px cream or ink border, light fill on hover.
- **Discreet gold** (`outlineGold`): 1px gold border at 70%, label in `currentColor` (cream over the photo, ink once scrolled); gold fill with a Bark label on hover. Navigation CTA.
- **Text** (`TextLink`): tracked caps, underline drawn from the left, arrow that shifts.
- **States:** hover changes tint; active scales to 0.98; focus is the shared 2px gold outline; disabled at 40% and inert.

### Navigation
Full-width bar fixed at the top (76px desktop, 64px mobile): logo left, links centred, contact icon, hairline divider and the discreet gold "Demander un devis" right. Everything inside uses `currentColor`, so one animated `color` switches the whole bar from cream (over the photo) to ink (on beige). Links at 70% → 100%; a 1px line draws under the hovered link, a 1px gold line marks the current page. Mobile: logo + "Menu"; the menu is a cream sheet under the bar.

### Home hero
Full-bleed photograph (100svh, min 620px), darkened by a top-to-bottom Bark gradient and a soft central vignette, dissolving into the ground. Centred Display headline, one lead sentence, two actions (Gold primary, light outline). Along the bottom edge, the four verified facts on one row between thin vertical rules (icon, Prata value, label) — the poster's fact row. On phones the facts move under the photo, two by two, on the beige.

### Page band
Inner-page opening: a photograph (58svh, max 680px), a light warm grade (`.photo-warm`, sepia 16%) so grey-sky job photos sit in the beige world, Bark overlay, title centred low, dissolve into the ground. Real job photos only on Réalisations and job pages; other pages will take AI ambience images (docs/VISUELS-IA.md).

### Materials plate (moodboard)
"Les matières de nos métiers." Six square swatches (parquet, brick, slate, render, plaster, paving; only trades Chaudrel lists) in a centred 3×2 grid, each with a dot and a fine gold leader line running out to its caption (Note name + one line of trades) on the left, right, top or bottom. Lines draw in once on entry (scaleX/scaleY from the tile side, staggered 140ms); reduced motion shows them drawn. Under it, a Plate caption row: "De la façade au parquet" — hairline — "Chaudrel". Phones: a simple two-column grid with captions under each swatch.

### Interior band
A full-width ambience photograph between two home sections (70–86svh), dissolving at both ends, decorative (`aria-hidden`). Not rendered until its image exists (`INTERIOR.src`).

### Glass card and rows
`Panel` (14px radius, one hairline edge, faint pointer-following glow) with `Row` and `GroupLabel` inside: services, steps, map table, founders, method, FAQ, service and project details, the contact dialog and the links page.

### Project grid
Symmetric grid: three columns on desktop, two on tablet, one on phones; 4:5 photos with 14px radius, label and Prata 1.5rem title under each, square arrow button. An incomplete last row is centred. The photo scales to 1.03 on hover; nothing moves on scroll.

### Stairs, map, call-to-action band, icons, before/after, fields
Unchanged in structure: four rising glass steps; Belgium on a glass card with provinces lighting up from Brussels; the same closing card on every page ("Parlons de votre projet."); Chaudrel's own icon set (24px grid, 1.6 stroke); before/after only for a real pair, frame 14px radius on Bark; fields on Shell, 1px ink 12% border, 6px radius, gold focus ring.

## Do's and Don'ts

### Do:
- **Do** let the page-long ground carry the colour; keep sections transparent.
- **Do** dissolve full-width photos into the ground.
- **Do** keep layouts symmetric: centred titles over photos, centred plate, centred last row.
- **Do** keep secondary text at ink 70% minimum on beige.
- **Do** enter content with transform and opacity only, ease `cubic-bezier(0.22, 1, 0.36, 1)`; nothing runs while the page is idle.
- **Do** honour `prefers-reduced-motion` (final states shown directly).

### Don't:
- **Don't** paint a section in a flat block of colour, or put a dark section back in the page.
- **Don't** use gold for body text on beige.
- **Don't** put a label or eyebrow above a heading.
- **Don't** add smooth-scroll libraries, infinite animations, or animated `filter` on large areas.
- **Don't** present an ambience or AI image as a Chaudrel job, or show any number, review or delay Chaudrel has not validated.
