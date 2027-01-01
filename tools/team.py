"""Makes the web sizes of the app icons and team photos for Apps, Careers and Life, and of the field behind Marketing.
Run: python tools/team.py"""
import json
from pathlib import Path

from PIL import Image

from photos import OUT, ROOT, SRC, save

FROM = ROOT.parent / 'miczon-design' / 'source' / 'new-pages' / 'd'
TEAM = {  # file, and the part of it to keep: left, top, right, bottom (0 to 1). Most are cut out of finished social media posts.
    'boss': ('1-05', 0, 0, 1, 1), 'boat': ('1-09', .07, 0, 1, 1), 'jump': ('1-08', .12, .1, 1, .84),
    'river': ('1-01', .157, .08, .893, .84), 'forest': ('1-10', .165, .08, .922, .74),
    'cake': ('2-01', .112, .262, .95, .80), 'speech': ('2-05', .435, .03, 1, .66), 'laugh': ('2-05', .435, .03, 1, .375),
    'stairs': ('3-02', .335, .125, 1, .56), 'cinema': ('3-08', .004, .508, .996, .855),
    'summit': ('4-02', 0, .24, .955, .865), 'award': ('5-01', .057, .088, .952, .69),
    'champions': ('6-09', .045, .272, .94, .9), 'prize': ('6-07', .025, .092, .652, .478),
    'mango1': ('../ev/mango1', 0, 0, 1, 1), 'mango7': ('../ev/mango7', 0, 0, 1, 1), 'mango3': ('../ev/mango3', 0, 0, 1, 1),
}

if __name__ == '__main__':
    save(Image.open(SRC / 'wheat.jpg').convert('RGB'), 'wheat')
    for folder in ('ev', 'ic'):
        (ROOT / 'public' / folder).mkdir(exist_ok=True)
    sizes = {}
    for name, (file, *part) in TEAM.items():
        photo = Image.open(next((FROM / 'team2').glob(f'{file}.jp*g'))).convert('RGB')
        photo = photo.crop([round(v * s) for v, s in zip(part, photo.size * 2)])
        widths = sorted({min(w, photo.width) for w in (640, 1200, 2200)})
        sizes[name] = [widths, round(photo.height / photo.width, 4)]
        for w in widths:
            photo.resize((w, round(w * photo.height / photo.width)), Image.LANCZOS).save(ROOT / 'public' / 'ev' / f'{name}-{w}.webp', quality=80 if w < 2000 else 74, method=5)
    (ROOT / 'tools' / 'team.json').write_text(json.dumps(sizes, indent=1) + '\n', encoding='utf-8')
    for icon in (FROM / 'ic').glob('*.png'):
        Image.open(icon).convert('RGBA').resize((296, 296), Image.LANCZOS).save(ROOT / 'public' / 'ic' / f'{icon.stem}.webp', quality=86, method=5)
