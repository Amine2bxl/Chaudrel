---
name: Chaudrel Rénovation
description: Rénovation complète, intérieur, enveloppe et extérieur, depuis Schaerbeek dans toute la Belgique.
colors:
  ivory: "#1A1410"
  card: "#2A211A"
  linen: "#231B15"
  greige: "#43372D"
  ink: "#EEE4D7"
  charcoal: "#130F0C"
  walnut: "#33261C"
  umber: "#3A2E24"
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
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(1.875rem, 1.45rem + 1.7vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(1.5rem, 1.22rem + 1.05vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.016em"
  name:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.15
  menu:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.15
  name-sm:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.2
  lead:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.0938rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  control-lg:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
  control:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  nav:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1
  meta:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  wordmark:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.2em"
  caps:
    fontFamily: "Castoro Titling, Georgia, serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.14em"
  subhead:
    fontFamily: "Castoro Titling, Georgia, serif"
    fontSize: "clamp(1.0625rem, 0.95rem + 0.45vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.12em"
  tab:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1
  place:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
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
- Light comes from gradients, never flat fills: a bronze halo with a gilt core at the top of every page, the same halo as a lamp under the closing call and around the map, umber bands lit from above, black veils on photos. A fine plaster grain sits under every fill so halo and grain read together (D-052).
- Gloock for titles (one accent word in a brushed-bronze gradient, never italic), Familjen Grotesk for everything else, Castoro Titling for engraved caps (D-052).
- Headers are short: an explicit H1, one sentence that explains, the quote and call buttons (D-055), then the content. No eyebrow, no watermark.
- Photos are large and framed (14px or 24px radius), never small and lost; one image per idea.
- No glass (D-055): bars, cards, labels and tags are opaque. Only the backdrop of the contact sheet keeps a light blur (4px).
- Desktop renders at 87.5% (`html{font-size:87.5%}` from 1024px): the client reads the site best at that zoom on a 13–16" Mac.
- Native scroll; transform and opacity only; nothing computes at rest.

## Colors

Token names keep their role, not their hue: `ivory` is the page background, `ink` the text set on it.

### Primary
- **Bronze** (#B08D57): rules, markers, map provinces. The primary button is a darker brushed bronze with a near-white label (D-050).
- **Bronze deep** (#D2B27E): accent word fallback and active indicators (9.4:1 on the page).
- **Bronze ink** (#C8A673): small bronze text, caps, icons (8.1:1).
- **Gilt** (#E1C69A): the light reflection of bronze: active dots, link hovers, gradient highlights.

### Neutral
- **Ivory** (#1A1410): page, a warm dark brown rather than black (D-050).
- **Card** (#2A211A): raised surfaces: tab bar, contact sheet, material tiles, FAQ items.
- **Linen** (#231B15): recessed fills, image placeholders.
- **Greige** (#43372D): 1px borders, decoration only.
- **Umber** (#3A2E24): very dark beige, the breathing bands (`.bg-umber`, `tone="umber"`): « Pourquoi Chaudrel », the home method, the about commitments, the materials closing.
- **Ink** (#EEE4D7): text (15.6:1).
- **Charcoal** (#130F0C): the deepest: footer, photo veils.
- **Walnut** (#33261C): the warm brown at the middle of the night-fall band.
- **Muted** (#A99B8C): secondary text (7:1). **Mist** (#B8AA9A): secondary text on charcoal. **Taupe** (#7A6B5E): decoration only.

### Gradients
- **Glow top** (`--glow-top`): a halo at the top of every page, gilt core 13% then bronze 13% → 5% → nothing, in the body background with the grain.
- **Lamp** (`--glow-lamp`, `.bg-lamp`): the same halo centred under the closing call, fading out before its edges so no seam shows. The map takes a contained version around the seat.
- **Grain** (`--grain`, `grain-fin.webp`, 256px tile): light and dark specks mixed, at most 6% opacity, no visible repeat. Layered under the body, the umber bands (`.bg-umber`), `.bg-glow`, `.bg-lamp` and the menu.
- **Night fall** (`.bg-dusk`): page → walnut → page, top to bottom; since D-052 only the quote's « Autre » tile. Its edges match the page, so bands never show a seam.
- **Brushed bronze** (`.btn-bronze`, `--bronze-grain`): stops #9C7946 → #C9A46C → #E1C69A → #A8844F, the metal of the logo's door. Glass highlights use white at 10–14% and shadows warm black; neither is a palette colour.
- **Bronze text** (`.t-accent`): brushed bronze clipped to the accent word.
- **Veils** (`.veil-bottom`, `.veil-left`): warm black under text set on a photo.

### Named Rules
**The One Metal Rule.** Bronze is the only accent. Success green and error red are states, never decoration.

**The Lamp Rule.** Light is a halo, never a neon: bronze stays under 25% opacity in every glow.

## Typography

**Display Font:** Gloock (with Georgia, serif), self-hosted (`@fontsource/gloock`, latin 400): a high-contrast didone, sharp but warm.
**Body Font:** Albert Sans Variable (with system-ui, sans-serif), self-hosted, weight 400 (back since D-053).
**Caps Font:** Albert Sans semibold caps (`--font-caps`, D-053: Castoro Titling was too thin at small sizes).
D-052 chose Gloock for being rare and in the brand's world (a plaque on a door, an engraved stone). `marque/`, `studio/` and `/c/` keep Prata and Albert Sans.

### Hierarchy
- **Headline** (`t-h1`, clamp 2.125–3.5rem: 34px on phones, 49px at 1440): every H1, home included.
- **Title** (`t-h2`, clamp 1.75–2.75rem: 28px / 38.5px): section H2 and the closing call, eight words at most.
- **Name** (`t-h3`, clamp 1.375–1.75rem): card, trade, step and promise names. **Name-sm** 1.25rem: questions.
- **Lead / Body** (17–19px / 17px, 1.6–1.65): 46–52ch; one short sentence where possible.
- **Control** 15px medium, sentence case. **Nav** 14px. **Meta** 13px.
- **Subhead** (`.t-sub`, Castoro Titling caps, 17–22px, bronze ink, a 2rem rule before): the subcategories under a page title (Intérieur, Enveloppe, Extérieur; Notre histoire). Distinct from the H1 by font, case and colour.
- **Caps** (`.t-caps`, 13px, 0.14em): places, categories, step labels. Never above a title as a kicker.
- **Sheet trio** (`ZIG` in `Zig.jsx`, D-054): on job and trade sheets and on Notre entreprise, every block reads title (`t-h2`), subtitle (`.t-caps` bronze ink), paragraph (`t-lead`, 44ch), at the same sizes from the header to the last row. The sheet H1 uses the title size too, so the page reads in one tone.

### Named Rules
**The Three Voices Rule.** Serif titles, engraved caps for labels and subheads, sans everything else; never bold serif.

**The Accent Word Rule.** One accent per title at most, in bronze deep. Never italic, never a gradient.

## Layout

One frame in pixels so the 87.5% desktop zoom does not shrink it: `--container` 1320px with `--gutter` clamp(20px, 3.5vw, 48px). Three vertical intervals: `section` (4–7.5rem), `block` (2–3.25rem), `group`. Sections on the page carry `.sec`; two `.sec` in a row do not double the gap (`.sec + .sec` drops the top). Bands with a visible edge (linen, card, charcoal) do not carry `.sec`; the night-fall band does, its edges match the page. Every page opens with `pt-header` (bar + 1.75–3rem) and its header ends with `block` (sheets end with `zig`). Zigzag rows breathe with `--space-zig` (3–4.5rem), more than the 28px between a row's text and its image on phones. On phones, one column and a floating tab bar; content keeps `--tabbar-space` free at the bottom.

**The First Screen Rule.** A page header takes at most about half the viewport (measured 28–56% at 1440×900 and 390×844); a job or trade sheet shows its title, its photo and its first line together.

**The Open Layout Rule.** Sections sit on the page, separated by rhythm. A section never wraps its content in a second box. Cards exist only where they are the object: a job, a trade, a choice in the quote form, the quote summary.

## Elevation & Depth

Depth comes from light, not lines: the bronze halo at the top, the night-fall bands, warm-black veils on photos and the drop shadow of the cut-out wall. Shadows are warm black and soft (`--shadow-soft` on cards, `--shadow-raised` on the tab bar, sheet, scrolled bar and hero card). The `.glass` class and its tokens are gone (D-055).

## Shapes

Cards and images 14px, large frames 24px, fields 12px, buttons 10px, navigation bar 18px; tab bar and sheet 22px. Filters, choices and tags (`.chip`, `Pills`, `.wall-chip`, quote choices, footer contacts) are flat rectangles at 6px (`--r-tag`, D-052): the button's shape, much thinner (36–40px), ink 5% fill and 14% ring, gilt ring when on. Never a rounded pill.

## Components

### Buttons
- **Primary:** brushed bronze (`.btn-bronze`, #6F532F → #8A6A3E), near-white label #FFF8EE (4.7:1 at its lightest), 10px rectangle 38 (bar) / 44 / 48 / 56px, a bare arrow that slides 2px on hover; hover moves the grain toward gilt. Press scale(.97), 160ms. Label: « Demander un devis gratuit » (`CTA.label`) or « Devis gratuit » (`CTA.short`), always to /devis. One per screen.
- **Outline:** 1px ink 25% border, ink label; hover border 60% and a 4% fill.
- **Text link:** underline drawn left to right on hover (180ms) and an arrow.

### Navigation bar (desktop and phone)
From PR 9: an 18px-radius bar 10–12px from the top, 56px then 60px from 1024px, as wide as the frame; the logo sits on the content's left edge at every width. Desktop: the real logo, the navigation centred (Accueil · Nos métiers · Réalisations · Notre entreprise · Contact; Contact opens the sheet), a phone square (38px, gilt glyph, `tel:` Matteo) then « Devis gratuit » flattened to 38px on the right (D-052). The current page gets ink and a 1px bronze rule. At the top, a hairline on the page; once scrolled (8px), opaque charcoal, a warm edge and a soft shadow (D-055). Below 640px: logo, phone and the menu button, since « Devis » sits in the tab bar.

### Menu (phone)
Native `<dialog>` full screen on the card colour with grain and a gilt glow from the top, its header in the exact place of the bar (D-054). The four pages as soft rows (`.menu-row`: an icon in a round ring, the name in Gloock, a gilt dot on the current page); under « Pour préparer votre projet » (caps), Méthode (`/#methode`), Matériaux and FAQ as three small tiles (`.menu-tile`: icon above the name). At the bottom the primary CTA, the note, and two flat tags: Appeler Matteo, WhatsApp.

### Tab bar (phone)
Floating 12px from the edges, 64px, opaque card. Accueil · Métiers · **Devis** · Réalisations · Contact; « Devis » is a filled bronze tab in the middle (D-055); the active tab gets the filled icon and a dot. Hidden while a form field has focus.

### Contact sheet
Native `<dialog>`: bottom sheet on phones, centred card from 768px, over a lightly blurred backdrop (4px). Title « Contact » alone, the primary CTA, then the entries of `/liens` as soft cards (4% ink fill, 6% inset ring, no arrow): Appeler Matteo, WhatsApp, E-mail, Nos réalisations, Nos métiers; then the social circles and the address with the VAT number (D-052). Scrolls inside itself on short screens.

### Footer
Charcoal (`bg-charcoal`), compact (D-050, tighter on phones since D-054). Row 1: the stacked logo (5.25rem on phones, 6.5–7.5rem above) with the network circles beside it on phones, phone and e-mail pills, the address. Row 2 (from 640px): every page, « Devis gratuit » in gilt, the networks; on phones the tab bar and the menu already list the pages. Row 3: copyright and VAT, Tous nos liens and the legal pages in 12px.

### Door hero (home, signature)
200svh, pinned, on charcoal with the bronze glow. The cream CR monogram with its bronze door, the H1 is the message (`MESSAGE` in `site.js`: « Toute votre rénovation. Un seul interlocuteur. »), one sentence on what Chaudrel does, the quote button, Matteo's number and the note (D-055). From 1024px a solid strip pinned at the bottom of the hero links to Nos métiers, Réalisations, Notre entreprise and Méthode at every moment of the scroll. The door opens with the scroll onto the salon photo (`salon-moulures.webp`; light veils since D-051: charcoal 75% at the bottom, 30% at the top, 50% on the left from 640px, no walnut multiply). Four trade spots appear one after the other in the room, pinned to the photo's own cover frame (`.door-spots`: 16/9, `max(100svh, 35rem)`): Plafonnage on the cornice, Châssis on the window, Peinture on the wall, Sols on the parquet (the last two hidden on phones, outside the crop); each is a gilt dot and a solid 6px tag linking to its trade. Then an opaque card rises: « On rénove toute la maison. », one sentence, the four `KPIS` (validated facts only: years since 2009, nine trades, reply within 48 h, 0 € visit and quote) and the primary CTA; on phones it also carries three page links. Invisible layers animate `pointer-events` with their opacity, so the hidden card never takes the taps meant for the first screen. A gilt scroll line is the only mark under the promise. The ViewTimeline uses `inset: 0`: without it the page's `scroll-padding-top` shifted the timeline and the H1 showed half faded. Reduced motion: no pin, the final card shows at once.

### Page header (inner pages, `PageHero`)
One component for every inner page except the sheets: the H1, a `lead` sentence, and with `cta` the quote and call buttons (D-055, replaces the title-only header of D-052), then `children` (Matériaux keeps its filters). Optional photo, unused since D-052. No eyebrow, no watermark. Subcategories follow as `.t-sub` subheads: Nos métiers and Réalisations have no filter, one subhead per domain with its anchor (`#interieur`, `#enveloppe`, `#exterieur`), each under the title and above its own cards (D-054: the first one no longer sits beside the H1, where it read as misaligned).

### Sheet header (`DetailHeader`, jobs and trades)
Back link, then the trio (D-054): H1 at title size, facts or domain as the caps subtitle, the paragraph (job summary or trade intro) and, on trades, the CTA. The photo keeps its own ratio on the right, capped at min(70svh, 38rem); on phones it comes after the text, like every zigzag row.

### Zigzag rows (`Zig`, sheets and Notre entreprise)
D-054: text on five columns, image on seven, alternating sides (`flip`); photos keep their real ratio (`ZigPhoto`, capped at 58svh on phones, min(70svh, 38rem) on desktop) and sit on the outer edge. On phones: text first, image below, every row. Trade sheet: header, « Ce que nous prenons en charge » (each group as subtitle + one sentence), « Les matériaux », « Dans le même domaine » (title, domain, line, link, cards), quote strip. Job sheet: header, « Notre intervention » (Les travaux, Les matériaux), « Sur le chantier » (Le lieu + the other photos in two columns at their own ratio, captioned), before / after, « Métiers mobilisés » and « Chantier suivant », closing call.

### Interlocutor (no longer on the home page, D-055)
Shared by Home and Notre entreprise: Matteo's plans on the table (`plans-table.webp`) on the left half, the trio on the right (D-054): « Matteo, votre interlocuteur. », « Plans et croquis », one sentence (he draws the plans and sketches and stays the only contact), then his direct line as an outline button, « Notre entreprise » on Home. Never « architecte ».

### Coverage map (home)
« Toute la Belgique, depuis Schaerbeek. », then Bruxelles-Capitale (« siège ») and the ten provinces one by one as flat tags, nearest first (D-052: no grouping by region). Hover, focus or tap lights the province on the map in gilt; the seat stays bronze with a gilt dot and ring. A contained halo glows around the seat. Provinces, not municipalities: a list of served communes would need Chaudrel's validation.

### Notre entreprise
The H1, then three zigzag rows (D-054), validated facts only: « Une entreprise de rénovation née à Schaerbeek en 2009. » (Au départ · Finitions intérieures, image right), « Puis la maison entière. » (Ensuite · Chantiers complets, a real job, image left), « Aujourd'hui, toute la Belgique. » (Aujourd'hui · Depuis Schaerbeek, image right). Matteo (photo left, text right), then « Pourquoi nous confier la maison. » on an umber band: three badges on the left (devis gratuit, réponse sous 48 h, poste par poste), a site photo (ambience) on the right. No seat / VAT block: both are in the footer.

### Why badges (home, right after the hero)
Four equal badges (D-051), no sub-text: an icon in a gilt ring and a few Gloock words: « Depuis 2009 », « Un seul interlocuteur », « Devis poste par poste », « Réponse sous 48 h ». 2×2 on phones (icon above the words), one row of four on desktop (icon beside the words). Umber fill, 7% inset ring.

### Who we are (home, `WhoWeAre`)
« Une entreprise bruxelloise, depuis 2009. », two short paragraphs, the quote button; on the right three facts with an icon and a link: what we do, who answers, where we work.

### Message band (home, `MessageBand`)
Full-width brushed bronze, the message at the largest size of the page, a cream button and the call button. Once per page.

### Promises (home, `Promises`)
Four cards, two by two. The photo is dimmed and carries a cream sheet that draws the promise (one contact, quote split into supply and fitting, planning, site tour), marked « Exemple »; then a title, a sentence and a button. The sheets are illustrations: no price, no duration, no client.

### Trades accordion (home, « Nos métiers »)
Nine solid tabs in a row (`.trades`), titles set at 90° reading upwards, one open (D-055, replaces the photo panels). The open one shows its photo, name, excerpt, works, « Devis gratuit » (prefilled) and « Voir le métier ». Hover opens after 110ms so crossing the row does not flicker; click, touch and Enter open too. Below 1024px the tabs become horizontal rows and the opened one is brought back under the bar if it slipped behind it. No movement with reduced motion.

### Cards (jobs, trades)
Trades (`ServiceCard`, D-055): photo, then name, excerpt and « Voir le métier » under it. Jobs: photo in a 14px frame, the name on a solid 6px tag at the bottom left (`.card-label`). The photo moves forward 3% on hover. `small` takes the small bubble; `small="mobile"` does so on phones, where cards sit two by two. Job names are plain trade names (Aménagement extérieur, Façade, Toiture, Châssis, Extension, Portes d'entrée). Real job photos only for jobs. In justified rows a narrow card (≤160px) shrinks its bubble to 12px so long names fit (container query on `.just > *`). The home section « Des chantiers, pas des promesses. » is gone (D-055): real jobs live on /realisations.

### App shell (PWA)
D-054, client request: installed or not, the site behaves like an app on phones. No pinch or double-tap zoom (`user-scalable=no`, `touch-action: pan-x pan-y`, iOS `gesturestart` blocked), no sideways scroll (`overflow-x: clip` on html and body), no tap flash, dark theme colour #1A1410 in the manifest and the status bar, safe areas respected (bar top, tab bar bottom). Desktop keyboard zoom is untouched.

### Method moment and method page
D-052: the method page lives on the home page as it is (`MethodSteps`, anchor `#methode`, no link to /methode): an umber band, « Quatre étapes, du plan aux clés. », four photos with number, name, text and « Vous recevez » under each (D-055), compact rows on phones; then the quote button. Four questions close the page before the final call. /methode still serves the same cards for old links. Step 3 « Chantier » shows a scaffolded Brussels house (`chantier-echafaudage.webp`, ambience).

### Quote (/devis)
Four steps: Projet, Lieu et calendrier, Budget (optional), Coordonnées. A compact header (D-054): « Demande de devis » on the left, « Étape n/4 » and the step's name on the right, the four-segment progress bar under both; no « Type de travaux » label above the cards (kept for screen readers). The project type is chosen on photo cards (a bottom veil and cream label; the « Autre » card is a night-fall tile with a gilt label); `?metier=` preselects it. The summary card sits on the right on desktop, top-aligned with the form and no longer sticky. Same fields, honeypot and `/api/lead` with its fallback.

### Wall layers (home, « Un mur, couche par couche. »)
The home materials moment (D-050). A wall modelled in Blender (`scripts/blender/wall.py`), five layers rendered apart from inside to the street (Plafonnage, Maçonnerie, Isolation, Briques de parement, Châssis), cut by `scripts/wall-layers.py` into `mur-3d-*.webp` plus `wall-3d.json` (frame, positions, SVG hit outlines). On entry the layers slide together from an exploded view (900ms, 70ms cascade); at rest they breathe (5.2s, 0.7%, only while on screen). Hover lifts a layer by 7% like a card pulled from a deck (420ms, soft overshoot) and dims the others; a pill tooltip follows the pointer with the number and the name only (D-051: no line of text, no lead under the title). Behind the wall, two independent glows (bronze 135%, gilt 70%) drift on their own rhythm (11s and 7.4s, paused off screen) and glide toward the active layer (`--gx`, `--gy`, 700ms). Click goes to the layer's trade or material family; on touch, first tap lifts, second goes. Under the title, five flat tags (`.wall-chip`, 40px, 6px radius, D-052): a square thumbnail of the layer's own render, the number, the name; the active tag takes a gilt ring and glow. Reduced motion: no slide, no breath, a 3% lift without transition. An illustration, never a job (D-033). Data: `WALL` in `materials.js`.

### Materials page
A material library (D-050). Eleven samples modelled in Blender (`scripts/blender/materials.py`: real planks, setts, slates, bricks, a zinc gutter on one 0.30m footprint, one studio light, one camera), rendered from nine angles and packed by `scripts/material-sprites.py` into `mat3d/<id>.webp` strips. Each sits on a square studio tile (`.mat-tile`: card with a warm umber halo). The rest view loads lazily; the strip loads on first hover or touch and the pointer position picks the view, so the sample turns under the hand; nothing moves on its own. Filter chips (`.chip`, aria-pressed) above a 2 / 3 / 4 column grid; the URL hash picks a family (`/materiaux#facade`). Closing band in umber: Matteo's plans, three pills, a call button.

### FAQ
Three themes with a pinned anchor list on desktop; native `<details>` rows between rules, the question in Familjen Grotesk medium, a plus in a circle.

### Closing call
Centred under the lamp halo (D-052, the off-centre night-fall band and its corner glow are gone), before the charcoal footer: the message again at title size (D-055; `title` overrides it), one explanatory sentence, the primary button and « Appeler Matteo » side by side, the note under them. On a job sheet: « Un projet similaire ? Parlons-en. », prefilled with the job's trade.

### Fields
Page fill, 1px greige border, 12px radius, 16px text; focus: bronze border and a soft bronze ring.

### Icons
Chaudrel's own set (`Icons.jsx`, `BrandIcons.jsx`): 24px grid, 1.5 stroke, round caps. No icon library.

## Images

- AI and stock images are ambience: allowed everywhere except Réalisations, never captioned as a job (D-033). A real job photo wins as soon as it shows the trade (D-039).
- Trade pages may carry an « Inspirations » gallery (D-051, `gallery` in `services.js`): ambience only, under that explicit caps title so it never reads as our jobs; two by two, an odd count opens on a wide image (21:9).
- AI ambience images are upscaled (Real-ESRGAN x4plus, local and free) to 2880px on the long edge. Since D-054 (client request: never pixelated), real job photos under 3840px are upscaled too, with the gentler realesr-general-x4v3 (denoise 0.5) to 3840px; the originals stay in git history. Every photo is served in 480 / 800 / 1200 / 1600 / 2400 / 3200 widths plus its source width in the `srcset`.

## Do's and Don'ts

### Do:
- **Do** open every page with an explicit title alone, and show content in the first viewport.
- **Do** keep one primary button per screen, brushed bronze, pointing to /devis.
- **Do** enter content with a 12px rise and fade, 240ms, `cubic-bezier(.22, 1, .36, 1)`, 40ms cascade.
- **Do** honour `prefers-reduced-motion`: every movement stops, final states show.
- **Do** keep touch targets at 44px and focus visible everywhere.
- **Do** say a thing once per page: one line where a paragraph was.
- **Do** list short items as flat tags (`Pills`, `.chip`) and actions as soft cards; on phones, put images two by two.
- **Do** explain (D-055): an image that sells comes with a title, a sentence and a button. Bare names (D-051) stay for small tags only.
- **Do** repeat the message (`MESSAGE`) word for word: hero, bronze band, closing call.

### Don't:
- **Don't** put an eyebrow above a title or a watermark behind it.
- **Don't** build ruled rows with a trailing arrow (D-050): no hairline lists, no arrow circles on cards.
- **Don't** add a qualifier in a job title (« Façades enduites »): the name alone (D-051).
- **Don't** add a gradient outside the named ones (glow top, lamp, night fall, brushed bronze, bronze text, veils, wall glows), or any glass.
- **Don't** let a glow pass 25% bronze, or use pure white or pure black.
- **Don't** caption an ambience image as a Chaudrel job, or put one in Réalisations.
- **Don't** write « architecte », name a second founder, or any number, delay, price or review Chaudrel has not validated.
- **Don't** add bounce, ease-in, scale(0), heavy parallax, custom cursors or infinite loops.
