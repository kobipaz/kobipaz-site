#!/usr/bin/env python3
"""האלבום היווני: האיורים, ותמונות ההקלטות לבאנר הרץ ולאלבום.
הרצה:  python3 scripts/make-greek-album.py [תיקיית התמונות]
בלי תיקייה נוצרים רק האיורים. הפלט: public/images/greek-album/art, public/images/greek-album/rec, src/data/greekPhotos.json.
האיורים מקוריים. סדר האלבום = סדר הקבצים (לפי מפגשי ההקלטה). הבאנר: BANNER, לפי מספר התמונה באלבום (1 = הראשונה)."""
import json, math, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
art = root / 'public/images/greek-album/art'
art.mkdir(parents=True, exist_ok=True)
NAVY, AEG, SKY, WHT, OCH, TER, SEA = '#0e2350', '#1d4f9f', '#9cc3e6', '#fbfaf5', '#e3a53c', '#bb4f22', '#2b8f88'


def n(v): return f'{v:.1f}'.rstrip('0').rstrip('.')


def save(name, w, h, body): (art / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>\n')


def key(w, x0, y0, c, sw=4, s=1.0):
    """מיאנדר רציף ברוחב w (יחידה = 30*s)."""
    u = 10 * s
    k = round(w / (3 * u))
    d = f'M{n(x0)} {n(y0+2*u)}' + ''.join(f'v{n(-2*u)}h{n(2*u)}v{n(u)}h{n(-u)}v{n(u)}h{n(2*u)}' for _ in range(k))
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{sw}" stroke-linejoin="miter" stroke-linecap="square"/>'


def leaf(x, y, L, W, a, c, vein):
    return (f'<g transform="translate({n(x)} {n(y)}) rotate({n(a)})"><path d="M0 0C{n(-W)} {n(-L*.3)} {n(-W*.7)} {n(-L*.75)} 0 {n(-L)}C{n(W*.7)} {n(-L*.75)} {n(W)} {n(-L*.3)} 0 0Z" fill="{c}"/>'
            f'<path d="M0 {n(-L*.08)}V{n(-L*.86)}" stroke="{vein}" stroke-width="2"/></g>')


def branch(x0, y0, L, a, cols, vein, stem, k=9, size=74, olives=None):
    """ענף זית: גבעול מעוקל, עלים לסירוגין וזיתים."""
    s = f'<path d="M0 0Q{n(L*.09)} {n(-L*.5)} 0 {n(-L)}" fill="none" stroke="{stem}" stroke-width="6" stroke-linecap="round"/>'
    for i in range(k):
        t = (i + .7) / k
        x, y = 2 * t * (1 - t) * L * .09, -L * t
        q = size * (1 - .38 * t)
        for sg in (-1, 1):
            s += leaf(x, y + (7 if sg > 0 else -7), q, q * .17, sg * (52 - 14 * t), cols[(i + (sg > 0)) % len(cols)], vein)
        if olives and i % 3 == 1:
            sg = 1 if i % 2 else -1
            s += f'<path d="M{n(x)} {n(y)}l{sg*15} 16" stroke="{stem}" stroke-width="3"/><ellipse cx="{n(x+sg*19)}" cy="{n(y+27)}" rx="10" ry="13.5" fill="{olives}"/>'
    s += leaf(0, -L + 4, size * .62, size * .11, 0, cols[0], vein)
    return f'<g transform="translate({n(x0)} {n(y0)}) rotate({a})">{s}</g>'


# --- פס מיאנדר לגבולות, בשלושה צבעים ---
for nm, c in (('key-blue', AEG), ('key-gold', OCH), ('key-white', WHT)):
    save(nm, 30, 28, f'<path d="M-2 24H0V4H20V14H10V24H32" fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="miter"/><path d="M30 24V4" stroke="{c}" stroke-width="4" stroke-linecap="square"/>')

# --- ענף זית לראש העמוד ---
save('olive', 560, 250, branch(536, 190, 470, -78, ['#5c7a3a', '#7d9750', '#466330'], '#dfe6c8', '#6b5a35', 10, 92, NAVY))

H = 420
# --- אמפורה, בסגנון ציור כדים ---
W = 300
body = 'M112 92C112 122 60 138 60 212C60 290 112 330 124 366H176C188 330 240 290 240 212C240 138 188 122 188 92Z'
s = f'<rect width="{W}" height="{H}" fill="{TER}"/><clipPath id="am"><path d="{body}"/></clipPath>'
s += f'<path d="M112 74C62 62 44 118 74 160M188 74C238 62 256 118 226 160" fill="none" stroke="{NAVY}" stroke-width="13" stroke-linecap="round"/>'
s += f'<path d="{body}" fill="{NAVY}"/><rect x="102" y="46" width="96" height="16" rx="5" fill="{NAVY}"/><path d="M112 62H188L182 94H118Z" fill="{NAVY}"/><rect x="112" y="366" width="76" height="14" rx="3" fill="{NAVY}"/>'
s += f'<g clip-path="url(#am)"><rect x="40" y="164" width="220" height="104" fill="{OCH}"/><path d="M40 156H260M40 276H260" stroke="{OCH}" stroke-width="4"/>'
# לירה במרכז הכד
s += (f'<g fill="none" stroke="{NAVY}" stroke-linecap="round"><path d="M128 238C104 214 112 190 122 178M172 238C196 214 188 190 178 178" stroke-width="8"/><path d="M116 184H184" stroke-width="6"/>'
      + ''.join(f'<path d="M{x} 186V238" stroke-width="2.4"/>' for x in (138, 146, 154, 162)) + f'</g><path d="M122 234H178C178 262 122 262 122 234Z" fill="{NAVY}"/>')
s += ''.join(leaf(x, 256, 62, 9, sg * 14, NAVY, OCH) for x, sg in ((84, 1), (216, -1)))
s += key(240, 45, 288, OCH, 3, .5) + ''.join(f'<path d="M150 372L{n(150+d-7)} 316H{n(150+d+7)}Z" fill="{OCH}"/>' for d in range(-44, 45, 22)) + '</g>'
s += ''.join(f'<path d="M{x} 70V88" stroke="{OCH}" stroke-width="3"/>' for x in range(126, 176, 8))
save('tile-amphora', W, H, s)

# --- בוזוקי ---
W = 250
s = f'<rect width="{W}" height="{H}" fill="{AEG}"/><g transform="translate(125 0)">'
bw = 'M0 236C44 236 78 286 78 326C78 368 42 392 0 392C-42 392 -78 368 -78 326C-78 286 -44 236 0 236Z'
s += f'<path d="{bw}" fill="{OCH}" stroke="{NAVY}" stroke-width="8"/><clipPath id="bz"><path d="{bw}"/></clipPath>'
s += f'<g clip-path="url(#bz)"><path d="M0 300C34 286 60 306 62 336C46 326 38 352 0 352C-38 352 -46 326 -62 336C-60 306 -34 286 0 300Z" fill="{NAVY}"/>'
s += f'<path d="M-50 322q10-14 20 0t-4 12M50 322q-10-14-20 0t4 12" fill="none" stroke="{OCH}" stroke-width="3.5" stroke-linecap="round"/></g>'
s += f'<ellipse cx="0" cy="292" rx="21" ry="17" fill="{NAVY}"/><ellipse cx="0" cy="292" rx="27" ry="23" fill="none" stroke="{TER}" stroke-width="4"/>'
s += f'<rect x="-13" y="92" width="26" height="186" fill="{NAVY}"/>' + ''.join(f'<path d="M-13 {n(98+i*(17-i*.55))}H13" stroke="{SKY}" stroke-width="2"/>' for i in range(13))
s += ''.join(f'<circle cx="0" cy="{y}" r="3.6" fill="{WHT}"/>' for y in (142, 171, 198))
s += f'<path d="M-13 94L-22 36Q-22 22 0 28Q22 22 22 36L13 94Z" fill="{NAVY}"/>'
s += ''.join(f'<rect x="{sg*31-8 if sg<0 else 23}" y="{y}" width="16" height="8" rx="4" fill="{WHT}"/>' for sg in (-1, 1) for y in (38, 50, 62, 74))
s += f'<path d="M-9 60q9-22 18 0t-9 14" fill="none" stroke="{OCH}" stroke-width="3.5" stroke-linecap="round"/>'
s += ''.join(f'<path d="M{x} 92V368" stroke="{WHT}" stroke-width="1.5"/>' for x in (-8, -3, 3, 8)) + f'<rect x="-24" y="364" width="48" height="8" rx="2" fill="{WHT}"/></g>'
save('tile-bouzouki', W, H, s)

# --- כפר לבן, כיפות כחולות, שמש וים ---
W = 400
s = f'<rect width="{W}" height="{H}" fill="{OCH}"/><circle cx="292" cy="118" r="62" fill="{WHT}"/>'
s += ''.join(f'<path d="M{n(292+80*math.cos(a))} {n(118+80*math.sin(a))}L{n(292+100*math.cos(a))} {n(118+100*math.sin(a))}" stroke="{WHT}" stroke-width="7" stroke-linecap="round"/>' for a in [2 * math.pi * i / 18 for i in range(18)])
s += f'<path d="M0 214L70 178L150 236L262 196L400 250V420H0Z" fill="{TER}"/>'


def house(x, y, w, h, c=WHT): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'


def dome(cx, y, r): return f'<path d="M{cx-r} {y}A{r} {r} 0 0 1 {cx+r} {y}Z" fill="{AEG}"/><circle cx="{cx}" cy="{y-r-3}" r="5" fill="{AEG}"/>'


s += house(26, 238, 84, 112) + house(92, 206, 92, 144, '#e9eef5') + dome(138, 206, 40) + house(176, 252, 88, 98) + house(250, 226, 66, 124, '#e9eef5') + house(306, 266, 78, 84) + dome(345, 266, 30)
s += ''.join(f'<path d="M{x} {y+h}V{y+w/2}a{w/2} {w/2} 0 0 1 {w} 0V{y+h}Z" fill="{AEG}"/>' for x, y, w, h in ((44, 286, 26, 64), (126, 262, 24, 40), (206, 292, 28, 58), (272, 256, 20, 34), (334, 300, 22, 50)))
s += ''.join(f'<rect x="{x}" y="{y}" width="12" height="16" fill="{NAVY}"/>' for x, y in ((84, 262), (104, 316), (160, 316), (188, 270), (244, 270), (290, 312), (318, 284), (364, 284)))
s += f'<rect y="350" width="{W}" height="70" fill="{AEG}"/>'
for j, y in enumerate((368, 388, 408)):
    s += f'<path d="M{-20*(j%2)} {y}' + 'q10-13 20 0t20 0' * 11 + f'" fill="none" stroke="{(WHT, SKY, WHT)[j]}" stroke-width="4"/>'
save('tile-village', W, H, s)

# --- עמוד יוני ---
W = 230
s = f'<rect width="{W}" height="{H}" fill="{NAVY}"/><rect x="64" y="104" width="102" height="268" fill="{WHT}"/>'
s += ''.join(f'<path d="M{x} 370V146a5 5 0 0 1 10 0V370Z" fill="{SKY}"/>' for x in (72, 91, 110, 129, 148))
s += f'<rect x="38" y="58" width="154" height="16" fill="{WHT}"/><path d="M42 80H188V108H42Z" fill="{WHT}"/>'
for cx, sg in ((54, 1), (176, -1)):
    s += f'<circle cx="{cx}" cy="108" r="31" fill="{WHT}"/>'
    p = [(cx + sg * (26 - 23 * t / 40) * math.cos(-math.pi / 2 + t * math.pi / 8), 108 + (26 - 23 * t / 40) * math.sin(-math.pi / 2 + t * math.pi / 8)) for t in range(38)]
    s += '<path d="M' + 'L'.join(f'{n(x)} {n(y)}' for x, y in p) + f'" fill="none" stroke="{AEG}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
s += ''.join(f'<path d="M{x} 104a8 11 0 0 0 16 0Z" fill="{OCH}"/>' for x in (89, 107, 125)) + f'<rect x="54" y="366" width="122" height="13" rx="6" fill="{WHT}"/><rect x="42" y="382" width="146" height="16" fill="{WHT}"/>'
save('tile-column', W, H, s)

# --- ענף זית ---
W = 220
save('tile-olive', W, H, f'<rect width="{W}" height="{H}" fill="#eef1e2"/>' + branch(104, 396, 330, 4, ['#5c7a3a', '#8aa35c', '#466330'], '#eef1e2', '#6b5a35', 8, 98, NAVY))

# --- תמונות ההקלטות ---
SKIP = {'2395791497468593': 'מילות "ידעתי ידעתי" – אין אישור לפרסם את השיר (קובי, 29.12.2026)'}
ALT = '''2387716838276059|פסנתרן מחייך ליד הקלידים, ולידו דפי תווים
2387716878276055|מתופף עם אוזניות מאחורי מערכת התופים
2387716901609386|זמרת שרה אל המיקרופון מול דפי המילים
2387716914942718|זמרת ונגנים בחזרה משותפת בחדר הבקרה
2387717034942706|זמר שר ומחזיק את דף המילים
2387717114942698|תמונה קבוצתית של הזמרים והנגנים באולפן
2387717128276030|זמר מול המיקרופון, דף מילים ביד
2387717134942696|זמרת, בסיסט ופסנתרן מנגנים יחד
2387717151609361|בסיסט ופסנתרן קוראים תווים בחדר הבקרה
2387717164942693|פסנתרן מנגן ליד עמדת המחשב
2387717171609359|שלושה מחייכים יחד באולפן, חבוקים
2388452468202496|עבודה מול המסך בחדר הבקרה
2388452534869156|תווים על מסך המחשב הנייד, וברקע חדר הבקרה
2388452598202483|גיטריסט מנגן בגיטרה אקוסטית על שטיח אדום
2388452621535814|דף התווים של "אולי היום יפגשו" – Anathema Se
2388452758202467|גיטריסט מנגן בגיטרה חשמלית מול התווים
2388452764869133|נגן בוזוקי בחדר ההקלטה, מבעד לזכוכית
2388452768202466|נגן בוזוקי מקליט עם אוזניות
2388452788202464|הקשבה עם דפי תווים על הברכיים
2390477278000015|סקסופוניסט בחדר ההקלטה, מבעד לזכוכית
2390477321333344|סקסופוניסט מקליט ליד פסנתר
2390477324666677|סקסופוניסט עומד מול המיקרופון
2390477334666676|תווים על מסך המחשב הנייד, וברקע ההקלטה
2390477381333338|שניים מחייכים ליד עמדת ההקלטה
2390477418000001|חלילן מקליט, מבעד לזכוכית
2390477428000000|גיטריסט עומד ומנגן בגיטרה חשמלית
2390477431333333|סקסופון סופרן מול המיקרופון
2390477547999988|תווים על המסך, וברקע סקסופוניסט מקליט
2390477647999978|נגן סקסופון סופרן על שטיח אדום
2390477711333305|סקסופוניסט מנגן מול דפי התווים
2390477714666638|חדר הבקרה, ומבעד לזכוכית חלילן מקליט
2390477737999969|סקסופוניסט וגיטריסט משוחחים בין הטייקים
2393062921074784|נגן בחדר ההקלטה מול עמדת התווים
2393062927741450|נגן בוזוקי, וראש הבוזוקי המעוטר מקרוב
2393062934408116|נגן בוזוקי והגוף המעוטר של הכלי
2393063234408086|תווים על הטאבלט, מאחורי הכתף של הנגן
2393063264408083|נגן בוזוקי מקליט באור עמום
2395791317468611|זמרת בחדר ההקלטה, מבעד לזכוכית
2395791320801944|זמרת עם אוזניות מציצה מאחורי המיקרופון
2395791357468607|זמרת וזמר מול המיקרופונים
2395791384135271|מיקרופוני ההקלטה מקרוב
2395791387468604|קלידים מקרוב, וברקע עבודה מול המסך
2395791457468597|זמרת וזמר צוחקים על הספה בהפסקה
2395791470801929|חדר הבקרה, ומבעד לזכוכית זמר מקליט
2395791480801928|זמרת וזמר מקליטים, והוא מניף יד
2395791484135261|זמרת וזמר מקליטים יחד, מבעד לזכוכית
2395791487468594|זמר מקליט עם דף מילים ביד
2395791490801927|שניים מחייכים למצלמה ומסמנים וי
2395791494135260|זמרת עם אוזניות ליד המיקרופון
2395791514135258|דף המילים של "אני אוהב אותך"
2396239677423775|אקורדיוניסט מקליט עם אוזניות
2396239744090435|אקורדיון אדום בחדר ההקלטה
2396239794090430|אקורדיוניסט מנגן מאחורי עמדת התווים
2396239797423763|מיקס מול המסך, ועל המדף פסל ראש'''
BANNER = [35, 51, 40, 15, 30, 44, 39, 2, 11, 34, 7, 42, 32, 53, 43, 14, 48, 16, 45, 54, 41, 1, 27, 19]

if len(sys.argv) > 1:
    from PIL import Image, ImageOps
    files = {f.name.split('_')[1]: f for f in Path(sys.argv[1]).glob('*.jpg')}
    alts = dict(l.split('|') for l in ALT.split('\n'))
    assert set(files) == set(alts) | set(SKIP), set(files) ^ (set(alts) | set(SKIP))
    out = root / 'public/images/greek-album/rec'
    out.mkdir(exist_ok=True)
    data = []
    for i, k in enumerate(sorted(alts), 1):
        im = ImageOps.exif_transpose(Image.open(files[k])).convert('RGB')
        for suf, h in [('s', 168), ('h420', 420)] + ([('h840', 840)] if i in BANNER else []):
            im.resize((round(im.width * h / im.height), h), Image.LANCZOS).save(out / f'rec-{i:02d}-{suf}.webp', quality=78, method=6)
        v = im.copy()
        v.thumbnail((1700, 1500), Image.LANCZOS)
        v.save(out / f'rec-{i:02d}-l.webp', quality=78, method=6)
        data.append({'src': f'/images/greek-album/rec/rec-{i:02d}', 'w': v.width, 'h': v.height, 'alt': alts[k]})
    (root / 'src/data/greekPhotos.json').write_text(json.dumps({'banner': [b - 1 for b in BANNER], 'photos': data}, ensure_ascii=False, indent=1) + '\n')
    print(len(data))
