#!/usr/bin/env python3
"""תמונות לדפי אולפני גיטר מתוך הפליירים והקולאז'ים של קובי (29.12.2026).
שימוש: python3 scripts/make-studio-flyers.py <hero.jpg> <boutique.jpg> <collage3.jpg> <mobile1.jpg> <mobile2.jpg> <mobile3.jpg>
כל תמונה נחתכת בדיוק לפי המסגרת שלה בפלייר, בלי לחתוך את התמונה עצמה.
יוצר: public/images/studio-flyers/*.webp ו-src/data/studioCollage.json"""
import json, sys
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/images/studio-flyers'; OUT.mkdir(parents=True, exist_ok=True)
hero, boutique, collage, *mobile = [Image.open(p).convert('RGB') for p in sys.argv[1:7]]
def save(im, box, name, inset=2):
    x0, y0, x1, y1 = box
    c = im.crop((x0 + inset, y0 + inset, x1 - inset, y1 - inset))
    c.save(OUT / f'{name}.webp', quality=84, method=6)
    return c.size
rows = [(231, 435), (441, 645), (652, 856)]
save(hero, (15, 231, 432, 856), 'hero-drums')
save(hero, (752, 231, 1168, 856), 'hero-singer')
save(hero, (1488, 231, 1905, 856), 'hero-piano')
for n, (a, b) in zip(['sax', 'bass', 'acoustic'], rows): save(hero, (439, a, 745, b), f'hero-{n}')
for n, (a, b) in zip(['mix', 'laptop', 'electric'], rows): save(hero, (1175, a, 1482, b), f'hero-{n}')
# תמונות קליפ בוטיק (boutique-wide, boutique-family) הן מהמקור של קובי: DSC_0004, DSC_0246 – לא נחתכות יותר מהפלייר
for i, m in enumerate(mobile, 1): save(m, (568, 0, m.width - 4, m.height - 12), f'mobile-{i}', 0)
R = [(0, 444), (446, 889), (891, 1331)]
C = [
  [(0, 667, 'חדר החזרות: תופים, קלידים, גיטרות ומיקרופון'), (669, 1333, 'עמדת ההקלטה והמיקס'), (1335, 1631, 'מגברים וגיטרה קלאסית'), (1632, 1927, 'מערכת תופים אלקטרונית מול עמדת ההקלטה'), (1929, 2576, 'גיטרה חשמלית, גיטרה בס ומגברים')],
  [(0, 297, 'מיקרופון הקלטה וגיטרות בס'), (298, 964, 'חדר הנגינה: פסנתר חשמלי, תופים וגיטרות'), (965, 1631, 'תא ההקלטה: מיקרופון ומסך'), (1632, 2298, 'חדר הבקרה והפסנתר'), (2299, 2576, 'תא ההקלטה')],
  [(0, 662, 'פסנתר חשמלי ומיקרופון'), (664, 1324, 'קלידים, תופים וגיטרה בס'), (1325, 1618, 'עמדת המיקס מקרוב'), (1620, 1912, 'המבט מחדר הבקרה אל תא ההקלטה'), (1914, 2576, 'מצילה ומשטח תיפוף מול מסכי ההקלטה')],
]
data = []
for r, (y, row) in enumerate(zip(R, C)):
    for c, (a, b, alt) in enumerate(row):
        n = f'gear-{r+1}{c+1}'; w, h = save(collage, (a, y[0], b, y[1]), n, 4)
        data.append({'src': f'/images/studio-flyers/{n}.webp', 'w': w, 'h': h, 'alt': alt})
(ROOT / 'src/data/studioCollage.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
