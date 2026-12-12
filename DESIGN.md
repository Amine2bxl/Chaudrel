---
name: Chaudrel Rénovation
description: Façades, toitures, châssis et rénovations complètes, depuis Schaerbeek dans toute la Belgique.
colors:
  page: "#231E1A"
  raised: "#2C2621"
  inset: "#1D1916"
  deep: "#1A1613"
  text: "#EAE0D3"
  bronze: "#AE8A56"
  bronze-light: "#CDAE7E"
  bronze-hover: "#BE9A64"
  insert-cream: "#EAE0D3"
  insert-ink: "#24221E"
  insert-bronze: "#6E532C"
  green: "#7FB08D"
  error: "#E8917A"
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
  base: "2px"
  logo: "13px"
spacing:
  group: "clamp(1.75rem, 2.5vw, 2.5rem)"
  block: "clamp(2.5rem, 4.5vw, 4.5rem)"
  section: "clamp(3rem, 5vw, 5rem)"
components:
  button-primary:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.deep}"
    rounded: "{rounded.base}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.bronze-hover}"
    textColor: "{colors.deep}"
  button-outline-light:
    textColor: "{colors.text}"
    rounded: "{rounded.base}"
    height: "48px"
    padding: "0 24px"
  button-outline-gold:
    textColor: "{colors.text}"
    rounded: "{rounded.base}"
    height: "40px"
    padding: "0 16px"
  nav:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.text}"
    height: "76px"
  field:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.base}"
    padding: "14px 18px"
---

# Design System: Chaudrel Rénovation

## Overview

**Creative North Star: "La porte entrouverte"**

The whole system comes from the client's logo: a high-contrast CR monogram whose R stands on a bronze door, CHAUDREL in calm wide capitals and RÉNOVATION tracked out between two bronze rules. The site is that logo turned into architecture, at evening: a warm, softened dark (never near-black against bright white, which tired the eyes), attenuated cream text, and the bronze door as the only accent. It always means "come in": the quote, the active page, a rule, a marker. Cream survives only as inserts (the contact dialog).

Glass is the house's one material. Over a photo or the scrolling page (navigation, hero card, contact dialog) it is frosted; in the body of every page it is the glass card of the links page, the same card in every section, with a single one-pixel edge and 2px corners; under the pointer a faint glow follows the cursor. Since December 2026 (client brief, "précision architecturale"): 2px radius at most, no pills, very few shadows, never a box inside a box. Motion is one authored moment per page and costs nothing at rest: the door opening on the home page, the provinces lighting up from Brussels on the map, CSS entrances elsewhere.

**Key Characteristics:**
- Softened warm dark, one metal (bronze), cream only for inserts.
- Prata for every title, Satoshi for everything else; tracked caps only for small markers.
- Sharp lines: 2px corners on every button, field, card and photo; hairline separators instead of nested boxes.
- Glass over content, never glass over nothing.
- Native scroll, compositor-only animation, zero work when idle.
- Real job photos, never captioned beyond what they show. The home hero photo is an ambience image and is never presented as a Chaudrel job.

## Colors

A softened warm dark with a single brushed-bronze accent. Tailwind names keep their original roles (`bg-cream` page, `text-ink` text); at the root the page is dark, and `.on-dark` / `.on-light` scopes restore the light-text-on-deep and dark-text-on-cream pairs.

### Primary
- **Door Bronze** (#AE8A56): the logo's door. Primary button fill with a deep label (`text-bark`, 5.6:1), rules, door marks, active-page dot, focus ring, selection. 5.2:1 on the page.
- **Light Bronze** (#CDAE7E): bronze text on dark (7.8:1 on the page).
- **Insert Bronze** (#6E532C): bronze text on cream inserts (5.5:1).

### Neutral
- **Page** (#231E1A): page ground (`bg-cream` at the root).
- **Raised** (#2C2621): cards, fields, alternate sections (`bg-shell`).
- **Inset** (#1D1916): image placeholders (`bg-sand`).
- **Deep** (#1A1613): hero, method, footer, navigation tint (`bg-bark`).
- **Text** (#EAE0D3): body and titles, 12.7:1 on the page; secondary at 70% (6.9:1), never below 55%.

### Named Rules
**The One Metal Rule.** Bronze is the only accent. Green means "done and verified", red means error; neither is decorative.

**The Soft Night Rule.** No pure white and no near-black: text is #EAE0D3, the darkest field is #1A1613.

## Typography

**Display Font:** Prata (with Georgia, serif)
**Body Font:** Satoshi (Fontshare, variable 300–900, with system-ui, sans-serif). Licence ITF FFL: self-hosting on the site is allowed, publishing the file in a public repository is not, so `scripts/fonts.mjs` downloads it at build time into `public/fonts/` (git-ignored).

**Character:** Prata carries the monogram's high contrast and wedge terminals into every title; Satoshi is a clean, calm grotesque: precise at 14–15px for navigation and controls, legible in body text, and quiet beside Prata.

### Hierarchy
- **Display** (400, clamp(2.75rem, 7.4vw, 6rem), 1.0): rare, reserved for a single statement.
- **Headline** (400, clamp(2.375rem, 5.2vw, 4.25rem), 1.04): page H1, home headline, closing call.
- **Title** (400, clamp(1.875rem, 3.7vw, 3.125rem), 1.08): section H2.
- **Subtitle** (Satoshi 600, clamp(1.1875rem, 1.6vw, 1.375rem), 1.3): H3 under serif titles.
- **Lead / Body** (400, 1.0625–1.25rem / 1.0625rem, 1.6 / 1.7): max 66ch.
- **Numeral** (Prata 400, 3.25rem, ink/cream at 20%): step numbers on the stairs; numbers only where the sequence matters.
- **Menu / Name** (Prata 400, 2rem / 1.75rem / 1.25rem): mobile menu links, project, step, founder and service names.
- **Control** (Satoshi Medium 500, 15px, +0.01em): button and action labels, sentence case. **Nav** Satoshi Medium 14px.
- **Label** (500, 0.6875rem, 0.24em, uppercase): breadcrumbs, meta, card markers. Never above a heading.

### Named Rules
**The Two Voices Rule.** Serif titles, sans everything else; hierarchy comes from the contrast between the two, never from bold serif (Prata has one weight).

## Layout

One page container (max 1320px, 20/32/48px gutters). Three vertical intervals only: `section`, `block`, `group`. Every body section sits on the same page ground and is built the same way: a Prata title alone (no sentence under it, no eyebrow, no breadcrumb), then the glass card. Photos stay outside the card, large. Inner pages open on a compact deep hero carrying the title only, and every page ends on the same glass call-to-action band. Mobile: one column, a glass action bar fixed at the bottom (quote + contact), hidden while a page call-to-action is on screen. The navigation is always visible.

## Elevation & Depth

Very few shadows. In-page cards have none: one hairline edge only. A short shadow is kept only on surfaces that float over the page (hero card, contact dialog, mobile bar).

### Shadow Vocabulary
- **Soft** (`0 1px 2px rgb(8 6 4 / .2), 0 12px 30px -16px rgb(8 6 4 / .55)`): buttons, resting cards.
- **Lift** (`0 2px 4px rgb(8 6 4 / .25), 0 30px 60px -28px rgb(8 6 4 / .7)`): hover, open panels, project cards.
- **Glass dark** (1px edge white 15%, `0 18px 36px -24px rgb(0 0 0 / .55)` + `backdrop-filter: blur(16px) saturate(160%)`): hero card, mobile bar, before/after tags.
- **Navigation veil** (deep at 82% + `blur(14px)`, 1px bottom hairline): transparent at the top of the page, fades in over the first 96px of scroll via `animation-timeline: scroll()`; always on where the API is missing.
- **Glass light** (1px edge ink 10%; `0 18px 36px -24px` shadow on the dialog only, `Panel` sets `shadow-none`): the glass card (`Panel`) in every section, the links page, the contact dialog. In-page cards drop `backdrop-filter`: only a soft gradient sits behind them, so blur would cost scrolling for nothing.

### Named Rules
**The Window Rule.** Real blur only where something shows through (navigation, hero card, dialog). Without `backdrop-filter` support it falls back to a near-opaque surface.

## Shapes

One radius: 2px (`--r`), for buttons, fields, cards, dialogs and photos. No pills. Only dots (markers, bullets, radio) and the before/after knob stay round. The door trapezoid (from the logo, `M0 38 L67 0 L67 165 L0 142`) is the only ornamental shape: fact markers, the page-hero door, the logo.

## Components

### Buttons
- **Shape:** rectangle, 2px radius, heights 40 / 48 / 52px, Satoshi Medium 14–15px.
- **Primary** (`solid`): Door Bronze fill, Warm Ink label, optional fine arrow (1.3 stroke) that slides 3px on hover. No shadow.
- **Secondary** (`outlineLight` / `outline`): 1px cream or ink border at 25/20%, 55/45% and a 6/4% fill on hover.
- **Discreet bronze** (`outlineGold`): 1px bronze border at 60%, cream label, light bronze border and 12% bronze fill on hover. Used for the navigation CTA so it never competes with the hero.
- **Text** (`TextLink`): tracked caps label, underline drawn from the left on hover, arrow that shifts.
- **States:** hover changes tint only; active scales to 0.98; focus is the shared 2px bronze outline (offset 3px, 2px radius); disabled (or `aria-disabled`) at 40% and inert.

### Navigation
Full-width bar fixed at the top (76px desktop, 64px mobile), on the page grid (max 1320px, same gutters): logo left, links in the exact centre (grid `1fr auto 1fr`), contact icon, a hairline divider and the discreet bronze "Demander un devis" right. Links are Satoshi Medium 14px, 32–40px apart, cream 65% → 100% on hover; a 1px cream line draws in under the hovered link, a 1px bronze line marks the current page. The bar is transparent over the top of the page and veiled once scrolling starts (see Navigation veil). Mobile: logo + "Menu" with a two-line icon; the menu is a full-width sheet under the bar, Prata links between hairlines, quote and contact buttons at the bottom, Escape closes it. Page changes cross-fade with native View Transitions; the bar's row carries `view-transition-name` (not `<header>`, which would stop the veil's blur from seeing the page).

### Glass card and rows (the site's one block)
`Panel` (`src/components/ui`): the links-page card, 2px radius, one hairline edge, no shadow, a faint pointer-following glow. Inside it, `Row` (`src/components/layout/ContactList.jsx`): no box of its own (one contour per card), a light tint on hover, icon in a square 2px chip, label 15px medium, optional one-line hint, chevron when it links; the primary row is bronze. `GroupLabel` splits a card into groups. Services, steps, map table, founders, method, FAQ, service and project details, the contact dialog and the links page all use these three pieces, nothing else.

### Door hero (signature)
The cream monogram on deep with its bronze door. One screen of scroll: a deep mask pierced by the door scales up by `transform` around the door, the bronze panel fades to reveal the photo through it, the mask fades out and a glass card brings the offer. Web Animations driven by the native `ViewTimeline` (no JS per frame); passive-scroll fallback. Reduced motion shows the final state directly.

### Project grid
Editorial grid on two unequal columns (7/5, then 5/7, offset by 6rem), large photos with 2px radius, type label and Prata title underneath, square arrow button. The photo is revealed once by a sliding veil and scales to 1.04 on hover; nothing moves on scroll. A last project alone on its row spans the full width.

### Facts
The four verified facts on one glass card: monogram, then one bronze chip per fact. The response delay comes from `BRAND.promises.responseTime`, never typed in a component.

### Stairs (four steps)
Four glass cards rising like a staircase (14 → 23rem), bronze nosing on top, bronze chip and a large faint numeral; the last step tinted bronze and carrying the key. Steps rise one after the other on entry; on phones they stack with an increasing indent.

### Map
Belgium on the glass card, provinces grouped by region as lines between hairlines beside it. On entry the provinces light up one by one from Brussels (CSS, once), then the head-office pin appears; hovering or focusing a province row lights it on the map.

### Call-to-action band (end of every page)
One glass card: "Parlons de votre projet." on the left, "Demander un devis gratuit" (bronze) and "Nous appeler" (opens the contact dialog) on the right, a soft bronze glow behind. Same title and actions on every page.

### Icons
Chaudrel's own set (`src/components/ui/Icons.jsx`, plus `BrandIcons.jsx`): 24px grid, 1.6 stroke, round caps; the logo's door trapezoid is the door of every building. No icon library.

### Before / after
Two photos of the same viewpoint; the after image is clipped from the left at the handle, a cream rule with a bronze door knob. Drag (pointer capture), arrow keys, Home/End; one hint nudge on first view. Shown only for a real pair.

### Fields
Shell background, 1px ink 12% border, 2px radius; focus: bronze border + 3px bronze ring at 18%.

## Do's and Don'ts

### Do:
- **Do** use Door Bronze for the quote action on every page, label in Warm Ink.
- **Do** keep secondary text at ink 70% or cream 60% minimum.
- **Do** enter content with a 28px rise and fade, ease `cubic-bezier(0.22, 1, 0.36, 1)`, 0.9s, transform and opacity only.
- **Do** drive scroll effects with CSS `animation-timeline` or WAAPI on a `ViewTimeline`; nothing may run while the page is idle.
- **Do** honour `prefers-reduced-motion` (Motion `reducedMotion="user"`, CSS fallbacks show final states).

### Don't:
- **Don't** put a label or eyebrow above a heading.
- **Don't** use glass over a flat area with nothing behind it.
- **Don't** add smooth-scroll libraries, infinite animations, or animated `filter: blur` on large areas.
- **Don't** use an icon library; draw new icons in `Icons.jsx` on the same grid and stroke.
- **Don't** add a second accent colour, gradient text, or a colored side border on cards.
- **Don't** caption the ambience hero photo as a Chaudrel job, or show any number, review or delay Chaudrel has not validated.
