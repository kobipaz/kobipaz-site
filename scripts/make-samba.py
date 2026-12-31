#!/usr/bin/env python3
"""אין כמו הסמבה: תמונות הבאנר והאלבום, והאיורים (גלי מדרכה, תוף פנדיירו).
הרצה: python3 scripts/make-samba.py <תיקיית התמונות>   (Dropbox: אתר אינטרנט - קובי פז/גלריה/אין כמו הסמבה)
הפלט: public/images/samba/show, public/images/samba/art, src/data/sambaPhotos.json. בלי חיתוך ובלי תיקוני צבע.
banner: true = התמונה גם בבאנר. by: הצלם, לפי סימן המים שעל התמונה."""
import json, math, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
INK, CRM, LIME, MAG, VIO = '#120a24', '#f5efe0', '#cdf23a', '#ff3fb4', '#5a2bff'
art = root / 'public/images/samba/art'
art.mkdir(parents=True, exist_ok=True)

# ---- גלים: אריח של 240 שחוזר בלי תפר ----
W, H = 240, 96
def edge(y, amp, ph): return [(x, y + amp * math.sin(2 * math.pi * x / W + ph)) for x in range(0, W + 1, 6)]
def band(y, th):
    a, b = edge(y, 15, 0), edge(y + th, 15, .95)
    return 'M' + 'L'.join(f'{x} {v:.1f}' for x, v in a + b[::-1]) + 'Z'
(art / 'waves.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><path fill="{CRM}" d="M0 0H{W}V{H}H0Z"/><path fill="{INK}" d="{band(-10, 22)}{band(34, 24)}{band(80, 22)}"/></svg>')

# ---- פנדיירו: תוף מסגרת עם מצילות ----
def pandeiro(name, skin, rim, star):
    jing = ''.join(f'<g transform="rotate({i*72+36})"><rect x="-34" y="-196" width="68" height="34" rx="6" fill="{INK}"/><ellipse cx="-13" cy="-179" rx="9" ry="21" fill="{CRM}"/><ellipse cx="13" cy="-179" rx="9" ry="21" fill="{CRM}"/></g>' for i in range(5))
    rays = ''.join(f'<path transform="rotate({i*30})" d="M-15 -62L0 -128L15 -62Z" fill="{star}"/>' for i in range(12))
    (art / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-205 -205 410 410" width="410" height="410"><circle r="200" fill="{rim}"/><circle r="156" fill="{INK}"/><circle r="148" fill="{skin}"/>{jing}{rays}<circle r="50" fill="{star}"/><circle r="26" fill="{skin}"/></svg>')
pandeiro('pandeiro-1', LIME, MAG, VIO)
pandeiro('pandeiro-2', MAG, LIME, CRM)

if len(sys.argv) < 2: sys.exit()
from PIL import Image, ImageOps
G = 'David Granot'
SHOTS = [
    ('2017080017.jpg', 'קובי פז שר ומנגן בגיטרה קלאסית, מקרוב, באור כחול וסגול', True),
    ('2017080026.jpg', 'ההרכב על הבמה באלומות אור סגולות וצהובות, זמרת בשמלה אדומה במרכז', True),
    ('21078711_1547812305262664_1621862309334490735_n.jpg', 'זמרת ליד המיקרופון, על רקע אור ורוד', True),
    ('2017080018.jpg', 'קובי פז בגיטרה, סקסופוניסט וזמרת, מזווית נמוכה', True),
    ('21013862_1547813178595910_2484783529111742072_o.jpg', 'הקהל ממלא את המדשאה והטריבונות', True),
    ('2017080029.jpg', 'סקסופוניסט וזמרת בשמלה אדומה, וקובי פז בגיטרה לצידם', True),
    ('21083548_1547811228596105_8107002739004266051_o.jpg', 'זמרת וסקסופוניסט באור אדום וכחול', True),
    ('2017080063.jpg', 'ההרכב על הבמה באלומות אור לבנות, והקהל מקדימה', True),
    ('2017080015.jpg', 'קובי פז שר ומנגן בגיטרה קלאסית', False),
    ('2017080051.jpg', 'ההרכב על הבמה ושלוש זמרות, מתחת לשלט בית הקשת', True),
    ('21082798_1547811738596054_5715357517336507466_o.jpg', 'סקסופוניסט וזמרת באור לבן וסגול', True),
    ('2017080070.jpg', 'ארבעה מחברי ההרכב על הבמה, באלומות אור כחולות', False),
    ('21016161_1547811678596060_57827625476060616_o.jpg', 'קובי פז שר ומנגן בגיטרה, ומאחוריו נגן נוסף', False),
    ('2017080005.jpg', 'הבמה כולה מרחוק, באור לבן וכחול', False),
    ('2017080034.jpg', 'סקסופוניסט במרכז הבמה, פנסים כתומים וכחולים', False),
    ('2017080058.jpg', 'קובי פז בגיטרה, גיטריסט, סקסופוניסט וזמרת', False),
    ('2017080064.jpg', 'ההרכב על הבמה באור לבן, וראשי הקהל בחזית', False),
    ('2017080128.jpg', 'שישה מחברי ההרכב מאחורי הקלעים, מחובקים', True),
]
out = root / 'public/images/samba/show'
out.mkdir(parents=True, exist_ok=True)
data = []
for i, (f, alt, ban) in enumerate(SHOTS, 1):
    im = ImageOps.exif_transpose(Image.open(Path(sys.argv[1]) / f)).convert('RGB')
    for h in (420, 840):
        im.resize((round(im.width * h / im.height), h), Image.LANCZOS).save(out / f'samba-{i:02d}-h{h}.webp', quality=80, method=6)
    v = im.copy(); v.thumbnail((1900, 1900), Image.LANCZOS)
    v.save(out / f'samba-{i:02d}-l.webp', quality=82, method=6)
    data.append({'src': f'/images/samba/show/samba-{i:02d}', 'w': v.width, 'h': v.height, 'alt': alt, 'banner': ban, **({'by': G} if f.startswith('2017') else {})})
(root / 'src/data/sambaPhotos.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
