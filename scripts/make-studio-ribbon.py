# שני הפסים הרצים בדף אולפני גיטר, מתוך תמונות הגלריה (בלי חיתוך):
# PICKS = הבאנר בראש הדף; EQUIPMENT = "האולפן והציוד" (מיקרופונים, ציוד וכלי נגינה).
# להחלפת תמונות: לערוך את הרשימה, להריץ מתיקיית האתר: python3 scripts/make-studio-ribbon.py
import json, os
from PIL import Image

SRC = 'public/images/guitar-studio'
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
EQUIPMENT = [
    ('album6-08', 'מיקרופון אולפן מקרוב'),
    ('album4-08', 'מערכת תופים ומיקרופונים בחדר ההקלטות'),
    ('album4-14', 'מיקסר ותוכנת הקלטה בזמן סשן'),
    ('album1-06', 'פסנתר ליד עמדת הציוד בחדר הבקרה'),
    ('general-13', 'מיקרופון מול קונטרבס'),
    ('album4-25', 'אוזניות אולפן ליד מחשב ההקלטה'),
    ('album2-09', 'אקורדיון אדום מקרוב'),
    ('album4-21', 'פיידרים של מיקסר'),
    ('album6-07', 'מערכת תופים מוכנה להקלטה'),
    ('album4-30', 'ראש של גיטרה בס ופדלים'),
    ('album4-02', 'מיקסר ומחשב הקלטה'),
    ('album3-01', 'קלידי הפסנתר'),
    ('general-19', 'מערכת תופים מקרוב, עם מיקרופונים'),
    ('album4-27', 'מיקסר מחובר בסשן הקלטה'),
    ('album1-03', 'צוואר גיטרה מקרוב'),
    ('album5-01', 'תוכנת הקלטה ועיבוד סאונד'),
]


def build(picks, out, h, js):
    os.makedirs(out, exist_ok=True)
    keep, data = set(), []
    for name, alt in picks:
        im = Image.open(f'{SRC}/{name}-l.webp').convert('RGB')
        for x in (h, h * 2):
            f = f'{name}-h{x}.webp'
            im.resize((round(im.width * x / im.height), x), Image.LANCZOS).save(f'{out}/{f}', quality=80, method=6)
            keep.add(f)
        data.append({'src': f'/{out[7:]}/{name}', 'w': round(im.width * h / im.height), 'alt': alt})
    for f in set(os.listdir(out)) - keep:
        os.remove(f'{out}/{f}')
    json.dump(data, open(js, 'w'), ensure_ascii=False, indent=1)


build(PICKS, 'public/images/studio-ribbon', 400, 'src/data/studioRibbon.json')
build(EQUIPMENT, 'public/images/studio-equipment', 340, 'src/data/studioEquipment.json')
