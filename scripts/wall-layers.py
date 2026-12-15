"""
Découpe les rendus Blender du mur en couches (scripts/blender/wall.py, mode
`final`) en images WebP détourées, et écrit leur géométrie pour la page.

  python3 scripts/wall-layers.py <dossier des rendus PNG>

Sortie :
  public/photos/mur-3d-<couche>.webp  (une image par couche, plus l'ombre)
  src/data/wall-3d.json               (cadre commun, position de chaque
                                       couche en %, contour cliquable en SVG)

Toutes les couches partagent la même caméra : on les recadre sur leur boîte
commune, puis chacune sur sa propre boîte, dont on garde la position en % du
cadre commun. Le contour sert de zone de survol fixe (pas de tremblement
quand la couche se soulève).
"""
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

LAYERS = ['platre', 'maconnerie', 'isolation', 'brique', 'chassis']
ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1])
OUT_IMG = ROOT / 'public' / 'photos'
OUT_JSON = ROOT / 'src' / 'data' / 'wall-3d.json'
PAD = 0.05  # marge autour des couches, en part de la largeur du cadre


def bbox(alpha, threshold):
    ys, xs = np.nonzero(alpha > threshold)
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def main():
    images = {n: Image.open(SRC / f'layer-{n}.png').convert('RGBA') for n in LAYERS}
    shadow = Image.open(SRC / 'layer-shadow.png').convert('RGBA')

    # Cadre = couches + marge ; l'ombre, très étalée, est coupée au cadre.
    boxes = [bbox(np.array(im)[..., 3], 4) for im in images.values()]
    pad = round((max(b[2] for b in boxes) - min(b[0] for b in boxes)) * PAD)
    x0 = max(min(b[0] for b in boxes) - pad, 0)
    y0 = max(min(b[1] for b in boxes) - pad, 0)
    x1 = min(max(b[2] for b in boxes) + pad, shadow.width)
    y1 = min(max(b[3] for b in boxes) + pad, shadow.height)
    W, H = x1 - x0, y1 - y0

    # Ombre : fondue vers les bords du cadre (pas d'arête nette), demi-résolution
    # (elle est floue de toute façon).
    a = np.array(shadow)[..., 3].astype(np.float32)
    yy, xx = np.mgrid[0:shadow.height, 0:shadow.width]
    edge = np.minimum.reduce([xx - x0, x1 - 1 - xx, yy - y0, y1 - 1 - yy]).clip(0, None)
    a *= np.clip(edge / (pad * 1.6), 0, 1)
    shadow.putalpha(Image.fromarray(a.astype(np.uint8)))

    data = {'w': W, 'h': H, 'layers': {}}

    def export(name, im, threshold, with_path, scale=1):
        crop = im.crop((x0, y0, x1, y1))
        a = np.array(crop)[..., 3]
        bx0, by0, bx1, by1 = bbox(a, threshold)
        piece = crop.crop((bx0, by0, bx1, by1))
        if scale != 1:
            piece = piece.resize((round(piece.width * scale), round(piece.height * scale)), Image.LANCZOS)
        piece.save(OUT_IMG / f'mur-3d-{name}.webp', 'WEBP', quality=82 if scale == 1 else 70, method=6)
        entry = {
            'src': f'/photos/mur-3d-{name}.webp',
            'w': piece.width,
            'h': piece.height,
            'x': round(bx0 / W * 100, 3),
            'y': round(by0 / H * 100, 3),
            'width': round((bx1 - bx0) / W * 100, 3),
        }
        if with_path:
            mask = (a > 96).astype(np.uint8) * 255
            contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            parts = []
            for c in contours:
                if cv2.contourArea(c) < 400:
                    continue
                c = cv2.approxPolyDP(c, 1.5, True).reshape(-1, 2)
                parts.append('M' + 'L'.join(f'{x},{y}' for x, y in c) + 'Z')
            entry['path'] = ''.join(parts)
        return entry

    for n, im in images.items():
        data['layers'][n] = export(n, im, 4, True)
    data['shadow'] = export('ombre', shadow, 6, False, 0.5)

    OUT_JSON.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
    print(f'cadre {W}x{H}')
    for n, e in data['layers'].items():
        print(n, e['w'], e['h'], e['x'], e['y'], len(e['path']))


if __name__ == '__main__':
    main()
