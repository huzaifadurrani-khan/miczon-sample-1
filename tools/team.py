"""Makes the web sizes of the app icons and team photos for Apps, Careers and Life, and of the field behind Marketing.
Run: python tools/team.py"""
from pathlib import Path

from PIL import Image

from photos import OUT, ROOT, SRC, save

FROM = ROOT.parent / 'miczon-design' / 'source' / 'new-pages' / 'd'
TEAM = ['trip9', 'trip8', 'trip6', 'trip3', 'mango4', 'mango1', 'mango7', 'mango3', 'lunch6', 'lunch4', 'lunch1', 'flag1', 'goog2', 'goog1']

if __name__ == '__main__':
    save(Image.open(SRC / 'wheat.jpg').convert('RGB'), 'wheat')
    for folder in ('ev', 'ic'):
        (ROOT / 'public' / folder).mkdir(exist_ok=True)
    for name in TEAM:
        photo = Image.open(next((FROM / 'ev').glob(f'{name}.*'))).convert('RGB')
        if name == 'goog1':  # a caption is cut in half at the bottom left
            photo = photo.crop((60, 0, 1024, 723))
        for w in (560, 1024):
            photo.resize((w, round(w * .75)), Image.LANCZOS).save(ROOT / 'public' / 'ev' / f'{name}-{w}.webp', quality=80, method=5)
    for icon in (FROM / 'ic').glob('*.png'):
        Image.open(icon).convert('RGBA').resize((296, 296), Image.LANCZOS).save(ROOT / 'public' / 'ic' / f'{icon.stem}.webp', quality=86, method=5)
