#!/usr/bin/env python3
"""תמונות "מופע השקת אלבום בכורה" (עמוד הזמר־יוצר, המדור "הופעות חיות").
הרצה: python3 scripts/make-launch-gallery.py <תיקיית התמונות המקוריות>
הבחירה והסדר: src/data/launchPicks.json – רשימה של {"file": "Paz - 1.jpg", "alt": "תיאור"}. הראשונה היא התמונה הגדולה.
הפלט: public/images/bikze-launch (t = משבצת, l = גדולה) ו-src/data/launchShow.json. בלי חיתוך; המידע הנלווה מוסר."""
import json, sys
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1])
out = root / 'public/images/bikze-launch'
out.mkdir(parents=True, exist_ok=True)
picks = json.loads((root / 'src/data/launchPicks.json').read_text())
data = []
for old in out.glob('launch-*.webp'):
    old.unlink()
for i, p in enumerate(picks, 1):
    im = ImageOps.exif_transpose(Image.open(src / p['file'])).convert('RGB')
    name = f'launch-{i:02d}'
    for tag, box, q in (('t', 800, 78), ('l', 1800, 82)):
        v = im.copy()
        v.thumbnail((box, box), Image.LANCZOS)
        v.save(out / f'{name}-{tag}.webp', quality=q, method=6)
    data.append({'src': name, 'w': v.width, 'h': v.height, 'alt': p['alt']})
(root / 'src/data/launchShow.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
print(len(data), 'תמונות')
