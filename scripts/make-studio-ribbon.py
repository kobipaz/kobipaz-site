# תמונות הבאנר הרץ בראש דף אולפני גיטר, מתוך תמונות הגלריה (בלי חיתוך).
# להחלפת תמונות: לערוך את PICKS, להריץ מתיקיית האתר: python3 scripts/make-studio-ribbon.py
import json, os
from PIL import Image

SRC, OUT, H = 'public/images/guitar-studio', 'public/images/studio-ribbon', 400
PICKS = [
    ('general-12', 'זמרת מחייכת מול המיקרופון'),
    ('general-30', 'הקלטת תופים באולפן'),
    ('general-26', 'נגן אקורדיון בהקלטה'),
    ('general-17', 'נגנית גיטרה בס'),
    ('general-31', 'עמדת המיקס בחדר הבקרה'),
    ('general-20', 'נגן סקסופון בהקלטה'),
    ('album4-16', 'קלידן ומתופף בסשן הקלטה'),
    ('general-14', 'נגן קונטרבס מחייך'),
    ('album2-12', 'ידיים על הפסנתר'),
    ('general-35', 'זמר מול המיקרופון'),
    ('general-11', 'גיטרה חשמלית צהובה מקרוב'),
    ('general-22', 'נגן בונגוס'),
    ('album2-20', 'זמרת בהקלטת שירה'),
    ('album4-24', 'מתופף באור הזרקור'),
    ('general-04', 'נגן חליל צד'),
    ('general-34', 'זמרת ופסנתרן באולפן'),
    ('general-25', 'ידיים על בקר המיקס'),
    ('album2-01', 'אקורדיון אדום בהקלטה'),
    ('general-39', 'נגן גיטרה אקוסטית'),
    ('general-36', 'נגן קונגס'),
    ('general-44', 'זמרת מחייכת עם אוזניות'),
    ('album4-23', 'גיטרה חשמלית כחולה על רצפת האולפן'),
    ('general-03', 'זמר בהקלטת שירה'),
    ('album6-04', 'מתופף בסשן הקלטה'),
    ('album3-08', 'נגן גיטרה בס בחדר הבקרה'),
]
os.makedirs(OUT, exist_ok=True)
keep, data = set(), []
for name, alt in PICKS:
    im = Image.open(f'{SRC}/{name}-l.webp').convert('RGB')
    for h in (H, H * 2):
        f = f'{name}-h{h}.webp'
        im.resize((round(im.width * h / im.height), h), Image.LANCZOS).save(f'{OUT}/{f}', quality=80, method=6)
        keep.add(f)
    data.append({'src': f'/images/studio-ribbon/{name}', 'w': round(im.width * H / im.height), 'alt': alt})
for f in set(os.listdir(OUT)) - keep:
    os.remove(f'{OUT}/{f}')
json.dump(data, open('src/data/studioRibbon.json', 'w'), ensure_ascii=False, indent=1)
