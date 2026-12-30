#!/usr/bin/env python3
"""עמוד "זוכרים את דולב": אלבום התמונות, כרטיס ותמונת שיתוף. האלבום בלי חיתוך, המידע הנלווה מוסר.
הרצה: python3 scripts/make-dolev.py <תיקיית "זוכרים את דולב" ב-Dropbox>
הכיתובים והסדר: לפי מספרי הקבצים והליינאפ האחרון של המופע (26.10.2016). גזיר העיתון (press.webp) נחתך ידנית מצילום ששלח קובי."""
import json, sys
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1])
out = root / 'public/images/dolev'
out.mkdir(parents=True, exist_ok=True)
# מספר הקובץ, כיתוב, תיאור לנגישות
P = [
    (137, 'אודיטוריום בית ספיר, כפר סבא', 'האולם המלא והבמה מרחוק, ותמונתו של דולב על המסך'),
    (49, 'מקהלת בית הספר גולדה · ילד של אבא', 'מקהלת ילדות שרה על הבמה, ותמונתו של דולב על המסך מעליהן'),
    (53, '', 'הקהל באולם מקשיב לדוברים על הבמה'),
    (54, '', 'זמרת שרה למיקרופון, מקרוב'),
    (60, '', 'דובר קורא מהדף מול המיקרופון, ונגנים יושבים מאחוריו'),
    (68, 'מאיה ברנדסקי', 'זמרת בשמלה שחורה שרה, וגיטריסט מאחוריה'),
    (69, 'מאיה ברנדסקי', 'זמרת שרה בראש מורם, ולידה נגן בס והמנחה'),
    (73, 'חני דינור · שנת שמיטה', 'זמרת שרה ומנגנת בפסנתר כנף'),
    (74, 'הסיקסטיז: יואל לרנר ומוטי דיכנה', 'שני זמרים, אחד מהם עם גיטרה, ומאחוריהם מתופף וגיטריסט'),
    (79, 'אפי נצר · בלדה לחובש', 'זמר בחולצה תכולה שר ביד מונפת'),
    (87, 'חני דינור', 'זמרת בשחור שרה במרכז הבמה'),
    (95, 'רן אלירן', 'זמר עם גיטרה מול המיקרופון, בפרופיל'),
    (100, 'רן אלירן', 'זמר עם גיטרה מול הקהל, ולפניו דפי תווים'),
    (101, 'רן אלירן · זר של נרקיסים', 'מבט מהבמה: זמר עם גיטרה מול הקהל, תווים ומסך עם מילות השיר'),
    (104, 'בני גנץ', 'דובר בחולצה בהירה מול המיקרופון'),
    (113, 'משי קליינשטיין · בגלל הרוח', 'הבמה כולה: זמרת במרכז, הנגנים סביבה ותמונתו של דולב על המסך'),
    (117, 'משי קליינשטיין ובני גנץ', 'זמרת ודובר מחובקים ומחייכים על הבמה'),
    (121, 'משי קליינשטיין', 'זמרת בשמלה שחורה שרה בעיניים עצומות'),
    (123, 'מור בוני · הללויה', 'זמרת שרה, ומעליה תמונתו של דולב על המסך'),
    (125, 'הליינאפ, על שולחן התאורה', 'דף הליינאפ של המופע מונח על קונסולה'),
    (135, 'רן אלירן ואפי נצר · אקורדיון ישן', 'שני זמרים שרים יחד'),
    (139, 'כל משתתפי הערב · שירים עד כאן', 'כל הזמרים והנגנים שרים יחד על הבמה, עם פרחים בידיים'),
]
load = lambda p: ImageOps.exif_transpose(Image.open(p)).convert('RGB')
fit = lambda im, w: im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
save = lambda im, name, q=80: im.save(out / name, quality=q, method=6)
data = []
for n, cap, alt in P:
    im = load(src / f'Dolev_-_{n}.jpg')
    for h in (420, 840):
        save(im.resize((round(im.width * h / im.height), h), Image.LANCZOS), f'dolev-{n}-h{h}.webp')
    big = im.copy(); big.thumbnail((2000, 2000), Image.LANCZOS)
    save(big, f'dolev-{n}-l.webp', 82)
    data.append({'src': f'/images/dolev/dolev-{n}', 'w': big.width, 'h': big.height, 'cap': cap, 'alt': alt})
(root / 'src/data/dolevPhotos.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')

# הפלייר (flyer-*.webp) נחתך ידנית בלי שורת הטלפונים. תמונת השיתוף: הפלייר על הוורוד שלו
f = Image.open(out / 'flyer-1200.webp').convert('RGB')
og = Image.new('RGB', (1200, 630), '#9c1981')
top = f.crop((0, 0, 1200, 630)); og.paste(top, (0, 0))
og.save(root / 'public/og/zochrim-et-dolev.jpg', quality=88)
a = load(src / 'Dolev_-_139.jpg')
for w in (400, 800): save(fit(a, w), f'card-{w}.webp')
# תמונות הפתיחה של הסרטונים, 16:9
b = load(src / 'Dolev_-_117.jpg'); h = round(b.width * 9 / 16)
save(fit(b.crop((0, 560, b.width, 560 + h)), 1200), 'video-duet.webp')
h = round(a.width * 9 / 16)
save(fit(a.crop((0, a.height - h - 200, a.width, a.height - 200)), 1200), 'video-finale.webp')
