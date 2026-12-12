---
name: Chaudrel Rénovation
description: Rénovation complète, intérieur, enveloppe et extérieur, depuis Schaerbeek dans toute la Belgique.
colors:
  ivory: "#F4EFE8"
  card: "#FBF8F3"
  linen: "#EAE2D6"
  greige: "#CFC6BB"
  ink: "#1F1A17"
  charcoal: "#2B2623"
  walnut: "#4A3526"
  muted: "#6B5F55"
  taupe: "#A89584"
  mist: "#BDB0A2"
  bronze: "#AE8A56"
  bronze-deep: "#9C7B4A"
  bronze-ink: "#7D6035"
  gilt: "#C9A876"
  ink-hover: "#3A322D"
  success: "#3D6B4E"
  error: "#9A3B23"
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
  field: "10px"
  card: "12px"
  sheet-row: "18px"
  frame: "20px"
  bar: "22px"
  pill: "9999px"
spacing:
  gutter: "clamp(1rem, 0.6rem + 1.8vw, 2.5rem)"
  group: "clamp(1.5rem, 1rem + 1.6vw, 2.5rem)"
  block: "clamp(2.5rem, 1.6rem + 3vw, 4.5rem)"
  section: "clamp(4.5rem, 3rem + 5vw, 8.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
    textColor: "{colors.ivory}"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 20px"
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
    textColor: "{colors.ivory}"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
---

# Design System: Chaudrel Rénovation

## Overview

**Creative North Star: "La planche de matériaux"**

A renovation company that is believed, not admired. The site reads like the table where Matteo lays out samples for a client: an ivory page, warm plaster light, real materials side by side, and photos framed like prints with a page margin around them. One noble metal, bronze, for the few things that matter. Two dark moments at most per page (the method or the closing call, then the footer), the rest is light.

The references are the client's: a beige interior with a rounded photo frame and a plan inset, a material board, a sculpted plaster wall under raking light, and a calm booking app (serif titles, tracked small caps for places, pill filters, floating tab bar). Decision D-037 records the switch from the former dark "porte entrouverte" system (kept in git history).

**Key Characteristics:**
- Ivory page, ink text, one accent (bronze); charcoal only for one or two moments and the footer.
- Prata for titles (accent word in bronze, never italic), Albert Sans for everything else.
- Every image in a rounded frame with a page margin; one large image per screen.
- The signature: the hero frame's bottom edge follows a soft plaster curve, and nowhere else.
- Static plaster grain under 4% on the page; no gradients, no glass except the two floating bars.
- Native scroll; transform and opacity only; nothing computes at rest.

## Colors

One colour, one role.

### Primary
- **Bronze** (#AE8A56): decoration only on light (rules, pastille rims, active dots on dark). 2.8:1 on ivory, so never text.
- **Bronze deep** (#9C7B4A): the accent word in titles and the active-state indicators on light (3.4:1 on ivory, 3.7:1 on card: large text and UI only).
- **Bronze ink** (#7D6035): small bronze text and icons on light (5.1:1 on ivory, 4.55:1 on linen).
- **Gilt** (#C9A876): bronze on dark (6.7:1 on charcoal, 5.1:1 on walnut).

### Neutral
- **Ivory** (#F4EFE8): page.
- **Card** (#FBF8F3): cards, sheet, tab bar, fields.
- **Linen** (#EAE2D6): alternate sections, image placeholders.
- **Greige** (#CFC6BB): 1px rules, borders, pastille fills.
- **Ink** (#1F1A17): text and the primary button (15:1 on ivory).
- **Charcoal** (#2B2623): dark sections and footer.
- **Walnut** (#4A3526): rare second dark tone.
- **Muted** (#6B5F55): secondary text (5.4:1 on ivory, 4.8:1 on linen).
- **Taupe** (#A89584): decoration only. **Mist** (#BDB0A2): secondary text on charcoal (7:1).

### Named Rules
**The One Metal Rule.** Bronze is the only accent. Success green and error red are states, never decoration.

**The Light Page Rule.** The page is light. Charcoal appears at most twice per page: one content moment, then the footer.

## Typography

**Display Font:** Prata (with Georgia, serif), self-hosted, latin 400.
**Body Font:** Albert Sans Variable (with system-ui, sans-serif), self-hosted.

**Character:** Prata's high contrast echoes the CR monogram; Albert Sans echoes the wide calm capitals of the wordmark and stays legible small.

### Hierarchy
- **Display** (clamp 2.5–5.75rem, 1.02): the home H1 only.
- **Headline** (clamp 2.375–4.5rem, 1.04): inner page H1.
- **Title** (clamp 2–3.375rem, 1.08): section H2, eight words at most.
- **Name** (clamp 1.375–1.75rem): card, job, trade, step and founder names. **Menu** 32px. **Name-sm** 1.25rem.
- **Lead / Body** (17–19px / 17px, 1.6–1.65): 65ch max, 25 words per text block on marketing pages.
- **Control** 15px medium (16px on large buttons), sentence case. **Nav** 14px. **Meta** 13px.
- **Caps** (12px, 600, 0.16em, uppercase): surtitles inside the home H1, places, categories, footer column titles. **Tab** 11px. **Wordmark** 12.5px / 0.2em and **Place** 9.5px / 0.24em in the logo only.

### Named Rules
**The Two Voices Rule.** Serif titles, sans everything else. Hierarchy comes from size and the serif/sans contrast, never from bold serif.

**The Accent Word Rule.** One accent per title at most, in bronze deep (gilt on dark). Never italic, never gradient.

## Layout

One container (max 1360px) with fluid gutters. Three vertical intervals: `section`, `block`, `group`. Fixed header 76px with no visible bar at the top of the page. Inner pages open on a title alone (`PageHeader`). On phones, one column and a floating tab bar; content keeps `--tabbar-space` free at the bottom.

## Elevation & Depth

Flat by default; depth from frames, rules and one soft shadow.

### Shadow Vocabulary
- **Soft** (`0 1px 2px rgb(31 26 23 / .04), 0 10px 30px rgb(31 26 23 / .07)`): cards, primary button, plan inset.
- **Raised** (soft, slightly stronger): floating tab bar, sheet, menu CTA.

### Named Rules
**The Two Floaters Rule.** Translucency and blur exist only where content scrolls underneath: the scrolled header (ivory 88%, blur 12px) and the tab bar (card 92%). Nowhere else.

## Shapes

Cards and images 12px; the hero frame 20px with its plaster-curve bottom edge (CSS mask, `.frame-plaster`); fields 10px; buttons, filters and pastilles are pills; tab bar and sheet top 22px. Focus rings 4px radius.

## Components

### Buttons
- **Primary:** ink fill, ivory label, pill, 44 / 48 / 56px, optional arrow. One per screen. Hover #3A322D; press scale(.97), 160ms.
- **Outline:** 1px ink 25% border, ink label; hover border 60%. The header CTA.
- **Text link:** label with an underline drawn left to right on hover (180ms) and an arrow.
- **Wrapping primary:** when the label carries a trade (« Parler de votre projet de châssis et portes »), the button may wrap to two lines on phones: same pill, the label left-aligned, the arrow pushed to the right edge, min-height kept.

### Header (desktop)
Logo left (CR monogram, CHAUDREL RÉNOVATION in spaced caps, SCHAERBEEK · BELGIQUE beneath), four links (Réalisations, Savoir-faire, Matériaux, Notre histoire) in 14px, outline pill « Parler de votre projet » right. Transparent at the top; after 8px of scroll: ivory 88%, blur 12px, 1px greige rule, same height. Active link: 1px bronze-deep underline; hover draws it left to right.

### Menu (phone)
Native `<dialog>` full screen on ivory with grain: logo and close button, six pages in Prata 32px separated by greige rules (bronze dot on the current page), then the primary CTA with « Devis gratuit · réponse sous 48 h », then call rows for Alberto and Matteo and WhatsApp. Fade 220ms, items rise 12px in a 40ms cascade.

### Tab bar (phone)
Floating 12px from the edges above the safe area, 64px, radius 22px, card 92% with blur, greige border, raised shadow. Accueil · Réalisations · Savoir-faire · Contact; icon 24px + 11px label; the active tab gets the filled icon, a 600 label and a small bronze-deep dot. Contact opens the sheet. Hidden while a form field has focus.

### Contact sheet
Native `<dialog>`: a bottom sheet on phones (rounded top, grab handle, 320ms drawer curve), a centred 440px card from 768px. Title « Contact », one line, the primary CTA and its note, then rows: Appeler Alberto, Appeler Matteo (number and role), WhatsApp, E-mail. Esc, backdrop tap and the close button all close it; focus returns to the trigger.

### Footer
Charcoal. Four columns: Chaudrel (logo, address, VAT, founding year), Savoir-faire (every trade from `services.js`), Explorer (every page and the CTA in gilt), Contact (Alberto, Matteo, e-mail, WhatsApp, networks). Bottom row: copyright, Nous joindre, Tous nos liens, Mentions légales. Every link is 44px tall.

### Hero frame (signature)
Large ambience photo in a 20px frame whose bottom edge follows a soft plaster curve; a plan card on card stock overlaps its lower right. Opens once on load (clip-path inset, 900ms) and the plan card settles after it; nothing moves on scroll. Reduced motion shows the final state.

### Cards
Photo in a 12px frame, Prata name, LIEU · MÉTIER in caps, an arrow in a 36px outline circle that fills ink on hover. No image zoom.

### Facts band
« Pourquoi Chaudrel » in caps on the left, four validated facts on the right (Prata name, one muted line), between two greige rules. No numbers-as-heroes, no cards.

### Featured jobs
One large card (square on desktop) and two cards stacked beside it that fill the same height. Real job photos only. Same grammar as the jobs grid.

### Domains
Three rows (Intérieur, Enveloppe, Extérieur) in Prata at title size, each with its trades as links. On desktop one large image on the left follows the hovered or focused row (opacity crossfade, 240ms); inactive names at ink 55%. On phones each row carries its own image.

### Method moment (dark)
Charcoal section: the plans image on the left at the height of the list, four numbered steps on the right (numerals in gilt, because the order matters), separated by ivory 15% rules.

### Material board
Linen board, swatches as 12px tiles with the soft shadow, a colour pastille and the family in caps under each name; Matteo's line at the foot of the board. The same swatch serves the materials page and the trade pages; on a trade page with two or three materials the board shrinks to its swatches instead of leaving empty cells.

### Founders
Two card-stock cards: initial in a linen circle (until real portraits exist), name, role, direct line as an outline pill.

### Filter pills
44px outline pills on card stock at 60%, greige border; the active one fills ink with ivory text. Each carries its count in muted tabular figures. Only domains that hold at least one published job are offered. The choice is written to the address (`?domaine=`) without moving the page, and a polite live line repeats the count.

### Jobs grid (Réalisations)
« One large, two small », repeated, the large side alternating left and right. The large frame goes to a job whose cover is portrait (square on desktop, 4:5 on phones); the small ones take landscape views of their job and fill the large frame's height. Two left over share the row. Real job photos only.

### Job sheet
Detail header: back link, Prata title, a caps fact line in bronze-ink (commune and year only once confirmed), then « Le lieu » and « Notre intervention » (caps labels, a ruled list with bronze dots). The cover sits in a 20px frame beside the text on desktop, never faded in. Gallery: one wide view, then two side by side, captions in muted 14px. Before/after only for a true pair. A ruled band closes the sheet: trades involved as outline pills, the next job as a thumbnail row with the arrow circle.

### Detail header
Shared by the job sheet and the trade pages. Back link with a reversed arrow, Prata title at H1 (14 characters per line at most), a caps fact line in bronze-ink. On desktop the photo takes seven columns on the right and runs the height of the text block, in a 20px frame, never faded in (`fetchpriority="high"`): a portrait view stands at most 78% of the viewport, a landscape one at 5:4. The page's lead and action sit at the foot of the text column, level with the bottom of the photo. On phones: text, then the photo at 4:5 or 4:3.

### Trade card
Photo in a 12px frame (4:3, or 2:1 when it spans two columns), Prata name, one muted line from the trade's excerpt, the arrow circle. Same hover grammar as job cards.

### Savoir-faire index
Anchor pills per domain with their count, then one band per domain: on desktop the domain name, its line and « Voir les chantiers » (to `/realisations?domaine=`, only when the domain holds published jobs) stay pinned in four columns on the left while the trade cards scroll in eight on the right, two per row; an odd count makes the first card wide. Anchors land under the header through `scroll-padding-top`, never a second margin.

### Trade page
Detail header (domain as the fact, the trade's intro as lead, the wrapping primary prefilled with the trade). Then, each with its heading pinned in four columns on the left on desktop:
- « Ce que nous prenons en charge »: the trade's groups as ruled lists, three columns on desktop.
- « Les matériaux »: the board of the trade's materials, the supply / fitting line, a link to the materials page.
- « Sur nos chantiers »: real jobs that name the trade, in landscape views that never repeat the header photo; a link to the domain's jobs when there are more.
- « Vos questions »: the FAQ accordion.
- « Dans le même domaine »: sibling trades as thumbnail rows with the arrow circle.
A section without data is not rendered. The final call carries the trade.

### Materials page
Anchor pills per family, then each family: name on the left, a linen board of swatches on the right (three per row on desktop), each swatch with its line and the trades it serves as underlined links. A walnut section, « Choisis avec vous. », closes the list: the wall-section image, Matteo's role, three ruled promises, a direct call pill to Matteo.

### FAQ accordion
Native `<details>`: greige rules between items, the question in Prata at H4 size, a 36px outline circle with a plus that turns a quarter to a cross when open (180ms), the answer in muted body text that rises 12px into place (240ms). No height animation; reduced motion shows it at once.

### Final call
On linen, the same on every page: « Parlons de votre projet. » at headline size, the primary button, a call link that opens the contact sheet, and the note. On a job sheet: « Un projet similaire ? Parlons-en. », the button prefilled with the job's first trade (`/devis?metier=`).

### Icons
Chaudrel's own set (`src/components/ui/Icons.jsx`, `BrandIcons.jsx`): 24px grid, 1.5 stroke, round caps and joins; tab icons have outline and filled forms. No icon library.

### Fields
Card fill, 1px greige border, 10px radius, 16px text; focus: ink border and the global 2px focus ring.

## Do's and Don'ts

### Do:
- **Do** frame every image with a page margin, 12px radius (20px for the hero).
- **Do** keep one primary button per screen, labelled « Parler de votre projet » and pointing to /devis.
- **Do** enter content with a 12px rise and fade, 240ms, `cubic-bezier(.22, 1, .36, 1)`, 40ms cascade, transform and opacity only.
- **Do** honour `prefers-reduced-motion`: every movement stops, final states show.
- **Do** keep touch targets at 44px and focus visible everywhere.

### Don't:
- **Don't** use bronze #AE8A56 for text on light; use bronze ink or bronze deep.
- **Don't** add gradients, glass panels, a second accent, coloured side borders or italic accents.
- **Don't** caption an ambience image (AI or stock) as a Chaudrel job, or put one in Réalisations.
- **Don't** write « architecte », or any number, delay, price or review Chaudrel has not validated.
- **Don't** add bounce, ease-in, scale(0), heavy parallax, custom cursors or infinite loops.
