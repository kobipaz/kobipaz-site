#!/usr/bin/env python3
"""ארץ טרופית יפה: האיורים (חיתוך לינול: צורות שטוחות, פסים וטבעות, קווים שחורים) ותמונות הבאנר והאלבום.
הרצה:  python3 scripts/make-tropical-art.py [תיקיית התמונות]
בלי תיקייה נוצרים רק האיורים. הפלט: public/images/tropical/art, public/images/tropical/show, src/data/tropicalPhotos.json.
האיורים מקוריים: צמחייה, פרחים וכלי נגינה. הרוזטה של הגיטרה היא השמש."""
import json, math, random, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
INK, MUS, YEL, ORG, RED = '#17120e', '#e9a820', '#f6c945', '#e4611f', '#b5381c'
OLV, GRN, LIM, PUR, PNK, CRM = '#77861c', '#2c5b33', '#b4b52c', '#6d3f80', '#ea9cb2', '#f5e8c8'
uid = 0


def n(v): return f'{v:.1f}'.rstrip('0').rstrip('.')


def leaf(x, y, L, W, a, c1, c2, k=9, slant=.55):
    """עלה בננה: x,y = הבסיס, a = כיוון (0 = למעלה)."""
    global uid
    uid += 1
    d = f'M0 0C{n(-W*.62)} {n(-L*.25)} {n(-W*.5)} {n(-L*.75)} 0 {n(-L)}C{n(W*.5)} {n(-L*.75)} {n(W*.62)} {n(-L*.25)} 0 0Z'
    s = ''
    step = L / k
    for i in range(-1, k + 1):
        y0, t, r = -i * step, step * .48, W * slant
        for sg in (-1, 1):
            s += f'M0 {n(y0)}L{n(sg*W)} {n(y0-r-step*.4)}v{n(-t)}L0 {n(y0-t)}Z'
    return (f'<g transform="translate({n(x)} {n(y)}) rotate({n(a)})"><clipPath id="c{uid}"><path d="{d}"/></clipPath>'
            f'<path d="{d}" fill="{c1}" stroke="{INK}" stroke-width="9" stroke-linejoin="round"/>'
            f'<path d="{s}" fill="{c2}" clip-path="url(#c{uid})"/>'
            f'<path d="M0 0V{n(-L*.93)}" stroke="{INK}" stroke-width="5" stroke-linecap="round"/></g>')


def fern(x, y, L, a, c, k=8, w=46):
    s = f'<path d="M0 0V{n(-L)}" stroke="{INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0V{n(-L)}" stroke="{c}" stroke-width="5" stroke-linecap="round"/>'
    for i in range(k):
        y0 = -L * (i + .6) / k
        q = w * (1 - .62 * i / k)
        for sg in (-1, 1):
            s += f'<ellipse cx="{n(sg*q*.62)}" cy="{n(y0-q*.3)}" rx="{n(q*.58)}" ry="{n(q*.2+3)}" transform="rotate({-sg*32} {n(sg*q*.62)} {n(y0-q*.3)})" fill="{c}" stroke="{INK}" stroke-width="5"/>'
    s += f'<ellipse cx="0" cy="{n(-L-10)}" rx="7" ry="16" fill="{c}" stroke="{INK}" stroke-width="5"/>'
    return f'<g transform="translate({n(x)} {n(y)}) rotate({a})">{s}</g>'


def fan(x, y, R, a, cols, k=11, spread=170):
    """כף דקל: להבים מסביב לנקודה אחת."""
    s = ''
    for i in range(k):
        t = -spread / 2 + spread * i / (k - 1)
        w = R * math.radians(spread / k) * .46
        s += f'<path transform="rotate({n(t)})" d="M0 0L{n(-w)} {n(-R*.78)}L0 {n(-R)}L{n(w)} {n(-R*.78)}Z" fill="{cols[i%len(cols)]}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
    return f'<g transform="translate({n(x)} {n(y)}) rotate({a})">{s}<circle r="{n(R*.13)}" fill="{INK}"/></g>'


def ring(r, c, w): return f'<circle r="{n(r)}" fill="none" stroke="{c}" stroke-width="{n(w)}"/>'


def dots(r, k, q, c): return ''.join(f'<circle cx="{n(r*math.cos(2*math.pi*i/k))}" cy="{n(r*math.sin(2*math.pi*i/k))}" r="{n(q)}" fill="{c}"/>' for i in range(k))


def petals(r0, r1, k, c, w=.8, off=0):
    m = (r0 + r1) / 2
    b = m * math.pi / k * w
    return ''.join(f'<path transform="rotate({n(360*(i+off)/k)})" d="M0 {n(-r0)}C{n(-b*1.5)} {n(-m)} {n(-b)} {n(-r1)} 0 {n(-r1)}C{n(b)} {n(-r1)} {n(b*1.5)} {n(-m)} 0 {n(-r0)}Z" fill="{c}"/>' for i in range(k))


def tri(r0, r1, k, c):
    b = r0 * math.pi / k * .82
    return ''.join(f'<path transform="rotate({n(360*i/k)})" d="M{n(-b)} {n(-r0)}L0 {n(-r1)}L{n(b)} {n(-r0)}Z" fill="{c}"/>' for i in range(k))


def rosette(R, hole=True, disc=INK):
    """שמש שהיא רוזטה של גיטרה."""
    s = f'<circle r="{n(R)}" fill="{disc}"/>' + tri(R*.83, R*.985, 28, ORG) + ring(R*.79, YEL, R*.045)
    s += petals(R*.5, R*.75, 16, MUS) + petals(R*.56, R*.7, 16, RED, .42) + ring(R*.47, CRM, R*.03) + dots(R*.41, 24, R*.024, ORG) + ring(R*.345, PUR, R*.045)
    if hole:
        s += f'<circle r="{n(R*.29)}" fill="{INK}"/>'
    return s


def strings(R, L, gap): return ''.join(f'<path d="M{n((i-2.5)*gap)} {n(-L)}V{n(L)}" stroke="{CRM}" stroke-width="2"/>' for i in range(6))


def flower(x, y, R, c1, c2, k=8, a=0):
    s = f'<circle r="{n(R*1.04)}" fill="{INK}"/>' + petals(R*.2, R, k, c1, .86) + petals(R*.34, R*.8, k, c2, .4)
    s += f'<circle r="{n(R*.27)}" fill="{INK}"/><circle r="{n(R*.2)}" fill="{YEL}"/>' + dots(R*.11, 6, R*.034, INK)
    return f'<g transform="translate({n(x)} {n(y)}) rotate({a})">{s}</g>'


def guitar(x, y, s, a=0, body=ORG, edge=YEL):
    b = 'M0 -128C44 -128 66 -104 62 -72C59 -50 52 -42 58 -20C66 2 96 14 96 62C96 112 54 136 0 136C-54 136 -96 112 -96 62C-96 14 -66 2 -58 -20C-52 -42 -59 -50 -62 -72C-66 -104 -44 -128 0 -128Z'
    g = f'<path d="{b}" fill="{edge}" stroke="{INK}" stroke-width="22" stroke-linejoin="round"/><path d="{b}" fill="{edge}"/><path d="{b}" transform="translate(0 2) scale(.87)" fill="{body}" stroke="{INK}" stroke-width="6"/>'
    g += ''.join(f'<path d="M{v} 40q{-v*.25} 34 0 68" fill="none" stroke="{INK}" stroke-width="4" opacity=".85"/>' for v in (-66, -54, 54, 66))
    g += f'<path d="M-13 -30V-330H13V-30Z" fill="{RED}" stroke="{INK}" stroke-width="7"/>'
    g += ''.join(f'<path d="M-13 {-150-i*27}H13" stroke="{YEL}" stroke-width="3"/>' for i in range(7))
    g += f'<path d="M-15 -326L-24 -400H24L15 -326Z" fill="{MUS}" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>'
    g += ''.join(f'<circle cx="{sg*30}" cy="{yy}" r="7" fill="{CRM}" stroke="{INK}" stroke-width="4"/>' for sg in (-1, 1) for yy in (-345, -365, -385))
    g += f'<g transform="translate(0 -18)">{ring(33, CRM, 5)}{ring(40, INK, 5)}<circle r="29" fill="{INK}"/></g><path d="M-36 82H36V94H-36Z" fill="{INK}"/>'
    g += ''.join(f'<path d="M{n((i-2.5)*3.6)} 86V-330" stroke="{CRM}" stroke-width="1.2"/>' for i in range(6))
    return f'<g transform="translate({n(x)} {n(y)}) rotate({a}) scale({s})">{g}</g>'


def svg(name, w, h, body, bg=None):
    # גבול מעט לא חלק, כמו חיתוך ביד
    out = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><filter id="r" x="0" y="0" width="100%" height="100%">'
           f'<feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>'
           + (f'<path d="M0 0H{w}V{h}H0Z" fill="{bg}"/>' if bg else '') + f'<g filter="url(#r)">{body}</g></svg>')
    p = root / 'public/images/tropical/art'
    p.mkdir(parents=True, exist_ok=True)
    (p / f'{name}.svg').write_text(out)


def at(x, y, s): return f'<g transform="translate({n(x)} {n(y)})">{s}</g>'


def undergrowth(w, h, seed, tall=1.0):
    """צמחייה לאורך התחתית."""
    r = random.Random(seed)
    pal = [(GRN, LIM), (OLV, YEL), (PUR, PNK), (GRN, OLV), (RED, ORG)]
    s, x, i = '', -10, 0
    while x < w + 30:
        c = pal[i % len(pal)]
        s += leaf(x, h + 26, r.uniform(150, 215) * tall, r.uniform(66, 88), (x - w / 2) / w * 46 + r.uniform(-9, 9), *c, k=8)
        x += r.uniform(46, 60)
        i += 1
    return s


# ---- אריחי הבאנר, גובה 420 ----
svg('tile-sun', 420, 420, at(210, 180, rosette(168) + strings(0, 48, 8)) + undergrowth(420, 420, 3, .78), MUS)
svg('tile-leaves', 280, 420, leaf(70, 450, 330, 120, -8, GRN, LIM, 12) + leaf(215, 455, 400, 128, 7, PUR, PNK, 13)
    + leaf(140, 460, 250, 110, 1, OLV, YEL, 9) + leaf(10, 470, 200, 90, 10, RED, ORG, 8) + leaf(280, 470, 190, 90, -10, GRN, LIM, 8)
    + flower(76, 74, 44, ORG, YEL, 9), CRM)
svg('tile-guitar', 300, 420, leaf(20, 440, 300, 104, -6, GRN, LIM, 11) + leaf(284, 440, 310, 104, 6, OLV, YEL, 11)
    + guitar(150, 284, .82, 0) + leaf(60, 460, 150, 74, -14, PUR, PNK, 7) + leaf(246, 460, 150, 74, 14, RED, YEL, 7), PNK)
svg('tile-flowers', 300, 420, leaf(150, 440, 400, 120, 0, GRN, OLV, 13) + leaf(40, 440, 220, 90, -12, GRN, LIM, 8) + leaf(265, 440, 230, 90, 12, GRN, LIM, 8)
    + flower(92, 112, 78, RED, PNK, 8, 10) + flower(214, 214, 74, PUR, ORG, 10) + flower(88, 318, 66, MUS, RED, 7), YEL)
svg('tile-fans', 360, 420, fan(180, 236, 218, 0, [ORG, YEL], 13, 190) + fan(62, 412, 168, -16, [GRN, LIM], 11) + fan(302, 416, 172, 18, [PUR, PNK], 11)
    + fan(182, 446, 128, 0, [OLV, CRM], 9, 160), RED)

# ---- פס מסגרת חוזר ----
svg('border', 120, 28, ''.join(f'<path d="M{x} 28a26 24 0 0 1 52 0Z" fill="{c}"/><path d="M{x+12} 28a14 13 0 0 1 28 0Z" fill="{INK}"/><path d="M{x+18} 28a8 8 0 0 1 16 0Z" fill="{d}"/>' for x, c, d in ((4, ORG, YEL), (64, OLV, PNK))))

# ---- ארבעת השירים: רקע + שכבה שזזה. 520 על 640, הנושא במרכז כדי שיישאר גם בפס צר ----
W, H = 520, 640
sides = lambda s, t=1: leaf(-6, H+20, 330*t, 120, 6, GRN, LIM, 11) + leaf(W+6, H+20, 330*t, 120, -6, GRN, LIM, 11) + leaf(96, H+30, 230*t, 100, -8, PUR, PNK, 9) + leaf(W-96, H+30, 230*t, 100, 8, PUR, PNK, 9)
svg('song-1', W, H, fan(260, 330, 330, 0, [RED, MUS], 17, 250) + sides(1) + guitar(260, 408, 1.04) + leaf(180, H+36, 130, 70, -16, OLV, YEL, 6) + leaf(340, H+36, 130, 70, 16, OLV, YEL, 6), ORG)
svg('song-2', W, H, undergrowth(W, H, 9, 1.05), MUS)
num = ''.join(f'<path transform="rotate({i*30})" d="M0 -150V{-132 if i%3 else -118}" stroke="{INK}" stroke-width="{6 if i%3 else 11}"/>' for i in range(12))
svg('song-2-sun', 440, 440, at(220, 220, f'<circle r="216" fill="{INK}"/>' + tri(176, 212, 30, ORG) + petals(150, 178, 30, PNK) + f'<circle r="158" fill="{YEL}"/>' + num))
hand = lambda L, w, c: f'<path d="M{-w} 0L{n(-w*.6)} {-L}H{n(w*.6)}L{w} 0Z" fill="{c}" stroke="{INK}" stroke-width="4"/>'
svg('song-2-hand', 440, 440, at(220, 220, hand(120, 8, RED) + f'<circle r="16" fill="{INK}"/><circle r="7" fill="{YEL}"/>'))
house = (f'<path d="M150 330H370V560H150Z" fill="{CRM}" stroke="{INK}" stroke-width="10"/>'
         + ''.join(f'<path d="M150 {y}H370" stroke="{INK}" stroke-width="3"/>' for y in range(352, 560, 22))
         + f'<path d="M260 196L404 340H116Z" fill="{RED}" stroke="{INK}" stroke-width="10" stroke-linejoin="round"/>'
         + ''.join(f'<path d="M{260-k} {196+k}H{260+k}" stroke="{ORG}" stroke-width="9"/>' for k in range(30, 140, 22))
         + f'<path d="M220 560V440a40 40 0 0 1 80 0V560Z" fill="{PUR}" stroke="{INK}" stroke-width="8"/><path d="M260 404V560" stroke="{PNK}" stroke-width="4"/>'
         + ''.join(f'<path d="M{x} 384h34v46h-34Z" fill="{YEL}" stroke="{INK}" stroke-width="7"/><path d="M{x+17} 384v46M{x} 407h34" stroke="{INK}" stroke-width="4"/>' for x in (170, 316)))
svg('song-3', W, H, leaf(110, 560, 470, 150, -13, GRN, LIM, 14) + leaf(410, 560, 470, 150, 13, GRN, LIM, 14) + leaf(260, 400, 380, 130, 0, OLV, YEL, 12) + house
    + undergrowth(W, H, 5, .58) + flower(66, 470, 40, ORG, YEL, 8) + flower(456, 480, 40, RED, PNK, 8), PNK)
cloud = ''.join(f'<g transform="translate({x} {y})"><circle r="{r}" fill="{INK}"/>{ring(r*.82,c,r*.16)}{ring(r*.52,CRM,r*.16)}<circle r="{n(r*.26)}" fill="{c}"/></g>' for x, y, r, c in ((60, 62, 86, PNK), (460, 62, 86, PNK), (176, 50, 98, ORG), (344, 50, 98, ORG), (260, 76, 108, MUS)))
svg('song-4', W, H, undergrowth(W, H, 12, 1.0), PUR)
svg('song-4-cloud', W, 200, cloud)
rain = ''
for i in range(9):          # אריח של 320 שחוזר בלי תפר
    for j in range(2):
        x, y = 30 + i * 58, (j * 160 + (i % 2) * 80 + 40)
        rain += f'<path d="M{x} {y-34}C{x-20} {y-2} {x-15} {y+20} {x} {y+20}C{x+15} {y+20} {x+20} {y-2} {x} {y-34}Z" fill="{[CRM,YEL,PNK][(i+j)%3]}" stroke="{INK}" stroke-width="5"/><path d="M{x-6} {y+4}q6 9 12 0" fill="none" stroke="{INK}" stroke-width="3"/>'
svg('song-4-rain', W, 320, rain)

# ---- התמונות ----
if len(sys.argv) > 1:
    from PIL import Image, ImageOps
    SHOTS = [  # הסדר: צילום רחב, תקריב, קבוצה – לסירוגין
        ('Mila090126N_051.jpg', 'המנצחים על הבמה, שרים ומנגנים בחולצות טרופיות'),
        ('DSC04147.jpg', 'קובי פז שר ומנגן בגיטרה קלאסית'),
        ('DSC04637.jpg', 'שלוש זמרות עם פרחים בשיער'),
        ('DSC05256.jpg', 'שני זמרים בחולצות פרחוניות'),
        ('DSC04355.jpg', 'זמרים וזמרות בשורה על הבמה, והנגנים מאחוריהם'),
        ('DSC04887.jpg', 'קובי פז מנגן ביוקללה, וזמרת לצידו'),
        ('DSC05379.jpg', 'זמר יושב ליד המיקרופון, זרועו פתוחה לקהל'),
        ('DSC04499.jpg', 'שלושה זמרים שרים, אחת מהם מרימה יד'),
        ('DSC04907.jpg', 'זמר וזמרת בדואט, פנים אל פנים'),
        ('DSC04181.jpg', 'ארבעה זמרים וגיטרות באור סגול, קובי פז ביניהם'),
        ('DSC05432.jpg', 'קלידן בכובע קש שר ליד הקלידים'),
        ('DSC05362.jpg', 'שני זמרים צוחקים ושרים'),
        ('DSC05006.jpg', 'קובי פז שר ומנגן בגיטרה, מקרוב'),
        ('DSC04933.jpg', 'זמר וזמרת שרים באור כחול'),
        ('DSC05074.jpg', 'זמר מצביע אל הקהל'),
        ('DSC04495.jpg', 'כל הזמרים והזמרות בשורה אחת על הבמה'),
        ('DSC05305.jpg', 'שני זמרים שרים זה לזה'),
        ('DSC05446 2.jpg', 'קובי פז מנגן ושר עם שלושה מחברי המופע'),
        ('DSC05391.jpg', 'הקהל עומד, שר ומוחא כפיים'),
    ]
    out = root / 'public/images/tropical/show'
    out.mkdir(parents=True, exist_ok=True)
    data = []
    for i, (f, alt) in enumerate(SHOTS, 1):
        im = ImageOps.exif_transpose(Image.open(Path(sys.argv[1]) / f)).convert('RGB')
        for h in (420, 840):
            im.resize((round(im.width * h / im.height), h), Image.LANCZOS).save(out / f'show-{i:02d}-h{h}.webp', quality=80, method=6)
        v = im.copy()
        v.thumbnail((1900, 1900), Image.LANCZOS)
        v.save(out / f'show-{i:02d}-l.webp', quality=82, method=6)
        data.append({'src': f'/images/tropical/show/show-{i:02d}', 'w': v.width, 'h': v.height, 'alt': alt})
    (root / 'src/data/tropicalPhotos.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
    print(len(data), 'תמונות')
