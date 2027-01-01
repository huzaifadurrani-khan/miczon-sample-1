"""Makes the web sizes of every photo, and cuts the red kite out of its sky so it can move.
Run: python tools/photos.py"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / 'miczon-design' / 'photos'
OUT = ROOT / 'public' / 'p'
NAMES = ['hands', 'grass', 'k2', 'k3', 'shore', 'walker', 'hill', 'cloth', 'spool', 'hill2']
WIDTHS = [800, 1500, 2400]


def save(photo, name):
    for w in WIDTHS:
        small = photo.resize((w, round(photo.height * w / photo.width)), Image.LANCZOS)
        small.save(OUT / f'{name}-{w}.webp', quality=78 if w < 2400 else 72, method=5)


def blurred(grey, r):
    return np.asarray(Image.fromarray(grey.clip(0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float)


def cut_kite():
    photo = np.asarray(Image.open(SRC / 'kite.jpg').convert('RGB').resize((2400, 1600), Image.LANCZOS)).astype(float)
    # the cloth is red and the sky is not
    alpha = np.clip((photo[..., 0] - (photo[..., 1] + photo[..., 2]) / 2 - 14) / 26, 0, 1)
    vote = np.asarray(Image.fromarray((alpha * 255).astype('uint8')).filter(ImageFilter.BoxBlur(9))) / 255
    alpha *= vote > .05
    # the thin ends of the tails and the bridle are nearly black, so find them by darkness
    light = photo.mean(-1)
    dark = np.clip((blurred(light, 14) - light - 9) / 22, 0, 1)
    tips = np.zeros_like(alpha)
    tips[1030:1130, 62:250] = dark[1030:1130, 62:250]
    alpha = np.maximum(alpha, tips)
    gone = alpha.copy()
    gone[640:780, 1540:1960] = np.maximum(gone[640:780, 1540:1960], dark[640:780, 1540:1960] * 2 + (blurred(light, 8) - light > 3)[640:780, 1540:1960])
    hole = Image.fromarray(((gone > .03) * 255).astype('uint8')).filter(ImageFilter.MaxFilter(15))
    known = 1 - np.asarray(hole) / 255
    # fill the hole in the sky from its edges inwards
    fill, done = np.zeros_like(photo), np.zeros_like(known)
    for r in (4, 9, 20, 45, 90):
        weight = blurred(known * 255, r) / 255
        guess = np.stack([blurred(photo[..., c] * known, r) for c in range(3)], -1) / np.maximum(weight, .004)[..., None]
        part = np.clip(weight * 3, 0, 1) * (1 - done)
        fill += guess * part[..., None]
        done += part
    fill = np.stack([blurred(fill[..., c] / np.maximum(done, .01), 6) for c in range(3)], -1)
    grain = np.random.default_rng(2).normal(0, 1.6, known.shape)[..., None]
    soft = np.asarray(hole.filter(ImageFilter.GaussianBlur(5)))[..., None] / 255
    sky = np.where(known[..., None] < .5, fill + grain, photo * (1 - soft) + (fill + grain) * soft)
    save(Image.fromarray(sky.clip(0, 255).astype('uint8')), 'sky')
    cloth = (photo - fill * (1 - alpha[..., None])) / np.maximum(alpha, .001)[..., None]
    kite = Image.fromarray(np.dstack([cloth.clip(0, 255), alpha * 255]).astype('uint8'), 'RGBA').crop((60, 570, 1650, 1200))
    for w in (800, 1590):
        kite.resize((w, round(630 * w / 1590)), Image.LANCZOS).save(OUT / f'kite-{w}.webp', quality=84, alpha_quality=92, method=5)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for n in NAMES:
        save(Image.open(SRC / f'{n}.jpg').convert('RGB'), n)
    save(Image.open(SRC / 'kite.jpg').convert('RGB'), 'kitephoto')
    cut_kite()
