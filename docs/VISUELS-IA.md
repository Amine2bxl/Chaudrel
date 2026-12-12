# Visuels IA — consignes Grok et Gemini

Ce document produit les images d'ambiance du site : intérieurs, matières, ambiances de chantier.
Chaque emplacement est déclaré dans `src/data/visuals.js` (champ `prompt` = l'identifiant ci-dessous).
Bibliothèque plus large (matières, mises en scène, intérieurs, chantier, plans en gris, fonds) : `docs/PROMPTS-VISUELS.md`.

## 1. La règle (décision D-020)

- Une image générée est une **ambiance**, jamais une réalisation Chaudrel. Elle n'apparaît ni dans
  Réalisations, ni sur une page chantier, ni dans un avant/après, et n'est jamais légendée comme un
  chantier.
- Aucun logo, aucune marque, aucun texte lisible, aucune plaque de rue, aucun visage reconnaissable.
- Aucune image ne reproduit un bâtiment réel identifiable ni le travail d'un autre (pas d'image de
  référence tirée d'un site ou d'Instagram comme base à copier).
- Quand la première image générée est en ligne : ajouter une ligne au pied de page,
  « Certaines images d'ambiance sont générées par IA. » (transparence ; à faire valider, non vérifié
  juridiquement).

## 2. La direction (commune à toutes les images)

- Palette : crème, sable, beige clair, beige foncé (taupe), touches de laiton et de bronze. Pas de
  blanc pur, pas de gris froid, pas de couleur vive.
- Lumière : fin d'après-midi, rasante, douce, chaude (2 700 à 3 500 K) ; ombres longues et
  veloutées. Jamais de flash, jamais d'HDR.
- Cadrage : **symétrique**, perspective centrale, verticales droites (photo d'architecture,
  objectif décentrable), sujet au centre. Le centre doit rester calme : le titre du site s'y pose.
- Rendu : photo argentique moyen format, grain fin, légère imperfection (poussière, usure, joints
  irréguliers). Ultra réaliste, pas « image de synthèse ».
- Contexte : Bruxelles et la Belgique — maisons de maître, brique rouge-brun, pierre bleue,
  parquet de chêne, plafonnage, moulures.

Méthode : générer d'abord **M1**, puis joindre cette image à chaque nouvelle demande avec la phrase
« Use the attached image as the style and colour reference only. » Les images restent ainsi de la
même famille.

## 3. Emplacements

| ID | Où | Fichier à livrer | Format | Taille minimale |
|---|---|---|---|---|
| A1 | Accueil, ouverture plein écran | `hero.webp` | 16:9 | 2400 × 1350 |
| A2 | Accueil, grande bande d'intérieur | `interieur.webp` | 16:9 | 2400 × 1350 |
| M1 à M6 | Planche « Les matières de nos métiers » | `matiere-<nom>.webp` | 1:1 | 1600 × 1600 |
| P1 à P5 | Ouverture des pages Services, Méthode, À propos, FAQ, Devis | `page-<nom>.webp` | 2:1 | 2400 × 1200 |
| X1 | Facultatif : coupe de maison (méthode ou accueil) | `coupe.webp` | 16:9 | 2400 × 1350 |

Formats : PNG ou JPG de la meilleure qualité disponible ; je recadre et compresse. Si l'outil ajoute
un filigrane visible, il faut une marge de 5 % sur les bords pour pouvoir le recadrer.

## 4. Consignes (à coller telles quelles, en anglais : les deux outils y répondent mieux)

Si l'outil propose un choix de format, choisir celui du tableau ; sinon la consigne l'indique.

### A1 — Ouverture de l'accueil (intérieur contemporain sombre et chaud)

```
Ultra-realistic architectural interior photograph, 16:9. A double-height living room in a
renovated 19th-century Brussels townhouse at dusk. Perfectly symmetrical one-point perspective
facing two tall arched windows; deep blue dusk outside. Walls in dark warm taupe lime plaster,
original cornices restored, smoked oak herringbone floor, a low bouclé sofa in cream, a travertine
coffee table, two brass wall lights glowing warm. The centre of the frame is calm and slightly
darker (a title will sit there). Soft warm lamplight, long shadows, no harsh highlights. Shot on a
medium-format camera, 35mm equivalent, tilt-shift corrected verticals, fine film grain, subtle
imperfections. No people, no text, no logos, no brand names.
```

### A2 — Bande d'intérieur (accueil)

```
Ultra-realistic architectural interior photograph, 16:9. A renovated kitchen and dining room in a
Brussels maison de maître, late-afternoon raking sunlight. Symmetrical frontal view: a long island
in honed Belgian bluestone, cabinetry in warm greige, brushed brass tap, smoked oak floor, smooth
warm-white plastered walls, a pair of glazed steel doors at the back opening onto a small green
courtyard. Palette of cream, sand, taupe and brass. Medium-format, 35mm equivalent, straight
verticals, fine grain. No people, no text, no logos.
```

### M1 à M6 — Matières (planche de l'accueil)

Les six sont cadrées pareil : vue de dessus, la matière remplit tout le carré, lumière rasante venant
du coin supérieur gauche.

```
M1 — Ultra-realistic macro photograph, square 1:1, top-down. Smoked oak herringbone parquet,
oiled matte finish, visible grain and tiny gaps between blades, warm raking late-afternoon light
from the top-left corner, soft long shadows. The material fills the entire frame. Medium-format,
fine grain. No objects, no text.
```
```
M2 — Ultra-realistic macro photograph, square 1:1, frontal. Belgian red-brown facing brick wall,
hand-moulded bricks with slight colour variation, recessed lime mortar joints in warm sand, warm
raking light from the top-left, soft shadows in every joint. The wall fills the entire frame.
Medium-format, fine grain. No objects, no text.
```
```
M3 — Ultra-realistic macro photograph, square 1:1, top-down. Natural slate roof tiles, overlapping
rows, dark charcoal with faint warm reflections, split texture visible, warm low sun from the
top-left. The slates fill the entire frame. Medium-format, fine grain. No sky, no objects, no text.
```
```
M4 — Ultra-realistic macro photograph, square 1:1, frontal. Mineral exterior render (crépi) in a
warm off-white sand tone, fine scratched texture, warm grazing light from the top-left revealing
the relief. The surface fills the entire frame. Medium-format, fine grain. No objects, no text.
```
```
M5 — Ultra-realistic macro photograph, square 1:1, frontal. Freshly trowelled gypsum plaster wall,
warm white with faint cream clouds and soft trowel marks, very gentle grazing light from the
top-left. The wall fills the entire frame. Medium-format, fine grain. No objects, no text.
```
```
M6 — Ultra-realistic macro photograph, square 1:1, top-down. Belgian bluestone (pierre bleue)
paving slabs, bush-hammered finish, small fossil marks, narrow joints, cool grey warmed by low
golden sun from the top-left. The stone fills the entire frame. Medium-format, fine grain. No
objects, no text.
```

### P1 à P5 — Ouvertures des pages

Format 2:1, sujet au centre, moitié haute calme et plus sombre (le menu et le titre s'y posent).

```
P1 (Services) — Ultra-realistic photograph, 2:1. Interior of a Brussels townhouse room during
renovation: bare freshly plastered walls drying in patches of cream and sand, a wooden trestle and
a folded drop cloth, a tall window at the centre letting in warm late-afternoon light, dust
floating in the beam. Perfectly symmetrical, straight verticals. Calm, quiet, orderly. No people,
no tools brand, no text, no logos.
```
```
P2 (Méthode) — Ultra-realistic top-down photograph, 2:1. On a pale oak table: a printed
architectural floor plan, a brass measuring tape, a pencil, and small material samples (smoked oak
parquet, red-brown brick, bluestone, plaster) arranged symmetrically. Warm raking light from the
left, soft shadows. No readable text on the plan, no logos.
```
```
P3 (À propos) — Ultra-realistic architectural photograph, 2:1. A quiet Brussels street of
19th-century brick townhouses at golden hour, one-point perspective down the middle of the street,
symmetrical façades on both sides, warm light on the brick, cream sky. No people, no cars in the
foreground, no readable signs, no house numbers.
```
```
P4 (FAQ) — Ultra-realistic architectural photograph, 2:1. The entrance hall of a renovated
maison de maître: Belgian bluestone and cream marble checkerboard floor, a tall oak front door at
the centre with a brass handle, restored cornices, warm-white plastered walls, soft late-afternoon
light from a fanlight above the door. Perfectly symmetrical. No people, no text.
```
```
P5 (Devis) — Ultra-realistic top-down photograph, 2:1. A renovation material board laid on cream
linen: samples of smoked oak, warm grey lime plaster, bronze-tinted glass, Belgian bluestone, a
brass strip, a swatch of cream bouclé fabric and a piece of dark walnut, arranged in a balanced,
symmetrical composition with generous space between them. Warm raking light from the top-left,
soft shadows. No text, no labels, no logos.
```

### X1 — Coupe de maison (facultatif, l'image « impossible sans IA »)

```
Ultra-realistic photographic cutaway of a Brussels brick townhouse, 16:9, frontal and perfectly
symmetrical, as if the building had been sliced vertically: from the slate roof and its insulation
down through renovated rooms (plastered walls, oak herringbone floors, brass lights glowing warm)
to the bluestone threshold. Late-afternoon light, cream background. Photographic materials, not an
illustration. No people, no text, no labels, no logos.
```

## 5. Intégration

1. M'envoyer les images dans la conversation avec leur identifiant (A1, M3…), ou les déposer dans
   un dossier `visuels-bruts/` sur la branche.
2. Je recadre, compresse en WebP, crée les tailles téléphone / tablette / écran, renseigne
   `src/data/visuals.js` et vérifie le rendu à 1440 et 390 px.
3. Textures provisoires de la planche : Poly Haven (licence CC0, sans attribution) —
   herringbone_parquet, brick_wall_10, roof_slates_03, white_stucco, white_plaster_02, granite_tile.
   L'ouverture de l'accueil reste la photo d'archive actuelle tant que A1 n'existe pas.
