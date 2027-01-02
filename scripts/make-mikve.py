"""התמונות של באנר "מקווה": מצילומי מסך של הגלריה באתר בית צבי (חלון 1100×760), בלי השוליים השחורים ובלי תיקוני צבע.
הרצה: python3 scripts/make-mikve.py <תיקייה עם mikve-36.jpg, mikve-42.jpg...>"""
import sys, glob, re
from PIL import Image
H = {103: 680, 190: 680, 344: 680, 422: 673}  # כל השאר 1024×681
for f in glob.glob(f'{sys.argv[1]}/mikve-*.jpg'):
    n = int(re.search(r'(\d+)\.jpg$', f)[1]); h = H.get(n, 681)
    top = (760 - h + 1) // 2
    Image.open(f).convert('RGB').crop((39, top + 1, 1061, top + h - 1)).save(f'public/images/mikve/scene-{n:03d}.webp', quality=84, method=6)
