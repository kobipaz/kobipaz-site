"""מפרק את הגרפיקה של "לילות לאדינו" (איור: עליזה אשכנזי חיון) לשכבות של העמוד.
שימוש: python3 scripts/make-ladino-art.py <לוגו עם נגן על הירח.jpg> <לוגו עם הסמטה.jpg>
דורש: pip install pillow opencv-python numpy
"""
import sys, os
import cv2, numpy as np
from PIL import Image

OUT = 'public/images/ladino/art'
os.makedirs(OUT, exist_ok=True)
logo = np.array(Image.open(sys.argv[1]).convert('RGB'))
town = np.array(Image.open(sys.argv[2]).convert('RGB'))

def up(im, s):
    return cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_LANCZOS4)

def trace(mask, s, ox, oy, eps):
    """קווי מתאר של מסכה (0-255, מוגדלת פי s) כ-path אחד, בקואורדינטות של התמונה המקורית"""
    cs, _ = cv2.findContours((mask > 127).astype('uint8'), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    d = ''
    for c in cs:
        if cv2.contourArea(c) < 1.2 * s * s: continue
        p = cv2.approxPolyDP(c, eps, True)[:, 0]
        d += 'M' + 'L'.join(f'{x / s + ox:.2f} {y / s + oy:.2f}' for x, y in p) + 'Z'
    return d

# --- הכותרת בווקטור ---
x0, y0, x1, y1 = 470, 295, 1034, 735
c = logo[y0:y1, x0:x1].astype(int)
orange = np.clip(c[..., 1] * 255 / 175, 0, 255) * (c[..., 0] - c[..., 2] > 40)
pink = np.clip(c[..., 0] * 255 / 229, 0, 255) * (c[..., 1] < 70) * (np.arange(y0, y1)[:, None] > 664)
orange[y0 * 0 + 664 - y0:] = 0
orange = np.where(np.arange(x0, x1) > 1027, 0, orange)
S = 6
po = trace(up(orange.astype('uint8'), S), S, x0, y0, 1.6)
pp = trace(up(pink.astype('uint8'), S), S, x0, y0, 1.4)
open(f'{OUT}/title.svg', 'w').write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="478 303 549 424"><path fill="#ffb03f" fill-rule="evenodd" d="{po}"/><path fill="#ec148a" fill-rule="evenodd" d="{pp}"/></svg>')

# --- נגן הגיטרה: הגוף מהירח, כפות הרגליים מהדמות הקטנה שבסמטה ---
S = 6
gx0, gy0, gx1, gy1 = 1070, 535, 1200, 785
body = np.zeros(((gy1 - gy0) * S, (gx1 - gx0) * S), 'float32')
g = up(255 - logo[gy0:gy1, gx0:gx1].max(axis=2), S).astype('float32')
top = (718 - gy0) * S
body[:top] = g[:top]
k = 0.358
small = 255 - np.clip((town[840:940, 1130:1190, 2].astype('float32') - 38) * 6.5, 0, 255)
M = np.float32([[S / k, 0, (1082 + (1130 - 1142) / k - gx0) * S], [0, S / k, (544 + (840 - 849) / k - gy0) * S]])
sm = cv2.GaussianBlur(cv2.warpAffine(small, M, body.shape[::-1], flags=cv2.INTER_CUBIC), (0, 0), 5)
body[top:] = sm[top:]
body = cv2.GaussianBlur(body, (0, 0), 1.5)
lab_n, lab, st, _ = cv2.connectedComponentsWithStats((body > 127).astype('uint8'))
body[lab != 1 + st[1:, 4].argmax()] = 0
pg = trace(body, S, gx0, gy0, 1.3)
open(f'{OUT}/guitarist.svg', 'w').write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="1078 540 112 238"><path fill="#000" fill-rule="evenodd" d="{pg}"/></svg>')

# --- הירח, בלי הגג שמסתיר את תחתיתו ---
cx, cy, r = 1323.5, 368.5, 199.5
m = town[160:580, 1115:1535].copy()
roof = np.zeros(m.shape[:2], 'uint8')
cv2.fillPoly(roof, [np.int32([(20, 366), (56, 366), (186, 378), (194, 409), (150, 420), (20, 420)])], 255)
oy, ox = np.mgrid[160:580, 1115:1535]
roof[np.hypot(ox - cx, oy - cy) > r - 4] = 255   # גם השוליים, כדי שהשחור שמסביב לא ייזל פנימה
m = cv2.inpaint(m, roof, 9, cv2.INPAINT_TELEA)
yy, xx = np.mgrid[0:1000, 0:1000]
A = np.float32([[1000 / (2 * r), 0, -(cx - r - 1115) * 1000 / (2 * r)], [0, 1000 / (2 * r), -(cy - r - 160) * 1000 / (2 * r)]])
mm = cv2.warpAffine(m, A, (1000, 1000), flags=cv2.INTER_CUBIC)
al = np.clip(494 - np.hypot(xx - 499.5, yy - 499.5), 0, 1) * 255
Image.fromarray(np.dstack([mm, al.astype('uint8')])).save(f'{OUT}/moon.webp', quality=86)

# --- הסמטה ---
X0, Y0, X1, Y1, S = 340, 524, 1540, 954, 2
P = lambda pts, s=S: np.int32([((x - X0) * s * 16, (y - Y0) * s * 16) for x, y in pts])
t = up(town[Y0:Y1, X0:X1], S)
fill = lambda pts, col: cv2.fillPoly(t, [P(pts)], col, cv2.LINE_AA, 4)
line = lambda pts, col, w: cv2.polylines(t, [P(pts)], False, col, w, cv2.LINE_AA, 4)
# בלי הירח ושאריות הכיתוב
fill([(1100, 520), (1170, 520), (1170.5, 529.6), (1295, 542.6), (1303, 564.5), (1287, 563.5), (1284, 580), (1300, 596), (1545, 596), (1545, 520)], (0, 0, 0))
fill([(335, 520), (962, 520), (962, 574), (335, 574)], (0, 0, 0))
# בלי הנגן: הוא שכבה נפרדת שהולכת ברחוב
at = lambda x, y: tuple(int(v) for v in town[y, x])
fill([(1140.8, 842), (1172, 842), (1168.5, 903.5), (1140.8, 905.5)], at(1158, 843))
fill([(1172, 842), (1184, 842), (1184, 902), (1168.5, 903.5)], at(1183, 880))
fill([(1137, 906.5), (1184, 902.5), (1184, 932), (1137, 934.5)], at(1190, 915))
line([(1172.6, 840), (1168.6, 903.4)], (235, 235, 240), 2)
line([(1138, 906), (1184, 902)], (225, 225, 232), 2)
# בלי האור בשלושת החלונות הקטנים, כדי שרק חלונות של שירים יהיו מוארים
sub = t[(724 - Y0) * S:(757 - Y0) * S, (1076 - X0) * S:(1168 - X0) * S].astype('float32')
warm = np.clip((sub[..., 0] - sub[..., 2] - 25) / 40, 0, 1)[..., None]
sub[:] = sub * (1 - warm) + np.float32([112, 108, 140]) * warm
t[(724 - Y0) * S:(757 - Y0) * S, (1076 - X0) * S:(1168 - X0) * S] = sub

# עשרת חלונות השירים, מימין לשמאל. חייב להתאים ל-WINDOWS ב-src/components/stage/LadinoStreet.astro
WINDOWS = [(1378, 648, 1406, 708), (1281, 847, 1304, 887), (1217, 555, 1241, 605), (1202, 638, 1276, 676), (1193, 847, 1216, 887),
           (985, 833, 1026, 881), (883, 715, 909, 775), (803, 784, 832, 839), (711, 695, 740, 761), (500, 752, 524, 805)]
for i, (a, b, c_, d) in enumerate(WINDOWS):
    mask = np.zeros(t.shape[:2], 'uint8')
    w = c_ - a
    if i == 3:
        for q in (a, a + w / 2): cv2.ellipse(mask, (int((q + w / 4 - X0) * S), int((b + 18 - Y0) * S)), (int(w / 4 * S), 18 * S), 0, 0, 360, 255, -1)
        cv2.rectangle(mask, (int((a - X0) * S), (b + 18 - Y0) * S), ((c_ - X0) * S, (d - Y0) * S), 255, -1)
    elif i == 5:
        cv2.rectangle(mask, ((a + 1 - X0) * S, (b + 2 - Y0) * S), ((c_ - 2 - X0) * S, (d - Y0) * S), 255, -1)
    else:
        cv2.ellipse(mask, (int(((a + c_) / 2 - X0) * S), int((b + w / 2 - Y0) * S)), (int(w / 2 * S), int(w / 2 * S)), 0, 0, 360, 255, -1)
        lean = 4 if i in (0, 2) else 0
        cv2.fillPoly(mask, [P([(a, b + w / 2), (c_, b + w / 2), (c_ - lean, d), (a - lean, d)]) // 16], 255)
    f = cv2.GaussianBlur(mask, (0, 0), 1).astype('float32') / 255
    im = t.astype('float32')
    L = im.mean(axis=2)
    sat = im.max(axis=2) - im.min(axis=2)
    glass = np.clip((L - 45) / 30, 0, 1) * np.clip((222 - L) / 22, 0, 1)   # לא הסורגים ולא קווי המתאר
    if i == 9: glass = np.clip((L - 45) / 30, 0, 1) * np.clip((205 - L) / 22, 0, 1)
    v = np.clip((np.arange(t.shape[0]) / S + Y0 - b) / (d - b), 0, 1)[:, None, None]
    amber = np.float32([255, 214, 110]) * (1 - v) + np.float32([255, 160, 40]) * v
    a_ = (glass * f)[..., None]
    t = (im * (1 - a_) + amber * a_).clip(0, 255).astype('uint8')
Image.fromarray(t).save(f'{OUT}/street-2400.webp', quality=88, method=6)
Image.fromarray(t).resize((1200, 430), 1).save(f'{OUT}/street-1200.webp', quality=86, method=6)
# הכרזה המלאה, לתמונת השיתוף
Image.fromarray(town[60:1010, 60:1860]).save(f'{OUT}/poster-1800.webp', quality=88)
