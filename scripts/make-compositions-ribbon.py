#!/usr/bin/env python3
"""הבאנר הרץ של "שירים שהלחנתי לאחרים" (שני העמודים: /compositions/ ו-/songwriter/compositions/). בלי חיתוך; המידע הנלווה מוסר.
הרצה מתיקיית האתר:  python3 scripts/make-compositions-ribbon.py <תיקיית "שירים שהלחנתי לאחרים" ב-Dropbox>
הסדר ב-PICKS מעורבב בכוונה: אדם ליד העמדה, חדר, תקריב – בלי שתי תמונות דומות ברצף (גם בין האחרונה לראשונה)."""
import json, sys
from pathlib import Path
from PIL import Image, ImageOps

PICKS = [
    ('DSC_0175', 'עמדת העבודה באולפן, עם מסכים, רמקולים וקלידים'),
    ('DSC_0100', 'עבודה על שיר מול המסכים, עם אוזניות'),
    ('DSC_0143', 'מיקרופון הקלטה וגיטרה בס על הקיר'),
    ('DSC_0129', 'עריכה ומיקס בעמדת האולפן, מבט מאחור'),
    ('DSC_0123', 'תופים אלקטרוניים מקרוב, מול מסכי ההקלטה'),
    ('DSC_0101', 'עבודה באולפן, תמונה בשחור־לבן'),
    ('DSC_0179', 'חדר האולפן עם גיטרות, פסנתר ועמדת העבודה'),
    ('DSC_0121', 'יד על בקר המיקס מול מסך ההקלטה'),
    ('DSC_0161', 'ציוד הקלטה ורמקולים מקרוב'),
    ('DSC_0106', 'האזנה באוזניות מול מסכי המיקס'),
    ('DSC_0115', 'האולפן עם מערכת תופים אלקטרונית וגיטרות על הקיר'),
    ('DSC_0162', 'בקר עריכה מקרוב, עם חוגה כחולה'),
]
H = 400
root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1])
out = root / 'public/images/compositions-ribbon'
out.mkdir(parents=True, exist_ok=True)
for old in out.glob('*.webp'):
    old.unlink()
data = []
for i, (name, alt) in enumerate(PICKS, 1):
    im = ImageOps.exif_transpose(Image.open(src / f'{name}.jpg')).convert('RGB')
    for h in (H, H * 2):
        im.resize((round(im.width * h / im.height), h), Image.LANCZOS).save(out / f'comp-{i:02}-h{h}.webp', quality=80, method=6)
    data.append({'src': f'/images/compositions-ribbon/comp-{i:02}', 'w': round(im.width * H / im.height), 'alt': alt})
(root / 'src/data/compositionsRibbon.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
