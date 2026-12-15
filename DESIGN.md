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
  display:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.35rem + 4.6vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2.375rem, 1.5rem + 3.4vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Prata, Georgia, serif"
    fontSize: "clamp(2rem, 1.45rem + 2.2vw, 3.375rem)"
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
  header: "nav-top + nav-h + clamp(2.5rem, 1.5rem + 4vw, 5rem)"
  group: "clamp(1.5rem, 1.2rem + 1vw, 2.25rem)"
  block: "clamp(2.25rem, 1.75rem + 2vw, 3.75rem)"
  section: "clamp(4.5rem, 3rem + 5vw, 9rem)"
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

A renovation company that is believed, not admired. The site reads like a lived-in house after dark: espresso brown walls, warm lamp light, bronze catching the light on a door handle. The client's favourite reference is a dark, warm, cinematic slide deck where "on se sent comme à la maison". Decision D-042 brings back the dark direction of the former `main` (the door hero, the footer, the glass capsule) with the new structure and images; the light "planche de matériaux" system of D-037 stays in git history.

**Key Characteristics:**
- Espresso page (#16110E), cream text (#EEE4D7, never pure white), bronze as the only metal.
- Light comes from gradients, never flat fills: a bronze halo at the top of every page, a walnut "night fall" band for the strong moments, black veils on photos.
- Prata for titles (accent word in a brushed-bronze gradient, never italic), Albert Sans for everything else.
- Photos are cinematic and open: on inner pages they fade into the page through CSS masks, without frame or box. No box inside a box.
- Glass only where something shows behind it: the navigation capsule and the hero card on the photo.
- Desktop renders at 87.5% (`html{font-size:87.5%}` from 1024px): the client reads the site best at that zoom on a 13–16" Mac.
- Native scroll; transform and opacity only; nothing computes at rest.

## Colors

Token names keep their role, not their hue: `ivory` is the page background, `ink` the text set on it.

### Primary
- **Bronze** (#B08D57): primary button fill (charcoal label, 6.4:1), rules, markers.
- **Bronze deep** (#D2B27E): accent word fallback and active indicators (9.4:1 on the page).
- **Bronze ink** (#C8A673): small bronze text, eyebrows, icons (8.1:1).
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
- **Night fall** (`.bg-dusk`): page → walnut → page, top to bottom: the method moment, the closing call, "Choisis avec vous". Its edges match the page, so bands never show a seam.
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
- **Display** (clamp 2.5–5.75rem, 1.02): home final card, inner page H1 with a hero, final call.
- **Headline** (clamp 2.375–4.5rem, 1.04): compact page H1, the interlocutor's name.
- **Title** (clamp 2–3.375rem, 1.08): section H2, eight words at most.
- **Name** (clamp 1.375–1.75rem): card, job, trade and step names. **Name-sm** 1.25rem: questions, promises.
- **Lead / Body** (17–19px / 17px, 1.6–1.65): 65ch max; one short sentence where possible. Quality over quantity.
- **Control** 15px medium, sentence case. **Nav** 14px. **Meta** 13px.
- **Caps** (12px, never under 11px at the desktop zoom, 600, 0.16em): eyebrows, places, categories. Notes never under 12px.

### Named Rules
**The Two Voices Rule.** Serif titles, sans everything else; hierarchy from size and the serif/sans contrast, never bold serif.

**The Accent Word Rule.** One accent per title at most, in the bronze gradient. Never italic.

## Layout

One frame in pixels so the 87.5% desktop zoom does not shrink it: `--container` 1320px with `--gutter` clamp(20px, 3.5vw, 48px), so content runs 1224px wide at 1440. Three vertical intervals: `section`, `block`, `group`. Sections on the page carry `.sec`; two `.sec` in a row do not double the gap (`.sec + .sec` drops the top), night-fall bands included because they start and end on the page colour. Every inner page opens with `pt-header` (bar + one interval); editorial headers end with `section`, index headers with filters end with `block`. All inner H1s are `t-h1`; `t-display` is kept for the home hero and the final call. On phones, one column and a floating tab bar; content keeps `--tabbar-space` free at the bottom.

**The Open Layout Rule.** Sections sit on the page, separated by rhythm and 1px rules. A section never wraps its content in a second box (no board inside a band, no card around a list). Cards exist only where they are the object: a job, a trade, a choice in the quote form, the quote summary.

## Elevation & Depth

Depth comes from light, not shadow: halos, veils and the glass edge. Shadows are warm black and only under floating things (`--shadow-soft` on cards and the primary button, `--shadow-raised` on the tab bar, sheet and capsule).

## Shapes

Cards and images 14px, large frames 24px, fields 12px, buttons 10px, navigation bar 18px; filters and chips stay pills; tab bar and sheet 22px.

## Components

### Buttons
- **Primary:** brushed bronze gradient, charcoal label, 10px rectangle 44 / 48 / 56px (bar size 44px), a bare arrow that slides 2px on hover. On hover the metal lights up (the gradient slides, 300ms) and a gilt edge appears; nothing changes size. Press scale(.97), 160ms. Label: « Demander un devis gratuit » (`CTA.label`) or « Devis gratuit » (`CTA.short`), always to /devis.
- **Outline:** 1px ink 25% border, ink label; hover border 60%.
- **Text link:** underline drawn left to right on hover (180ms) and an arrow.

### Navigation capsule (desktop and phone)
Taken from PR 9 (2026-12-15): an 18px-radius bar 10–12px from the top, 56px then 60px from 1024px, as wide as the frame; its inner padding (`--nav-inset`) puts the logo on the content's left edge at every width. Three columns on desktop: the real logo (CR monogram + the CHAUDREL wordmark path from `marque/logo/chaudrel-logo-cream.svg`, wordmark at 0.36 of the monogram height, no effect), the reference navigation centred (Accueil · Nos métiers · Réalisations · Notre entreprise · Contact; Contact opens the sheet), the primary « Devis gratuit » on the right. Links are 40px, 10px radius, ink 70% → ink with a faint fill on hover; the current page gets ink and a 1px bronze rule. At the top of a page the bar is a hairline on the night; once the page scrolls (8px) it turns to smoked glass (charcoal 74%, blur 16px). Below 1024px: logo, « Devis » and the menu button. No pointer glow.

### Menu (phone)
Native `<dialog>` full screen on the page colour with grain, its header in the exact place of the bar: seven pages in Prata separated by rules (bronze dot on the current page), then the primary CTA and its note, Matteo's line and WhatsApp.

### Tab bar (phone)
Floating 12px from the edges, 64px, card 92% with blur. Accueil · Métiers · Réalisations · Contact (same order as the bar); the active tab gets the filled icon and a dot. Contact opens the sheet. Hidden while a form field has focus.

### Contact sheet
Native `<dialog>`: bottom sheet on phones, centred card from 768px. The primary CTA and its note, then rows: Appeler Matteo (number), WhatsApp, E-mail.

### Footer
Charcoal, the former `main` footer. Band 1: the stacked cream logo with one line on what Chaudrel does, Matteo's line, e-mail and address. Band 2: every page as a link, « Devis gratuit » in gilt, the networks. Band 3: copyright and VAT, Nous joindre, Tous nos liens, Mentions légales.

### Door hero (home, signature)
The former `main` hero, 200svh, pinned. The CR monogram fills the screen, its bronze door opens with the scroll onto the salon photo (`salon-moulures.webp`), then a glass card rises: « Bienvenue chez vous. », one line on the nine trades and Matteo, the primary CTA and « Nos réalisations », the promises line. Under the headline, as in PR 9: « Devis gratuit » and Matteo's number as an outline button. Corner marks and the final card sit on the content frame. On phones the card clears the tab bar. Reduced motion: no pin, the final state shows at once.

### Page hero (inner pages)
With a photo: the cinematic split. The photo takes 64% on the right and fades into the page by the left (mask from transparent to black at 55%) and by the bottom, so grain and halo run through it; the H1 sits on the night on the left. On phones the photo sits above and fades by the bottom. Without a photo: a bronze halo and the CR monogram as a watermark on the right (letters at ink 4.5%, the door in bronze). Compact variant (legal, quote): no watermark, ends with `block`. Same `t-h1` as every inner page. The title shows at first paint.

### Interlocutor
Shared by Home and Notre histoire: a giant « M » in the bronze gradient, « Votre interlocuteur » in caps, Matteo at headline size, one line on his role (plans, materials, site follow-up), his direct line as a 10px outline button, and « Notre entreprise » when shown on Home. Never « architecte ».

### Trade panels (home, « Nos métiers »)
Taken from PR 9: the nine trades as photo panels in a row (38rem tall), one open (flex 6) and the others folded to a 14px-radius strip with the name set vertically under a charcoal 55% veil. Hover or keyboard focus opens a panel, a click enters the trade; on touch the first tap opens, the second enters. Below 1024px the strips stack (46rem, 48px per folded strip). Only `flex-grow` animates (700ms ease-out), none with reduced motion. The open title is a panel step of its own: 1.75 / 2.25 / 2.625rem.

### Cards (jobs, trades)
Photo in a 14px frame, Prata name, category in caps, an arrow in a 36px outline circle that fills on hover. Real job photos only for jobs.

### Method moment and method page
On Home, a night-fall band with the four steps. The Méthode page: one row per step alternating image and text, the step number in the bronze gradient, « Ce que vous recevez » under each; then « La relation, écrite d'avance » on night fall, coverage map, three questions.

### Quote (/devis)
Four steps: Projet, Lieu et calendrier, Budget (optional, « Passer cette étape »), Coordonnées. A four-segment bronze progress bar. The project type is chosen on photo cards (the trade's image, a bottom veil, a gilt check when selected); `?metier=` preselects it. A summary card with the chosen trade's image follows on the right on desktop and appears before the buttons at the last step on phones. Same fields, honeypot and `/api/lead` with its fallback (mail, WhatsApp, call Matteo).

### Materials page
Anchor pills per family, then each family's swatches directly on the page (no board), each with its line and the trades it serves. « Choisis avec vous. » closes on night fall: Matteo's plans on the table with samples, three ruled promises, a call pill to Matteo.

### FAQ
Three themes (Devis et budget, Chantier, Métiers et zone) with a pinned anchor list on desktop; native `<details>` rows between rules, the question in Prata, a plus in a circle that turns into a cross.

### Final call
On night fall with a bronze halo: « Parlons de votre projet. » at display size, the primary button, « Appeler Matteo » opening the sheet, and the note. On a job sheet: « Un projet similaire ? Parlons-en. », prefilled with the job's trade.

### Fields
Recessed (ink 4% on the page), 1px ink 14% border, 12px radius, 16px text; focus: bronze border and a 3px bronze halo.

### Icons
Chaudrel's own set (`Icons.jsx`, `BrandIcons.jsx`): 24px grid, 1.5 stroke, round caps. No icon library.

## Images

- AI and stock images are ambience: allowed everywhere except Réalisations, never captioned as a job (D-033). A real job photo wins as soon as it shows the trade (D-039).
- AI ambience images are upscaled (Real-ESRGAN x4plus, local and free) to 2880px on the long edge and served in 480 / 800 / 1200 / 1600 / 2400 widths. Real job photos are never upscaled: the model invents texture.

## Do's and Don'ts

### Do:
- **Do** let photos fade into the page instead of framing them in a box on inner page heroes.
- **Do** keep one primary button per screen, bronze, pointing to /devis.
- **Do** enter content with a 12px rise and fade, 240ms, `cubic-bezier(.22, 1, .36, 1)`, 40ms cascade.
- **Do** honour `prefers-reduced-motion`: every movement stops, final states show.
- **Do** keep touch targets at 44px and focus visible everywhere.
- **Do** cut text: one line where a paragraph was. Premium is quality, not quantity.

### Don't:
- **Don't** put a box inside a box, or a light plate on the dark page.
- **Don't** use pure white or pure black; use ink and charcoal.
- **Don't** caption an ambience image as a Chaudrel job, or put one in Réalisations.
- **Don't** write « architecte », name a second founder, or any number, delay, price or review Chaudrel has not validated.
- **Don't** add bounce, ease-in, scale(0), heavy parallax, custom cursors or infinite loops.
