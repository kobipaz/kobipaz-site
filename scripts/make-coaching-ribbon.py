"""פס התמונות של "הדרכת הרכבים": תיקוני אור, צבע, רעש וחדות בלבד. בלי חיתוך ובלי שינוי של מה שרואים בתמונה.
הרצה: python3 scripts/make-coaching-ribbon.py <תיקיית "הרכבים מוזיקליים">"""
import sys, glob
import cv2, numpy as np
from PIL import Image, ImageOps

# קובץ: (gamma: מעל 1 מבהיר, CLAHE: ניגודיות מקומית, רעש, צבע, איזון לבן 0–1, הורדת אור שרוף)
PICKS = [
    ('468480786', 1.15, .8, 3, 1.02, 0, 0), ('133619926', 1.45, 1.0, 4, 1.15, .6, 0), ('78676556', 1.25, .8, 4, 1.05, .2, .1),
    ('476144917', 1.25, .8, 3, 1.05, .2, 0), ('178869521', 1.2, 1.0, 4, 1.18, .8, 0), ('30762797', 1.12, 0, 5, 1.0, 0, 0),
    ('724980143', 1.3, 0, 4, 1.0, 0, 0), ('471786398', 1.2, 1.2, 4, 1.15, .3, .25), ('515713129', 1.2, .8, 3, 1.0, .4, 0),
    ('471469880', 1.2, .8, 5, 1.05, .2, 0), ('94495385', 1.3, .8, 4, 1.05, .2, .1), ('45793341', 1.25, .8, 2, 1.0, .5, 0),
    ('494695660', 1.5, 0, 5, 1.05, 0, 0), ('50100607', 1.3, .8, 5, 1.15, .7, 0),
]
src = sys.argv[1]
for n, (key, gamma, clahe, noise, sat, wb, hl) in enumerate(PICKS, 1):
    im = ImageOps.exif_transpose(Image.open(glob.glob(f'{src}/{key}*')[0])).convert('RGB')
    a = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)
    a = cv2.fastNlMeansDenoisingColored(a, None, noise, noise + 2, 5, 15).astype(np.float32)
    if wb:  # אפור ממוצע, חלקי
        m = np.array([np.mean(a[..., c][(a.max(2) < 245)]) for c in range(3)])
        a *= 1 + wb * (m.mean() / m - 1)
    a = np.clip(a, 0, 255).astype(np.uint8)
    L, A, B = cv2.split(cv2.cvtColor(a, cv2.COLOR_BGR2LAB))
    l = L.astype(np.float32) / 255
    t = np.clip((l - .04) / .14, 0, 1)  # השחורים נשארים שחורים, כדי שלא יופיעו כתמים
    l = l * (1 - t) + l ** (1 / gamma) * t
    if hl: l = np.where(l > .7, .7 + (l - .7) * (1 - hl), l)
    L2 = (np.clip(l, 0, 1) * 255).astype(np.uint8)
    if clahe: L2 = cv2.addWeighted(L2, .7, cv2.createCLAHE(clahe, (4, 4)).apply(L2), .3, 0)
    A, B = [np.clip((x.astype(np.float32) - 128) * sat + 128, 0, 255).astype(np.uint8) for x in (A, B)]
    a = cv2.cvtColor(cv2.merge([L2, A, B]), cv2.COLOR_LAB2BGR)
    out = Image.fromarray(cv2.cvtColor(a, cv2.COLOR_BGR2RGB))
    w = round(out.width * 400 / out.height)
    for h in (400, 800):
        o = out.resize((w * h // 400, h), Image.LANCZOS)
        g = np.array(o).astype(np.float32); blur = cv2.GaussianBlur(g, (0, 0), 1.0)
        o = Image.fromarray(np.clip(g + .45 * (g - blur), 0, 255).astype(np.uint8))
        o.save(f'public/images/coaching/coaching-{n:02d}-h{h}.webp', quality=84)
