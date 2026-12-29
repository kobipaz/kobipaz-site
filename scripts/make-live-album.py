#!/usr/bin/env python3
"""אלבום "הופעות חיות" (עמוד ההופעות של הזמר־יוצר) והבאנר הרץ של האחיות רבינוביץ׳. בלי חיתוך; המידע הנלווה מוסר.
הרצה:  python3 scripts/make-live-album.py <תיקיית האתר ב-Dropbox> [--shuffle]
הרשימה והסדר: src/data/livePicks.json – {"file", "event", "alt"}. event = סימון פנימי של האירוע, לא מוצג באתר.
להוספת תמונה: מוסיפים שורה ומריצים עם --shuffle, שמערבב מחדש כך שאין שתי תמונות ברצף מאותו אירוע (הראשונה נשארת).
הפלט: public/images/live + src/data/liveAlbum.json, public/images/rabinovich + src/data/rabinovichRibbon.json."""
import json, random, sys
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1])
picks_file = root / 'src/data/livePicks.json'
picks = json.loads(picks_file.read_text())


def cost(ev):  # מרחק מעגלי: גם האחרונה והראשונה נפגשות בדפדוף בגדול
    n, c = len(ev), 0.0
    for i in range(n):
        for j in range(i + 1, n):
            if ev[i] == ev[j]:
                d = min(j - i, n - j + i)
                c += 1000 if d == 1 else 1 / d ** 2
    return c


if '--shuffle' in sys.argv:
    best = None
    for seed in range(12):
        r = random.Random(seed)
        order = [picks[0]] + r.sample(picks[1:], len(picks) - 1)
        cur = cost([p['event'] for p in order])
        for _ in range(2500):
            i, j = r.sample(range(1, len(order)), 2)
            order[i], order[j] = order[j], order[i]
            new = cost([p['event'] for p in order])
            if new <= cur:
                cur = new
            else:
                order[i], order[j] = order[j], order[i]
        if best is None or cur < best[0]:
            best = (cur, order[:])
    picks = best[1]
    picks_file.write_text('[\n' + ',\n'.join(' ' + json.dumps(p, ensure_ascii=False) for p in picks) + '\n]\n')

ev = [p['event'] for p in picks]
assert all(ev[i] != ev[i - 1] for i in range(len(ev))), 'שתי תמונות ברצף מאותו אירוע – להריץ עם --shuffle'


def fresh(name):
    out = root / 'public/images' / name
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob('*.webp'):
        old.unlink()
    return out


def load(p):
    return ImageOps.exif_transpose(Image.open(p)).convert('RGB')


def dump(name, data):
    (root / 'src/data' / name).write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')


out, data = fresh('live'), []
for i, p in enumerate(picks, 1):
    im = load(src / 'הופעות חיות' / p['file'])
    for tag, box, q in (('t', 800, 78), ('l', 1800, 82)):
        v = im.copy()
        v.thumbnail((box, box), Image.LANCZOS)
        v.save(out / f'live-{i:02d}-{tag}.webp', quality=q, method=6)
    im.resize((round(im.width * 160 / im.height), 160), Image.LANCZOS).save(out / f'live-{i:02d}-s.webp', quality=76, method=6)
    data.append({'src': f'live-{i:02d}', 'w': v.width, 'h': v.height, 'alt': p['alt']})
dump('liveAlbum.json', data)

H = 380
RIBBON = [
    ('6-3   2768.jpg', 'שלוש האחיות רבינוביץ׳ שרות על הבמה'),
    ('6-3   2790.jpg', 'קובי פז מנגן בגיטרה והאחיות רבינוביץ׳ שרות לצידו'),
    ('6-3   2805.jpg', 'האחיות רבינוביץ׳ שרות, מקרוב'),
    ('6-3   2786.jpg', 'קובי פז והאחיות רבינוביץ׳ על הבמה עם נגני הלהקה'),
    ('6-3   2792.jpg', 'האחיות רבינוביץ׳ שרות מול קובי פז, המנגן בגיטרה'),
    ('6-3   2789.jpg', 'קובי פז עם הגיטרה והאחיות רבינוביץ׳, בשחור־לבן עם גיטרה בצבע'),
]
out, rib = fresh('rabinovich'), []
for i, (f, alt) in enumerate(RIBBON, 1):
    im = load(src / 'האחיות רבינוביץ׳' / f)
    for h in (H, H * 2):
        im.resize((round(im.width * h / im.height), h), Image.LANCZOS).save(out / f'rabinovich-{i:02d}-h{h}.webp', quality=80, method=6)
    rib.append({'src': f'/images/rabinovich/rabinovich-{i:02d}', 'w': round(im.width * H / im.height), 'alt': alt})
dump('rabinovichRibbon.json', rib)
print(len(data), 'תמונות באלבום,', len(rib), 'בבאנר')
