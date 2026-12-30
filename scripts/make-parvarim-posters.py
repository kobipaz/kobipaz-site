# כרזות ההופעות של הפרברים: python3 scripts/make-parvarim-posters.py "<תיקיית 'הופעות פרברים'>"
# יוצר public/images/parvarim/posters/<שם>-s.webp (לטבעת) ו--l.webp (להגדלה), ואת src/data/parvarimPosters.json. בלי חיתוך.
# הסדר: מהחדשה לישנה, לפי התאריך שעל הכרזה.
import json, sys
from pathlib import Path
from PIL import Image, ImageOps

POSTERS = [  # קובץ, שם באתר, מקום, שנה
    ('הופעה בבר גיורא.png', 'bar-giora-2026', 'בר גיורא, תל אביב', 2026),
    ('אלמא זכרון 2.png', 'elma-2026', 'הקיוב, אלמא, זכרון יעקב', 2026),
    ('שרים הפרברים - הופעה בשבלול 4.jpg', 'shablul-2025-11', 'שבלול ג׳אז, תל אביב', 2025),
    ('שרים הפרברים - נוקטורנו 3.jpg', 'nocturno-2025', 'נוקטורנו לייב, ירושלים', 2025),
    ('הפרברים בשבלול 3.jpg', 'shablul-2025-06', 'שבלול, תל אביב', 2025),
    ('הפרברים באלומה הוד השרון.jpg', 'aluma-2025', 'אלומה, הוד השרון', 2025),
    ('הפרברים בקיוב - אלמא.jpg', 'elma-2025', 'הקיוב, אלמא, זכרון יעקב', 2025),
    ('הפרברים בבית העם גדרות.jpg', 'gderot-2025', 'בית העם, אולם עשרת, גדרות', 2025),
    ('הפרברים בשבלול 2.jpg', 'shablul-2025-01', 'שבלול, תל אביב', 2025),
    ('הפרברים בתאטרון גבעתיים 3.jpg', 'givatayim-2024-11', 'תיאטרון גבעתיים', 2024),
    ('הופעה בנוקטורנו 2.jpg', 'nocturno-2024-09', 'נוקטורנו לייב, ירושלים', 2024),
    ('הפרברים בתאטרון גבעתיים 2.jpg', 'givatayim-2024-09', 'תיאטרון גבעתיים', 2024),
    ('הופעה בשבלול.jpg', 'shablul-2024', 'שבלול, תל אביב', 2024),
    ('שרים הפרברים בזאפה חיפה.jpg', 'zappa-haifa-2024-b', 'זאפה חיפה, עם רונית אופיר', 2024),
    ('שרים הפרברים - זאפה חיפה.jpg', 'zappa-haifa-2024-a', 'זאפה חיפה, עם רונית אופיר', 2024),
    ('הופעה ברעננה.jpg', 'raanana-2024', 'אשכול פיס, רעננה', 2024),
    ('שרים הפרברים - נוקטורנו לייב ירושלים.jpg', 'nocturno-2024-08', 'נוקטורנו לייב, ירושלים', 2024),
]
src = Path(sys.argv[1])
root = Path(__file__).resolve().parent.parent
out = root / 'public/images/parvarim/posters'
out.mkdir(parents=True, exist_ok=True)
data = []
for file, slug, place, year in POSTERS:
    im = ImageOps.exif_transpose(Image.open(src / file)).convert('RGB')
    for suffix, side, q in (('s', 880, 80), ('l', 1600, 84)):
        c = im.copy()
        c.thumbnail((side, side), Image.LANCZOS)
        c.save(out / f'{slug}-{suffix}.webp', quality=q, method=6)
    data.append({'src': f'/images/parvarim/posters/{slug}', 'w': im.width, 'h': im.height, 'place': place, 'year': year})
(root / 'src/data/parvarimPosters.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
