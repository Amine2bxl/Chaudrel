---
name: Chaudrel Rénovation
description: Rénovation complète, intérieur, enveloppe et extérieur, depuis Schaerbeek dans toute la Belgique.
colors:
  ivory: "#16110E"
  card: "#211A15"
  linen: "#1C1612"
  greige: "#3A2F27"
  ink: "#EEE4D7"
  charcoal: "#0E0B09"
  walnut: "#2E2017"
  muted: "#A99B8C"
  taupe: "#7A6B5E"
  mist: "#B8AA9A"
  bronze: "#B08D57"
  bronze-deep: "#D2B27E"
  bronze-ink: "#C8A673"
  gilt: "#E1C69A"
  success: "#8DBF9B"
  error: "#E8917A"
typography:
  headline:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2.125rem, 1.6rem + 2.2vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.6vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.016em"
  name:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.15
  menu:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.15
  name-sm:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.2
  lead:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  control-lg:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
  control:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  nav:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1
  meta:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  wordmark:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.2em"
  caps:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.16em"
  tab:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1
  place:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "9.5px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.24em"
rounded:
  focus: "4px"
  inset: "6px"
  field: "12px"
  card: "14px"
  sheet-row: "18px"
  frame: "24px"
  bar: "22px"
  btn: "10px"
  nav: "18px"
  pill: "9999px"
spacing:
  container: "1320px"
  gutter: "clamp(20px, 3.5vw, 48px)"
  header: "nav-top + nav-h + clamp(1.75rem, 1rem + 2vw, 3rem)"
  group: "clamp(1.5rem, 1.2rem + 1vw, 2.25rem)"
  block: "clamp(2rem, 1.5rem + 1.6vw, 3.25rem)"
  section: "clamp(4rem, 2.5rem + 4vw, 7.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.btn}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.gilt}"
    textColor: "{colors.charcoal}"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.btn}"
    height: "44px"
    padding: "0 20px"
  nav-capsule:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.nav}"
    height: "56px / 60px from 1024px"
  tab-bar:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bar}"
    height: "64px"
  sheet:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bar}"
  footer:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.ink}"
  field:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 18px"
---
# Design System: Chaudrel Rénovation

## Overview

**Creative North Star: "La pièce, le soir"**

A renovation company that is believed, not admired. The site reads like a lived-in house after dark: espresso brown walls, warm lamp light, bronze catching the light on a door handle. The client's favourite reference is a dark, warm, cinematic slide deck where "on se sent comme à la maison". D-049 (2026-12-15, client request: « remet le thème sombre doré ») brings back the dark gold of D-042 everywhere, and keeps the layout of D-048: short headers, one title per idea, less text, no eyebrow. The light palette of D-048 stays in git history (commit ae16400).

**Key Characteristics:**
- Espresso page (#16110E), cream text (#EEE4D7, never pure white), bronze as the only metal.
- Light comes from gradients, never flat fills: a bronze halo at the top of every page, a walnut "night fall" band for the strong moments, black veils on photos.
- Prata for titles (one accent word in a brushed-bronze gradient, never italic), Albert Sans for everything else.
- Headers are short: an explicit H1, one sentence, then the content in the first viewport. No eyebrow, no watermark.
- Photos are large and framed (14px or 24px radius), never small and lost; one image per idea.
- Glass only where something shows behind it: the navigation capsule and the hero card on the photo.
- Desktop renders at 87.5% (`html{font-size:87.5%}` from 1024px): the client reads the site best at that zoom on a 13–16" Mac.
- Native scroll; transform and opacity only; nothing computes at rest.

## Colors

Token names keep their role, not their hue: `ivory` is the page background, `ink` the text set on it.

### Primary
- **Bronze** (#B08D57): primary button fill (charcoal label, 6.4:1), rules, markers.
- **Bronze deep** (#D2B27E): accent word fallback and active indicators (9.4:1 on the page).
- **Bronze ink** (#C8A673): small bronze text, caps, icons (8.1:1).
- **Gilt** (#E1C69A): the light reflection of bronze: active dots, link hovers, gradient highlights.

### Neutral
- **Ivory** (#16110E): page.
- **Card** (#211A15): raised surfaces: tab bar, contact sheet, summary card.
- **Linen** (#1C1612): recessed fills, image placeholders.
- **Greige** (#3A2F27): 1px rules and borders, decoration only.
- **Ink** (#EEE4D7): text (15.6:1).
- **Charcoal** (#0E0B09): the deepest: footer, photo veils, primary button label.
- **Walnut** (#2E2017): the warm brown at the middle of the night-fall band.
- **Muted** (#A99B8C): secondary text (7:1). **Mist** (#B8AA9A): secondary text on charcoal. **Taupe** (#7A6B5E): decoration only.

### Gradients
- **Glow top**: a bronze halo (13%) behind the top of every page, fixed in the body background with the grain.
- **Night fall** (`.bg-dusk`): page → walnut → page, top to bottom: the home method moment and the closing call. Its edges match the page, so bands never show a seam.
- **Brushed bronze** (`.btn-bronze`, `--bronze-grain`): stops #9C7946 → #C9A46C → #E1C69A → #A8844F, the metal of the logo's door. Glass highlights use white at 10–14% and shadows warm black; neither is a palette colour.
- **Bronze text** (`.t-accent`): brushed bronze clipped to the accent word.
- **Veils** (`.veil-bottom`, `.veil-left`): warm black under text set on a photo.

### Named Rules
**The One Metal Rule.** Bronze is the only accent. Success green and error red are states, never decoration.

**The Lamp Rule.** Light is a halo, never a neon: bronze stays under 25% opacity in every glow.

## Typography

**Display Font:** Prata (with Georgia, serif), self-hosted, latin 400.
**Body Font:** Albert Sans Variable (with system-ui, sans-serif), self-hosted.

### Hierarchy
- **Headline** (`t-h1`, clamp 2.125–3.5rem: 34px on phones, 49px at 1440): every H1, home included.
- **Title** (`t-h2`, clamp 1.75–2.75rem: 28px / 38.5px): section H2 and the closing call, eight words at most.
- **Name** (`t-h3`, clamp 1.375–1.75rem): card, trade, step and promise names. **Name-sm** 1.25rem: questions.
- **Lead / Body** (17–19px / 17px, 1.6–1.65): 46–52ch; one short sentence where possible.
- **Control** 15px medium, sentence case. **Nav** 14px. **Meta** 13px.
- **Caps** (12px, never under 11px at the desktop zoom, 600, 0.16em): places, categories, step numbers. Never above a title as a kicker.

### Named Rules
**The Two Voices Rule.** Serif titles, sans everything else; never bold serif.

**The Accent Word Rule.** One accent per title at most, in bronze deep. Never italic, never a gradient.

## Layout

One frame in pixels so the 87.5% desktop zoom does not shrink it: `--container` 1320px with `--gutter` clamp(20px, 3.5vw, 48px). Three vertical intervals: `section` (4–7.5rem), `block` (2–3.25rem), `group`. Sections on the page carry `.sec`; two `.sec` in a row do not double the gap (`.sec + .sec` drops the top). Bands with a visible edge (linen, card, charcoal) do not carry `.sec`; the night-fall band does, its edges match the page. Every page opens with `pt-header` (bar + 1.75–3rem) and its header ends with `block`. On phones, one column and a floating tab bar; content keeps `--tabbar-space` free at the bottom.

**The First Screen Rule.** A page header takes at most about half the viewport (measured 28–56% at 1440×900 and 390×844); a job or trade sheet shows its title, its photo and its first line together.

**The Open Layout Rule.** Sections sit on the page, separated by rhythm. A section never wraps its content in a second box. Cards exist only where they are the object: a job, a trade, a choice in the quote form, the quote summary.

## Elevation & Depth

Depth comes from light, not lines: the bronze halo at the top, the night-fall bands, warm-black veils on photos and the drop shadow of the cut-out wall. Shadows are warm black and soft (`--shadow-soft` on cards, `--shadow-raised` on the tab bar, sheet, scrolled bar and hero card). Glass (`.glass`: `--glass-bg`, `--glass-edge`, `--glass-blur`) only where something shows behind it: the scrolled bar and the hero's final card.

## Shapes

Cards and images 14px, large frames 24px, fields 12px, buttons 10px, navigation bar 18px; filters and chips stay pills; tab bar and sheet 22px.

## Components

### Buttons
- **Primary:** brushed bronze (`.btn-bronze`), charcoal label, 10px rectangle 44 / 48 / 56px, a bare arrow that slides 2px on hover; hover moves the grain toward gilt. Press scale(.97), 160ms. Label: « Demander un devis gratuit » (`CTA.label`) or « Devis gratuit » (`CTA.short`), always to /devis. One per screen.
- **Outline:** 1px ink 25% border, ink label; hover border 60% and a 4% fill.
- **Text link:** underline drawn left to right on hover (180ms) and an arrow.

### Navigation bar (desktop and phone)
From PR 9: an 18px-radius bar 10–12px from the top, 56px then 60px from 1024px, as wide as the frame; the logo sits on the content's left edge at every width. Desktop: the real logo, the navigation centred (Accueil · Nos métiers · Réalisations · Notre entreprise · Contact; Contact opens the sheet), « Devis gratuit » on the right. The current page gets ink and a 1px bronze rule. At the top, a hairline on the page; once scrolled (8px), charcoal smoked glass with blur, a warm edge and a soft shadow. Below 1024px: logo, « Devis » and the menu button.

### Menu (phone)
Native `<dialog>` full screen on the page colour, its header in the exact place of the bar: the pages in Prata separated by rules, then the primary CTA, Matteo's line and WhatsApp.

### Tab bar (phone)
Floating 12px from the edges, 64px, card with blur. Accueil · Métiers · Réalisations · Contact; the active tab gets the filled icon and a dot. Hidden while a form field has focus.

### Contact sheet
Native `<dialog>`: bottom sheet on phones, centred card from 768px. The primary CTA, then rows: Appeler Matteo, WhatsApp, E-mail.

### Footer
Charcoal (`bg-charcoal`), the deepest of the page. Band 1: the stacked logo, one line on what Chaudrel does, Matteo's line, e-mail, address. Band 2: every page, « Devis gratuit » in gilt, the networks. Band 3: copyright and VAT, Nous joindre, Tous nos liens, Mentions légales.

### Door hero (home, signature)
200svh, pinned, on charcoal with the bronze glow. The cream CR monogram with its bronze door, the H1 « Du premier plan à la dernière clé. » in full cream, « Devis gratuit » and Matteo's number. The door opens with the scroll onto the salon photo (`salon-moulures.webp`, walnut and charcoal veils), then a glass card rises: « Bienvenue chez vous. », one line on the nine trades and Matteo, the primary CTA and « Nos réalisations ». A gilt scroll line is the only mark under the promise. The ViewTimeline uses `inset: 0`: without it the page's `scroll-padding-top` shifted the timeline and the H1 showed half faded. Reduced motion: no pin, the final card shows at once.

### Page header (inner pages, `PageHero`)
One component for every inner page except the sheets: the H1, one sentence in muted, then `children` (filters, anchors, buttons). Optional photo (Notre entreprise): text on the left, the photo in a 24px frame on the right (2:1 on desktop, 16:9 on phones), `alt` empty. No eyebrow, no watermark, no glow.

### Sheet header (`DetailHeader`, jobs and trades)
Back link, H1, facts in caps, then the sheet's first content (place, works, intro, CTA) directly under the title; the photo on the right, capped at min(64svh, 36rem), above the content on phones (4:3, square for portrait photos).

### Interlocutor
Shared by Home and Notre entreprise: Matteo's plans on the table (`plans-table.webp`) in a frame on the left, « Matteo, votre interlocuteur. », one line on his role, his direct line as an outline button, « Notre entreprise » on Home. Never « architecte ».

### Trade panels (home, « Nos métiers »)
From PR 9: the nine trades as photo panels in a row (38rem), one open and the others folded to strips with the name set vertically under a charcoal veil (55%). Hover or keyboard focus opens a panel, a click enters; on touch the first tap opens, the second enters. Below 1024px the strips stack. Only `flex-grow` animates (700ms), none with reduced motion.

### Cards (jobs, trades)
Photo in a 14px frame, Prata name, category in caps, an arrow in a 36px outline circle that fills on hover. Real job photos only for jobs.

### Method moment and method page
Home: a night-fall band (`tone="dusk"`), the title and « Notre méthode » on the left, the four steps in two columns (number in caps, name, one line). Méthode page: one row per step, image always on the left (3:2), number in caps, name, the step, then « Vous recevez : … » under a rule; then the coverage map and three questions.

### Quote (/devis)
Four steps: Projet, Lieu et calendrier, Budget (optional), Coordonnées. A four-segment bronze progress bar. The project type is chosen on photo cards (a bottom veil and cream label; the « Autre » card is a night-fall tile with a gilt label); `?metier=` preselects it. The summary card follows on the right (sticky) on desktop. Same fields, honeypot and `/api/lead` with its fallback.

### Wall layers (home, « Un mur, couche par couche. »)
The home materials moment (D-049). On the left the title, one line (« chaque couche a sa ligne dans le devis ») and a numbered legend of five layers, from inside to the street: Plafonnage, Maçonnerie, Isolation, Brique de parement, Châssis, each a link to its family on /materiaux or its trade. On the right the exploded wall (`mur-en-couches-detoure.webp`, an AI illustration cut out from its cream background, never captioned as a job), floating on a faint bronze halo with a warm drop shadow, and five numbered pins on the layers. Hovering or focusing a legend row lights its pin in gilt (150ms ease-out). Below, « Et dans le reste de la maison »: one swatch per family the wall does not show (parquet, carrelage, zinguerie), three columns from 768px, a scroll-snap strip on phones, and « Tous les matériaux ». Data: `WALL` and `BOARD` in `materials.js`.

### Materials page
Anchor pills per family, then each family's swatches on the page, each with its line and the trades it serves. « Choisis avec vous. » closes on the page: Matteo's plans with samples, three ruled promises, a call button to Matteo.

### FAQ
Three themes with a pinned anchor list on desktop; native `<details>` rows between rules, the question in Prata, a plus in a circle.

### Closing call
A night-fall band with a low bronze glow before the charcoal footer: « Parlons de votre projet. » at title size, the primary button, « Appeler Matteo » and the note. On a job sheet: « Un projet similaire ? Parlons-en. », prefilled with the job's trade.

### Fields
Page fill, 1px greige border, 12px radius, 16px text; focus: bronze border and a soft bronze ring.

### Icons
Chaudrel's own set (`Icons.jsx`, `BrandIcons.jsx`): 24px grid, 1.5 stroke, round caps. No icon library.

## Images

- AI and stock images are ambience: allowed everywhere except Réalisations, never captioned as a job (D-033). A real job photo wins as soon as it shows the trade (D-039).
- AI ambience images are upscaled (Real-ESRGAN x4plus, local and free) to 2880px on the long edge and served in 480 / 800 / 1200 / 1600 / 2400 widths. Real job photos are never upscaled.

## Do's and Don'ts

### Do:
- **Do** open every page with an explicit title and one sentence, and show content in the first viewport.
- **Do** keep one primary button per screen, brushed bronze, pointing to /devis.
- **Do** enter content with a 12px rise and fade, 240ms, `cubic-bezier(.22, 1, .36, 1)`, 40ms cascade.
- **Do** honour `prefers-reduced-motion`: every movement stops, final states show.
- **Do** keep touch targets at 44px and focus visible everywhere.
- **Do** say a thing once per page: one line where a paragraph was.

### Don't:
- **Don't** put an eyebrow above a title or a watermark behind it.
- **Don't** add a gradient outside the named ones (glow top, night fall, brushed bronze, bronze text, veils), or glass outside the bar and the hero card.
- **Don't** let a glow pass 25% bronze, or use pure white or pure black.
- **Don't** caption an ambience image as a Chaudrel job, or put one in Réalisations.
- **Don't** write « architecte », name a second founder, or any number, delay, price or review Chaudrel has not validated.
- **Don't** add bounce, ease-in, scale(0), heavy parallax, custom cursors or infinite loops.
