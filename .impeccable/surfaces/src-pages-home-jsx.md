---
version: 1
slug: "src-pages-home-jsx"
primary_target: "src/pages/Home.jsx"
related_targets: ["src/components/sections/Hero.jsx","src/components/layout/Navbar.jsx","src/components/layout/Footer.jsx"]
---

# Home (/) — surface brief

Scope: home page, and the shared chrome (desktop nav, mobile tab bar, full-screen menu, contact sheet, footer) every route inherits. Mode: Persuade.
Audience: owners planning a whole-home renovation in Brussels and Belgium, comparing a few contractors. Action: « Parler de votre projet » (/devis); secondary: call Alberto or Matteo, WhatsApp.
Proof: real job photos (envelope work: frames, doors, facades, roofs), founded 2009, two founders and one contact, free detailed quote, reply within 48 h. AI ambience images are never captioned as jobs (D-033). Nothing invented.
Constraints: client brief pinned in docs/PROMPT-REFONTE.md (palette, type, radii, nav, motion, structure). Performance first: CSS/WAAPI on transform and opacity only, nothing running at rest.

## Direction contract

THESIS: From the first plan to the last key: a renovation shown as a finished room with its first drawing laid on it. Refuses the category default of a full-bleed house photo under a headline and three buttons, and the dark-luxury contractor page.

OWN-WORLD: Ivory #F4EFE8 page with a faint static plaster grain, card #FBF8F3, linen #EAE2D6, greige #CFC6BB hairlines; warm black #1F1A17 text and primary button; charcoal #2B2623 for the method and the footer; bronze #AE8A56 the only accent. Prata titles with the accent word in bronze, Albert Sans text, tracked small caps for places and categories. Photos always inside 12 px rounded frames with a page margin; pills for buttons and filters; arrows in 36 px outline circles.

STORY: In ten seconds the owner sees a finished room and the drawing it started from, reads who does the work and since when, then sees real jobs; believes it through the facts band, the jobs and the two founders; acts with the single « Parler de votre projet ».

FIRST VIEWPORT: Transparent nav over ivory. Left: H1 with the tracked line « RÉNOVATION COMPLÈTE · BRUXELLES ET BELGIQUE » above « Du premier plan à la dernière clé. » (« dernière clé » in bronze) at display size; right of it, one line of text, the black pill CTA with « Devis gratuit · réponse sous 48 h », and a link to the jobs. Below, the 20 px frame spans the content width to the fold; its bottom edge follows a soft plaster curve; a small ivory-edged plan card sits on the photo's lower right. Mobile: text first, frame 4:5 below, plan card overlapping.

FORM: pinned brief, editorial frame with plan inset; seed: none (pinned) — « Grande photo de chantier fini, avec l'encart d'un vrai plan », « le bord bas du cadre d'ouverture suit une courbe douce, comme un enduit ». Signature interaction: on load the frame opens from a slight inset (clip-path) and the plan card settles onto the photo; nothing else performs.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
