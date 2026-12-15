"""
Turn the material turntable renders (scripts/blender/materials.py, mode
`final`) into one WebP sprite strip per material, plus its rest frame.

  python3 scripts/material-sprites.py scripts/blender/out-mat

Output:
  public/photos/mat3d/<id>.webp       all frames side by side
  public/photos/mat3d/<id>-rest.webp  the rest frame alone (loads first)
  src/data/materials-3d.json          frame count, rest index, frame size

Every sample shares one camera, so every frame is cut with the same square
crop: sizes stay comparable from one card to the next. The soft shadow is
faded out near the crop edge so it never ends on a hard line.
"""
import glob
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1])
OUT = ROOT / 'public' / 'photos' / 'mat3d'
OUT_JSON = ROOT / 'src' / 'data' / 'materials-3d.json'
SIZE = 480  # frame side, px
REST = 4  # FRAMES[REST] in materials.py
PAD = 0.04  # margin around the union of objects, share of the crop side
FADE = 0.08  # shadow fade band at the crop edge, share of the crop side
IDS = {'terrasse_bois': 'terrasse-bois'}  # render name -> materials.js id


def frames_of(name):
    files = sorted(glob.glob(str(SRC / f'{name}-*.png')), key=lambda f: int(f.rsplit('-', 1)[1][:-4]))
    return [Image.open(f).convert('RGBA') for f in files]


def main():
    names = sorted({Path(f).name.rsplit('-', 1)[0] for f in glob.glob(str(SRC / '*-[0-9]*.png'))})
    sets = {n: frames_of(n) for n in names}
    counts = {len(v) for v in sets.values()}
    assert len(counts) == 1, f'frame counts differ: {counts}'
    count = counts.pop()

    # union of the objects themselves (opaque pixels), not of their shadows
    x0 = y0 = 10**6
    x1 = y1 = 0
    for frames in sets.values():
        for im in frames:
            ys, xs = np.nonzero(np.asarray(im)[:, :, 3] > 200)
            x0, y0, x1, y1 = min(x0, xs.min()), min(y0, ys.min()), max(x1, xs.max() + 1), max(y1, ys.max() + 1)
    w, h = im.size
    side = int(max(x1 - x0, y1 - y0) * (1 + 2 * PAD))
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    box = (cx - side // 2, cy - side // 2, cx - side // 2 + side, cy - side // 2 + side)
    assert box[0] >= 0 and box[1] >= 0 and box[2] <= w and box[3] <= h, f'crop {box} leaves the {w}x{h} render'

    ramp = np.clip(np.minimum.reduce(np.meshgrid(*[np.minimum(np.arange(SIZE), SIZE - 1 - np.arange(SIZE))] * 2))
                   / (FADE * SIZE), 0, 1)
    OUT.mkdir(parents=True, exist_ok=True)
    for name, frames in sets.items():
        mid = IDS.get(name, name)
        cells = []
        for im in frames:
            cell = im.crop(box).resize((SIZE, SIZE), Image.LANCZOS)
            a = np.asarray(cell).copy()
            # fade only what is not the object (shadow alpha stays < 200)
            soft = a[:, :, 3] < 200
            a[:, :, 3] = np.where(soft, (a[:, :, 3] * ramp).astype(np.uint8), a[:, :, 3])
            cells.append(Image.fromarray(a))
        strip = Image.new('RGBA', (SIZE * count, SIZE))
        for i, c in enumerate(cells):
            strip.paste(c, (i * SIZE, 0))
        strip.save(OUT / f'{mid}.webp', quality=74, method=6)
        cells[REST].save(OUT / f'{mid}-rest.webp', quality=80, method=6)

    OUT_JSON.write_text(json.dumps({'frames': count, 'rest': REST, 'size': SIZE}) + '\n')
    print('crop', box, 'side', side, '->', SIZE, 'frames', count, 'materials', len(sets))


if __name__ == '__main__':
    main()
