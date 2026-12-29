# תמונות העמוד של Magic Days: הקאבר, תמונת השיתוף והצילומים (בלי חיתוך).
# הרצה מתיקיית האתר: python3 scripts/make-magic-days.py <Cover.png> <Profile.png> <תיקיית הצילומים, dropbox/מג׳יק דייז>
# להחלפת צילום: לערוך את PICKS ולהריץ שוב.
import json, os, sys
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

cover, profile, photos = sys.argv[1:4]
OUT = 'public/images/magic-days'
PICKS = [  # (קובץ, שם באתר, תיאור)
    ('628509453_122094095313262502_311850553191356587_n.jpg', 'two-guitars', 'שני גיטריסטים בחזרה, אחד מהם שר למיקרופון'),
    ('629032552_122094096987262502_1362400423311740772_n.jpg', 'drummer-sticks', 'המתופף עם מקלות ובונגוס אדומים באולפן'),
    ('626736685_122094096687262502_4155471805138267911_n.jpg', 'drums', 'המתופף מנגן, מצילה גדולה בקדמת התמונה'),
    ('629914663_122094125337262502_3794231233748231811_n.jpg', 'telecaster', 'גיטרה חשמלית צהובה בהקלטה באולפן'),
    ('629214011_122094097017262502_1838157741853464330_n.jpg', 'acoustic', 'נגן גיטרה אקוסטית עם אוזניות מול המיקרופון'),
    ('627497502_122094095355262502_6878110779798192141_n.jpg', 'rehearsal', 'סלפי מהחזרה: קלידים מלפנים ושני גיטריסטים מאחור'),
    ('628234932_122094097761262502_8477427046420634335_n.jpg', 'acoustic-wide', 'שירה וגיטרה אקוסטית בהקלטה באולפן'),
    ('626788096_122094097767262502_2199452170703388494_n.jpg', 'studio-selfie', 'שלושה מחברי הלהקה מחייכים באולפן'),
]
os.makedirs(OUT, exist_ok=True)


def webp(im, name, w):
    im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(f'{OUT}/{name}-{w}.webp', quality=82, method=6)


c = Image.open(cover).convert('RGB')
for w in (768, c.width):
    webp(c, 'cover', w)

data = []
for f, name, alt in PICKS:
    im = ImageOps.exif_transpose(Image.open(f'{photos}/{f}')).convert('RGB')
    for h in (420, 840):
        im.resize((round(im.width * h / im.height), h), Image.LANCZOS).save(f'{OUT}/{name}-h{h}.webp', quality=80, method=6)
    data.append({'src': f'/images/magic-days/{name}', 'w': round(im.width * 420 / im.height), 'alt': alt})
json.dump(data, open('src/data/magicDaysPhotos.json', 'w'), ensure_ascii=False, indent=1)

# תמונת שיתוף 1200x630: תמונת הפרופיל שלמה במרכז, והצדדים ממולאים בה, מטושטשת וכהה.
# וואטסאפ חותך לפעמים לריבוע מהמרכז – ואז רואים בדיוק את תמונת הפרופיל.
p = Image.open(profile).convert('RGB')
bg = ImageEnhance.Brightness(ImageOps.fit(p, (1200, 630)).filter(ImageFilter.GaussianBlur(40))).enhance(.5)
bg.paste(p.resize((630, 630), Image.LANCZOS), (285, 0))
bg.save('public/og/magic-days.jpg', quality=86, optimize=True)
