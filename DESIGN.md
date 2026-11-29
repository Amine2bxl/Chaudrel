---
name: Chaudrel Rénovation
description: Rénovation complète et six métiers du bâtiment, depuis Schaerbeek dans toute la Belgique.
colors:
  charcoal-page: "#1E1E1D"
  graphite-surface: "#292928"
  inset: "#181818"
  slate-deep: "#151618"
  slate: "#26282B"
  mineral-grey: "#707273"
  stone: "#B8B0A3"
  ivory-text: "#ECE7DE"
  bronze: "#AE8A56"
  bronze-light: "#CDAE7E"
  bronze-hover: "#BE9A64"
  insert-ivory: "#ECE7DE"
  insert-ink: "#1E1E1D"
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
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.6vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Albert Sans, system-ui, sans-serif"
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
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  nav:
    fontFamily: "Albert Sans Variable, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1
  label:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.24em"
rounded:
  xs: "10px"
  sm: "14px"
  md: "18px"
  lg: "24px"
  xl: "32px"
  pill: "9999px"
spacing:
  group: "clamp(1.75rem, 2.5vw, 2.5rem)"
  block: "clamp(2.5rem, 4.5vw, 4.5rem)"
  section: "clamp(3rem, 5vw, 5rem)"
components:
  button-primary:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.deep}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.bronze-hover}"
    textColor: "{colors.deep}"
  button-outline-light:
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 28px"
  nav:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
  field:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "14px 18px"
---

# Design System: Chaudrel Rénovation

> **Mission master (2026-11-29).** Identity kept, execution raised: mineral palette, four surfaces, no nested frames, compact page headers (LOT 2). The Hero of reference is the one on `main` (scroll-driven door, `hero.webp`), restored in LOT 3. Matteo is the only named public contact; no phone or WhatsApp is shown until his number is confirmed (`PENDING.phone`).

> **Rule D-030 (2026-11-28): PR #7 is the visual language, PR #8 is the product.** This file is the PR #7
> system, restored after the PR #8 redesign had replaced it with an editorial, glass-free direction the client
> did not ask for. Every page, existing or future, is built with the pieces below (deep page hero, glass `Panel`,
> `Row` / `Chip` / `GroupLabel`, bronze pills, door motifs). PR #8 brings the structure, content, 3D house,
> portfolio, quote flow, SEO, accessibility and security; it never brings a new look. A new need is translated
> into these pieces; it does not get its own style. See "Additions from the redesign (PR #8)" at the end.

## Overview

**Creative North Star: "La porte entrouverte"**

The whole system comes from the client's logo: a high-contrast CR monogram whose R stands on a bronze door, CHAUDREL in calm wide capitals and RÉNOVATION tracked out between two bronze rules. The site is that logo turned into architecture, at evening: a warm, softened dark (never near-black against bright white, which tired the eyes), attenuated cream text, and the bronze door as the only accent. It always means "come in": the quote, the active page, a rule, a marker. Cream survives only as inserts (the contact dialog).

Glass is the house's one material. Over a photo or the scrolling page (navigation, hero card, contact dialog) it is frosted; in the body of every page it is the glass card of the links page, the same card in every section, with a one-pixel light edge and a top highlight; under the pointer a soft glow and a bronze edge follow the cursor. Motion is one authored moment per page and costs nothing at rest: the door opening on the home page, the provinces lighting up from Brussels on the map, CSS entrances elsewhere.

**Key Characteristics:**
- Softened warm dark, one metal (bronze), cream only for inserts.
- Prata for every title, Albert Sans for everything else; tracked caps only for small markers.
- Glass over content, never glass over nothing.
- Native scroll, compositor-only animation, zero work when idle.
- Real job photos, never captioned beyond what they show. The photo behind the door is a real Chaudrel job (`HERO_PHOTO` in `Hero.jsx`); the PR #7 stock image is no longer shown (brief: no stock presented as a job).

## Colors

**Mineral palette (LOT 2, 2026-11-29, replaces the all-brown night).** Dark, mineral and balanced: near-neutral charcoals and slates carry the page; warmth comes from stone, ivory and bronze. Tailwind names keep their original roles (`bg-cream` = page, `text-ink` = text at the root; `.on-dark` / `.on-light` restore light-on-deep and dark-on-ivory).

| Role | Token | Value | Use |
|---|---|---|---|
| Charcoal | `cream` | #1E1E1D | page ground (transparent `Section`s let the page matter through) |
| Slate deep | `bark` | #151618 | page headers, footer, Hero, deep fields |
| Graphite | `shell` | #292928 | secondary surfaces, fields |
| Inset | `sand` | #181818 | image placeholders |
| Slate | `slate` | #26282B | cool nuance, glass over deep fields |
| Mineral grey | `mineral` | #707273 | strong hairlines, inactive icons |
| Stone | `stone` | #B8B0A3 | secondary text, resting icon chips (7.6:1) |
| Ivory | `ink` | #ECE7DE | text (14:1), never pure white |
| Bronze | `gold` | #AE8A56 | **action and selection only**: primary buttons, selected state, focus |
| Warm gold | `gold-light` | #CDAE7E | rare details (hover arrows, active marker) |

**Page matter.** `body::before` (fixed, painted once): a soft white light top-left, a faint bronze light right, a mineral light bottom, and a 4.5 % fractal grain. Sections are transparent so glass always has something to soften.

### Named Rules
**The Bronze Budget Rule.** Bronze means "act" or "chosen". Labels, icons at rest and secondary text use stone or ivory, never bronze.

**The Soft Night Rule.** No pure white, no pure black: text is #ECE7DE, the darkest field is #151618.

## Surfaces (LOT 2)

Four materials, chosen by the block's function, never by habit:

| Surface | Class / `Panel variant` | Recipe | For |
|---|---|---|---|
| Smoked glass | `.glass-light` / `smoke` (default) | real `backdrop-filter: blur(18px) saturate(160%)`, graphite tint 58 %, diagonal sheen on the top third, 1px light edge (8.5 %), top highlight, long soft shadow | the one or two panels that carry a section |
| Photographic glass | `.glass-dark` / `photo` | lighter tint, stronger edge, blur over an image | anything sitting on a photo: Hero card, project captions, navigation |
| Mineral surface | `.surface-mineral` / `mineral` | matte graphite 78 % + grain, 1px edge 6 %, no blur, no glow, no drop shadow | secondary content: checklists, legal facts, help |
| Selected | `.is-selected` / `selected` | bronze tint 10 %, bronze edge 55 % | the visitor's current choice |

- Pointer light: a white sheen (6 %) and a white edge (28 %) follow the pointer on glass; the edge turns bronze only on clickable glass (`interactive`).
- **No nested frames.** Inside a panel, items are rows separated by 1px hairlines (`RowList`), never bordered boxes. Only the primary action row is filled (bronze).
- Smoked glass is the costliest material: at most one or two per screen; everything else is mineral, plain rows or photography.

## Typography

**Display Font:** Prata (with Georgia, serif)
**Body Font:** Albert Sans (with system-ui, sans-serif)

**Character:** Prata carries the monogram's high contrast and wedge terminals into every title; Albert Sans echoes the calm wide capitals of CHAUDREL and stays legible at small sizes.

### Hierarchy
- **Display** (400, clamp(2.75rem, 7.4vw, 6rem), 1.0): rare, reserved for a single statement.
- **Headline** (400, clamp(2.375rem, 5.2vw, 4.25rem), 1.04): page H1, home headline, closing call.
- **Title** (400, clamp(1.875rem, 3.7vw, 3.125rem), 1.08): section H2.
- **Subtitle** (Albert Sans 600, clamp(1.1875rem, 1.6vw, 1.375rem), 1.3): H3 under serif titles.
- **Lead / Body** (400, 1.0625–1.25rem / 1.0625rem, 1.6 / 1.7): max 66ch.
- **Numeral** (Prata 400, 3.25rem, ink/cream at 20%): step numbers on the stairs; numbers only where the sequence matters.
- **Menu / Name** (Prata 400, 2rem / 1.75rem / 1.25rem): mobile menu links, project, step, founder and service names.
- **Control** (Albert Sans 500, 15px): button and action labels, sentence case. **Nav** 14px.
- **Label** (500, 0.6875rem, 0.24em, uppercase): breadcrumbs, meta, card markers. Never above a heading.

### Named Rules
**The Two Voices Rule.** Serif titles, sans everything else; hierarchy comes from the contrast between the two, never from bold serif (Prata has one weight).

## Layout

One page container (max 1320px, 20/32/48px gutters). Three vertical intervals only: `section`, `block`, `group`. Every body section sits on the same page ground and is built the same way: a Prata title alone (no sentence under it, no eyebrow, no breadcrumb), then the glass card. Photos stay outside the card, large. Inner pages open on a compact deep hero carrying the title only, and every page ends on the same glass call-to-action band. Mobile: one column, a glass action bar fixed at the bottom (quote + contact), hidden while a page call-to-action is on screen. The navigation is always visible.

## Elevation & Depth

Hybrid: tinted soft shadows on cream, glass on night and photos.

### Shadow Vocabulary
- **Soft** (`0 1px 2px rgb(8 6 4 / .2), 0 12px 30px -16px rgb(8 6 4 / .55)`): buttons, resting cards.
- **Lift** (`0 2px 4px rgb(8 6 4 / .25), 0 30px 60px -28px rgb(8 6 4 / .7)`): hover, open panels, project cards.
- **Glass dark** (`inset 0 1px 0 rgb(255 255 255 / .2), 0 30px 60px -32px rgb(0 0 0 / .6)` + `backdrop-filter: blur(16px) saturate(160%)`): navigation, hero card, call-to-action card, mobile bar.
- **Glass light** (`inset 0 1px 0 rgb(255 255 255 / .06), 0 26px 54px -30px rgb(8 6 4 / .6)` at the dark root): the glass card (`Panel`) in every section, the links page, the contact dialog. In-page cards drop `backdrop-filter`: only a soft gradient sits behind them, so blur would cost scrolling for nothing.

### Named Rules
**The Window Rule.** Real blur only where something shows through (navigation, hero card, dialog). Without `backdrop-filter` support it falls back to a near-opaque surface.

## Shapes

Controls are pills; images and panels 24px; glass cards and windows 28–32px; fields 18px. The door trapezoid (from the logo, `M0 38 L67 0 L67 165 L0 142`) is the only ornamental shape: fact markers, the page-hero door, the logo.

## Components

### Buttons
- **Shape:** pill, heights 40 / 48 / 56px.
- **Primary:** Door Bronze fill, Warm Ink label 15px medium, sentence case, optional arrow chip.
- **Hover / Active:** Bronze Hover + Lift shadow; press scales to 0.97.
- **Outline light / dark:** 1px cream or ink border at 25/20%, fill at 8/4% on hover.

### Navigation
Deep-tinted glass pill fixed at the top and always visible: logo (monogram + CHAUDREL) left, links centred, contact icon + primary button right. A glass pill slides between links (`layoutId`), a bronze dot marks the current page. Mobile: full-height glass sheet, Prata links, staggered entrance. Page changes cross-fade with native View Transitions; the navigation is excluded and stays still.

### Panel, rows and page header (LOT 2)
- `Panel` (`src/components/ui/index.jsx`): `variant` (`smoke` | `mineral` | `photo`), `selected`, `interactive`, `pad`, `radius`.
- `Row` (`src/components/layout/ContactList.jsx`): round chip (stone at rest, bronze on hover), label, optional hint, chevron when it links; no border, no background, hover tint 5 %; `primary` = filled bronze action. `RowList` draws the hairlines.
- `PageHeader`: compact slate field (content starts at 210–252 px on a 1440×900 screen, 179–326 px on 375×812), breadcrumb and title left (Prata, max 2.6rem), short lead right on desktop, smaller door motif, 1px bottom edge. `--header-gap` sets the space to the content.
- Block under the Hero (`FactsBand.jsx`): one smoked-glass panel; left, the company in one descriptive sentence (H2), what sets it apart, two ways to start (`Décrire mon projet`, `Nous contacter`), Matteo as the named contact; right, the six trades as direct links separated by hairlines.

### Door hero (signature)
The cream monogram on deep with its bronze door, then the headline "Du premier plan à la dernière clé." and the contact pill. One screen of scroll: a deep mask pierced by the door scales up by `transform` around the door, the bronze panel fades to reveal the photo through it, the mask fades out and a glass card brings the offer. Web Animations driven by the native `ViewTimeline` (no JS per frame); passive-scroll fallback. Reduced motion shows the final state directly.

### Project grid
Editorial grid on two unequal columns (7/5, then 5/7, offset by 6rem), large photos with 24px radius, type label and Prata title underneath, round arrow button. The photo is revealed once by a sliding veil and scales to 1.04 on hover; nothing moves on scroll. A last project alone on its row spans the full width.

### Facts
Replaced in LOT 2 by the block under the Hero (see Panel, rows and page header).

### Stairs (four steps)
Four glass cards rising like a staircase (14 → 23rem), bronze nosing on top, bronze chip and a large faint numeral; the last step tinted bronze and carrying the key. Steps rise one after the other on entry; on phones they stack with an increasing indent.

### Map
Belgium on the glass card, provinces grouped by region as rows beside it. On entry the provinces light up one by one from Brussels (CSS, once), then the head-office pin appears; hovering or focusing a province row lights it on the map.

### Call-to-action band (end of every page)
One glass card: "Parlons de votre projet." on the left, "Demander un devis gratuit" (bronze) and "Nous appeler" (opens the contact dialog) on the right, a soft bronze glow behind. Same title and actions on every page.

### Icons
Chaudrel's own set (`src/components/ui/Icons.jsx`, plus `BrandIcons.jsx`): 24px grid, 1.6 stroke, round caps; the logo's door trapezoid is the door of every building. No icon library.

### Before / after
Two photos of the same viewpoint; the after image is clipped from the left at the handle, a cream rule with a bronze door knob. Drag (pointer capture), arrow keys, Home/End; one hint nudge on first view. Shown only for a real pair.

### Fields
Shell background, 1px ink 12% border, 18px radius; focus: bronze border + 3px bronze ring at 18%.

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
- **Don't** put a stock photo where a job is expected, or show any number, review or delay Chaudrel has not validated (`PENDING` in `src/data/site.js`).

## Additions from the redesign (PR #8), in this language

Structural work from PR #8 kept and redrawn with the pieces above. Use these before writing anything new.

- **Page hero** (`PageHeader`): the PR #7 deep hero (radial bronze halo, door trapezoid on the right) plus a
  breadcrumb, an optional lead, actions and an aside. Every inner page opens with it.
- **Closing band**: `CTASection` is rendered by the footer on every page except `/devis`, `/contact`, `/liens`.
  Pages never add their own.
- **Six trades** (`/services`): `HouseExplorer` and the trade list on one glass card, the selected trade's sheet
  on a second card (`#trade-panel`, `aria-live`), then the six PR #7 trade cards. Hash links (`/services#toiture`)
  open a trade.
- **Trade page** (`/services/:slug`): PR #7 layout (trade tab bar, photo | 3D card, sticky value card with the
  quote button, item groups with check icons) plus the approach cards, related jobs (`ProjectCarousel`) and the
  trade's questions (`FaqAccordion`). Missing photo: `PhotoSlot`.
- **Portfolio**: filter by trade (`?metier=`) in the PR #7 dot-underline style; one glass card per job (photo | 3D,
  caption, works as chips). Job page: photo | 3D, story + facts card, works card with the quote button, confirmed
  details only (nothing empty is published), gallery with lightbox (`dialog.lightbox`), before/after only for a
  real pair, `SiblingBar` at the bottom.
- **Method, About, Contact, FAQ, Advice, Article, Legal, 404, Links**: glass cards and rows only; numbers in faint
  Prata only where the sequence matters (method, approach, project stages).
- **Quote** (`/devis`): one glass card with the PR #7 round stepper, icon tiles (`Chip`) for the type of works,
  bordered pills, fields with tracked labels, the summary as bordered sub-cards; two aside cards (request summary,
  reassurance + direct lines). Logic unchanged: e-mail code, editable summary, fallback contacts.
- **Placeholders** (`PhotoSlot`): hatched glass frame "Photo à venir" + subject, hidden by
  `PENDING.showPlaceholders = false`.
- **Pending information**: hours, response delay, roles of Matteo, Lorenzo and Alberto stay hidden until the
  `PENDING` flags in `src/data/site.js` are switched after written confirmation.
