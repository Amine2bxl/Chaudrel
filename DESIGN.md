---
name: Chaudrel Rénovation
description: Rénovation complète, intérieur, enveloppe et extérieur, depuis Schaerbeek dans toute la Belgique.
colors:
  ivory: "#F5F1EA"
  card: "#FBF9F5"
  linen: "#ECE8E1"
  greige: "#D9D3CA"
  ink: "#23272B"
  charcoal: "#2A2E33"
  walnut: "#3A3F45"
  muted: "#5F5B54"
  taupe: "#A39C92"
  mist: "#B6BABE"
  bronze: "#9A7646"
  bronze-deep: "#86663A"
  bronze-ink: "#76582F"
  gilt: "#C9A876"
  success: "#3D6B4E"
  error: "#9A3B23"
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
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.btn}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "rgba(35, 39, 43, 0.85)"
    textColor: "{colors.ivory}"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.btn}"
    height: "44px"
    padding: "0 20px"
  nav-capsule:
    backgroundColor: "{colors.ivory}"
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
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 18px"
---
# Design System: Chaudrel Rénovation

## Overview

**Creative North Star: "La pièce, au jour"**

A renovation company that is believed, not admired. The site reads like a finished room in daylight: warm ivory walls, slate for the writing, bronze only where a hand would touch (a handle, a door). Decision D-048 (2026-12-15, client request) replaces the dark direction of D-042: the site was too dark, too heavy and tiring to read. The structure, the door hero, the PR 9 bar and the trade panels stay; the light changes.

**Key Characteristics:**
- Warm ivory page (#F5F1EA), slate text (#23272B), mineral grey bands (#ECE8E1), bronze in small touches only.
- At most one slate moment per page (`Section tone="charcoal"`), plus the slate footer. Black never smothers the page.
- Prata for titles (one accent word in plain bronze, never a gradient, never italic), Albert Sans for everything else.
- Headers are short: an explicit H1, one sentence, then the content in the first viewport. No eyebrow, no watermark, no glow.
- Photos are large and framed (14px or 24px radius), never small and lost; one image per idea.
- Glass only on the scrolled navigation bar.
- Desktop renders at 87.5% (`html{font-size:87.5%}` from 1024px).
- Native scroll; transform and opacity only; nothing computes at rest.

## Colors

Token names keep their role, not their hue: `ivory` is the page, `ink` the text set on it. The `.on-dark` class remaps the same roles to slate values (page #2A2E33, text #F1EDE6, muted #B6BABE, bronze lifted to #C9A876), so a component written once works on both. A slate block is `on-dark bg-ivory`; text over a veiled photo also takes `on-dark`.

### Primary
- **Bronze** (#9A7646): rules, progress, markers, decoration. Never body text (3.7:1).
- **Bronze deep** (#86663A): the accent word in titles, selected states (4.7:1 on the page).
- **Bronze ink** (#76582F): small bronze text, caps, icons (5.8:1).
- **Gilt** (#C9A876): bronze inside `.on-dark` (footer icons, the footer « Devis gratuit » link).

### Neutral
- **Ivory** (#F5F1EA): page.
- **Card** (#FBF9F5): raised surfaces and fields: tab bar, contact sheet, quote summary, hero final card.
- **Linen** (#ECE8E1): mineral grey bands (closing call, About commitments) and image placeholders.
- **Greige** (#D9D3CA): 1px rules and borders.
- **Ink** (#23272B): text (13.4:1) and the primary button fill.
- **Charcoal** (#2A2E33): the slate of the dark moment and the footer.
- **Muted** (#5F5B54): secondary text (6.0:1, 5.5:1 on linen). **Taupe** (#A39C92): decoration only.

### Gradients
None for decoration. Only functional veils (`.veil-bottom`, `.veil-left`, slate 0.88 → 0) under text set on a photo.

### Named Rules
**The One Metal Rule.** Bronze is the only accent, in small touches. Success green and error red are states, never decoration.

**The One Night Rule.** One slate moment per page at most, plus the footer.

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

One frame in pixels so the 87.5% desktop zoom does not shrink it: `--container` 1320px with `--gutter` clamp(20px, 3.5vw, 48px). Three vertical intervals: `section` (4–7.5rem), `block` (2–3.25rem), `group`. Sections on the page carry `.sec`; two `.sec` in a row do not double the gap (`.sec + .sec` drops the top). Bands with a background (linen, slate) do not carry `.sec`. Every page opens with `pt-header` (bar + 1.75–3rem) and its header ends with `block`. On phones, one column and a floating tab bar; content keeps `--tabbar-space` free at the bottom.

**The First Screen Rule.** A page header takes at most about half the viewport (measured 28–56% at 1440×900 and 390×844); a job or trade sheet shows its title, its photo and its first line together.

**The Open Layout Rule.** Sections sit on the page, separated by rhythm. A section never wraps its content in a second box. Cards exist only where they are the object: a job, a trade, a choice in the quote form, the quote summary.

## Elevation & Depth

Depth comes from the slate/ivory contrast and photography, not shadow. Shadows are slate and soft (`--shadow-soft` on cards, `--shadow-raised` on the tab bar, sheet, scrolled bar and hero card).

## Shapes

Cards and images 14px, large frames 24px, fields 12px, buttons 10px, navigation bar 18px; filters and chips stay pills; tab bar and sheet 22px.

## Components

### Buttons
- **Primary:** slate fill (`bg-ink`), ivory label, 10px rectangle 44 / 48 / 56px, a bare arrow that slides 2px on hover; hover lightens to ink 85%. Inside `.on-dark` it inverts by itself (ivory fill, slate label). Press scale(.97), 160ms. Label: « Demander un devis gratuit » (`CTA.label`) or « Devis gratuit » (`CTA.short`), always to /devis. One per screen.
- **Outline:** 1px ink 25% border, ink label; hover border 60% and a 4% fill.
- **Text link:** underline drawn left to right on hover (180ms) and an arrow.

### Navigation bar (desktop and phone)
From PR 9: an 18px-radius bar 10–12px from the top, 56px then 60px from 1024px, as wide as the frame; the logo sits on the content's left edge at every width. Desktop: the real logo, the navigation centred (Accueil · Nos métiers · Réalisations · Notre entreprise · Contact; Contact opens the sheet), « Devis gratuit » on the right. The current page gets ink and a 1px bronze rule. At the top, a hairline on the page; once scrolled (8px), ivory 84% glass with blur 16px, a greige border and a soft shadow. Below 1024px: logo, « Devis » and the menu button.

### Menu (phone)
Native `<dialog>` full screen on the page colour, its header in the exact place of the bar: the pages in Prata separated by rules, then the primary CTA, Matteo's line and WhatsApp.

### Tab bar (phone)
Floating 12px from the edges, 64px, card with blur. Accueil · Métiers · Réalisations · Contact; the active tab gets the filled icon and a dot. Hidden while a form field has focus.

### Contact sheet
Native `<dialog>`: bottom sheet on phones, centred card from 768px. The primary CTA, then rows: Appeler Matteo, WhatsApp, E-mail.

### Footer
Slate (`on-dark bg-ivory`). Band 1: the stacked logo, one line on what Chaudrel does, Matteo's line, e-mail, address. Band 2: every page, « Devis gratuit » in gilt, the networks. Band 3: copyright and VAT, Nous joindre, Tous nos liens, Mentions légales.

### Door hero (home, signature)
200svh, pinned. On the ivory page: the slate CR monogram with its bronze door, the H1 « Du premier plan à la dernière clé. » in full slate, « Devis gratuit » and Matteo's number. The door opens with the scroll onto the salon photo (`salon-moulures.webp`), then a solid card rises: « Bienvenue chez vous. », one line on the nine trades and Matteo, the primary CTA and « Nos réalisations ». A bronze scroll line is the only mark under the promise. The ViewTimeline uses `inset: 0`: without it the page's `scroll-padding-top` shifted the timeline and the H1 showed half faded. Reduced motion: no pin, the final card shows at once.

### Page header (inner pages, `PageHero`)
One component for every inner page except the sheets: the H1, one sentence in muted, then `children` (filters, anchors, buttons). Optional photo (Notre entreprise): text on the left, the photo in a 24px frame on the right (2:1 on desktop, 16:9 on phones), `alt` empty. No eyebrow, no watermark, no glow.

### Sheet header (`DetailHeader`, jobs and trades)
Back link, H1, facts in caps, then the sheet's first content (place, works, intro, CTA) directly under the title; the photo on the right, capped at min(64svh, 36rem), above the content on phones (4:3, square for portrait photos).

### Interlocutor
Shared by Home and Notre entreprise: Matteo's plans on the table (`plans-table.webp`) in a frame on the left, « Matteo, votre interlocuteur. », one line on his role, his direct line as an outline button, « Notre entreprise » on Home. Never « architecte ».

### Trade panels (home, « Nos métiers »)
From PR 9: the nine trades as photo panels in a row (38rem), one open and the others folded to strips with the name set vertically under a light slate veil (25%). Hover or keyboard focus opens a panel, a click enters; on touch the first tap opens, the second enters. Below 1024px the strips stack. Only `flex-grow` animates (700ms), none with reduced motion.

### Cards (jobs, trades)
Photo in a 14px frame, Prata name, category in caps, an arrow in a 36px outline circle that fills slate on hover. Real job photos only for jobs.

### Method moment and method page
Home: the page's slate moment, the title and « Notre méthode » on the left, the four steps in two columns (number in caps, name, one line). Méthode page: one row per step, image always on the left (3:2), number in caps, name, the step, then « Vous recevez : … » under a rule; then the coverage map and three questions.

### Quote (/devis)
Four steps: Projet, Lieu et calendrier, Budget (optional), Coordonnées. A four-segment bronze progress bar. The project type is chosen on photo cards (a bottom veil and light label; the « Autre » card stays plain linen with a slate label); `?metier=` preselects it. The summary card follows on the right (sticky) on desktop. Same fields, honeypot and `/api/lead` with its fallback.

### Materials page
Anchor pills per family, then each family's swatches on the page, each with its line and the trades it serves. « Choisis avec vous. » closes on the page: Matteo's plans with samples, three ruled promises, a call button to Matteo.

### FAQ
Three themes with a pinned anchor list on desktop; native `<details>` rows between rules, the question in Prata, a plus in a circle.

### Closing call
A linen band before the slate footer: « Parlons de votre projet. » at title size, the primary button, « Appeler Matteo » and the note. On a job sheet: « Un projet similaire ? Parlons-en. », prefilled with the job's trade.

### Fields
Card fill, 1px greige border, 12px radius, 16px text; focus: bronze border and a soft bronze ring.

### Icons
Chaudrel's own set (`Icons.jsx`, `BrandIcons.jsx`): 24px grid, 1.5 stroke, round caps. No icon library.

## Images

- AI and stock images are ambience: allowed everywhere except Réalisations, never captioned as a job (D-033). A real job photo wins as soon as it shows the trade (D-039).
- AI ambience images are upscaled (Real-ESRGAN x4plus, local and free) to 2880px on the long edge and served in 480 / 800 / 1200 / 1600 / 2400 widths. Real job photos are never upscaled.

## Do's and Don'ts

### Do:
- **Do** open every page with an explicit title and one sentence, and show content in the first viewport.
- **Do** keep one primary button per screen, slate, pointing to /devis.
- **Do** enter content with a 12px rise and fade, 240ms, `cubic-bezier(.22, 1, .36, 1)`, 40ms cascade.
- **Do** honour `prefers-reduced-motion`: every movement stops, final states show.
- **Do** keep touch targets at 44px and focus visible everywhere.
- **Do** say a thing once per page: one line where a paragraph was.

### Don't:
- **Don't** put an eyebrow above a title, a watermark behind it, or a glow around it.
- **Don't** use gradients, gradient text or glass for decoration.
- **Don't** stack two slate moments on one page.
- **Don't** caption an ambience image as a Chaudrel job, or put one in Réalisations.
- **Don't** write « architecte », name a second founder, or any number, delay, price or review Chaudrel has not validated.
- **Don't** add bounce, ease-in, scale(0), heavy parallax, custom cursors or infinite loops.
