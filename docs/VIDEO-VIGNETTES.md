# Vidéo « visite guidée » à partir des vignettes 3D (VIG)

But : 30 à 40 secondes, une maison en argile qui présente chaque métier, à placer sur le site
(accueil ou Nos rénovations) et en version verticale pour les réseaux. Prompts non testés.

## Méthode
1. Dans Grok, une vidéo par vignette : importer l'image VIG, coller le prompt correspondant.
2. Garder le meilleur essai de chaque plan, le nommer avec son code (`V01.mp4`…), me l'envoyer.
3. Montage par Claude (HyperFrames) : plans recoupés à 3,5–4 s, fondus courts, la vignette carrée
   posée sur un fond crème 16:9 (#F3ECE2, même fond que l'image), le nom du métier en Satoshi
   avec un filet or, logo à la fin. Le texte est ajouté au montage, jamais par l'IA.
4. Exports : MP4 H.264 + WebM, image d'attente (poster), muet, en boucle ; version 9:16.
5. Intégration : chargée seulement à l'approche, bouton pause, image fixe si l'utilisateur a
   réduit les animations (D-008, WCAG 2.2.2). Mention IA au pied de page (D-020).

Option : voix off ElevenLabs (déjà connecté). Consomme des crédits : accord du client d'abord.

## Ordre
V00 intro (VIG-07) · V01 terrasse · V02 piscine · V03 façade · V04 cuisine · V05 salle de bains ·
V06 pièces de vie · (V07 toiture si gardée) · V99 fin (VIG-07)

## Prompts (un par vignette, image importée comme première image)

**V00** · Intro · image VIG-07 (maison complète)
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera starts slightly higher and farther away, then slowly descends and pushes in towards the open floors of the clay townhouse. A soft beam of warm light sweeps from the roof down to the ground floor, making the brushed gold roof, staircase and front door glint one after another, from top to bottom. Smooth, slow, premium motion like a high-end architectural film. Soft warm studio light. The video ends with the camera still, the house centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V00-B** · Intro, variante ambitieuse · image VIG-07
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. Start from the empty round plinth: the clay pieces of the townhouse rise gently from the plinth and assemble floor by floor, like a calm stop-motion build, walls first, then floors, then the roof; the brushed gold staircase, roof and front door arrive last and settle into place with a soft glint. The camera slowly orbits a few degrees to the right. Smooth, slow, premium motion. The video ends on the complete house exactly as in the input image, centred and still. No text, no people, no extra objects, no camera shake.
```

**V01** · Terrasse · image VIG-01
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly orbits about 25 degrees to the right around the clay terrace. The slats of the pergola gently tilt open, and their soft shadows slide across the brushed gold paving slabs; a thin line of warm light glides over the gold slabs. Smooth, slow, premium motion. Soft warm studio light. The video ends with the camera still, the terrace centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V02** · Piscine · image VIG-02
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly orbits about 25 degrees to the left around the clay pool. The glassy water surface ripples gently, soft light reflections dance on the inner walls of the pool, and a glint of warm light runs all around the brushed gold coping. Smooth, slow, premium motion. Soft warm studio light. The video ends with the camera still, the pool centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V03** · Façade · image VIG-03
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly pushes in towards the clay townhouse front. Its windows light up one by one with a warm glow, from the ground floor to the top floor, then the brushed gold front door opens slightly and the gold cornice catches a glint of light. Smooth, slow, premium motion. Soft warm studio light. The video ends with the camera still, the façade centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V04** · Cuisine · image VIG-04
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly orbits about 25 degrees to the right around the clay kitchen. A soft warm light switches on under the hood, a single drop of water falls from the brushed gold tap, and a glint of light runs along the gold worktop edge and handles. Smooth, slow, premium motion. Soft warm studio light. The video ends with the camera still, the kitchen centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V05** · Salle de bains et toilettes · image VIG-05
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly orbits about 25 degrees to the left around the clay bathroom. The freestanding bathtub gently fills with calm, glassy water, a few thin wisps of steam rise, and the brushed gold taps and mirror frame catch a soft glint of light. Smooth, slow, premium motion. Soft warm studio light. The video ends with the camera still, the bathroom centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V06** · Pièces de vie · image VIG-06
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly pushes in towards the clay living room. A soft warm glow flickers in the fireplace, the light from the tall window slowly turns golden, and a band of light travels across the brushed gold herringbone floor, making it shimmer. Smooth, slow, premium motion. Soft warm studio light. The video ends with the camera still, the room centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V07** · Toiture (seulement si le métier reste) · image VIG-08
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly rises and orbits about 25 degrees around the clay roof. A few clay slates settle gently into their final place, then a glint of warm light runs along the brushed gold gutters, ridge and dormer. Smooth, slow, premium motion. Soft warm studio light. The video ends with the camera still, the roof centred on its plinth. No text, no people, no new objects, no morphing, no camera shake.
```

**V99** · Fin · image VIG-07
```
Animate this image. Keep the exact matte cream clay style, colours, round plinth and plain cream background of the input image. The camera slowly pulls back and rises to a calm, centred three-quarter view of the whole clay townhouse, leaving more empty cream space around it. The warm light settles and every brushed gold part glows softly at the same time. Smooth, slow, premium motion. The video ends perfectly still. No text, no people, no new objects, no morphing, no camera shake.
```

## Version en un seul prompt (visite guidée de la rue au jardin)

Ordre : maison complète → façade → pièces de vie → cuisine → salle de bains → terrasse →
piscine → maison complète. Toiture laissée de côté (question ouverte).
Enchaînements : la porte (façade → intérieur), la goutte (cuisine → salle de bains),
la vapeur (salle de bains → terrasse), la caméra qui monte (piscine → maison entière).

```
Create a 30-second premium brand film for Chaudrel Rénovation, a Belgian renovation company, using the clay miniature images I uploaded. It is a guided tour of one house, from the street to the garden, told only with the miniatures, light and camera movement.

Style for the whole film: keep exactly the matte warm cream clay style of my images, the brushed gold details, the round cream plinths and the plain cream background (#F3ECE2), so every shot belongs to one continuous world. Soft warm studio light, slow and smooth camera moves like a high-end architectural film, gentle depth of field. 16:9. No text, no people, no logos, no new objects, no morphing of the miniatures, no camera shake.

Recurring motif: a glint of warm gold light travels across the gold parts in every shot, and each transition follows a movement or passes through a soft wash of warm light into the next shot.

Shot list:
1. (0–4 s) The whole house cut open like a doll's house. The camera descends slowly onto it; a beam of warm light sweeps from the roof to the ground floor, making the gold roof, staircase and front door glint one after another.
2. (4–8 s) The townhouse façade. The windows light up one by one from the ground floor to the top; the gold front door swings open and the camera pushes through the doorway into a soft wash of warm light.
3. (8–12 s) The living room emerges from the light. The fireplace glows and flickers; a band of light travels across the gold herringbone floor; the camera glides sideways.
4. (12–16 s) The kitchen. The light under the hood switches on; a single drop of water falls from the gold tap, and the camera follows the drop down.
5. (16–20 s) The bathroom. The drop lands in the freestanding bathtub, which fills with calm glassy water; thin wisps of steam rise and drift across the frame.
6. (20–24 s) The garden terrace appears through the steam. The pergola slats tilt open and their shadows slide across the gold paving; the camera glides forward past the terrace.
7. (24–27 s) The pool. The water ripples gently, light reflections dance, a glint runs all around the gold coping; the camera starts to rise.
8. (27–30 s) The camera keeps rising and pulls back to the whole house on its plinth; every gold part glows softly at the same time; the final frame is perfectly still and centred, with calm empty cream space around it.

Sound: calm minimal ambient music with soft natural sounds (a door, a crackling fire, a water drop, rippling water), no voice.
```
