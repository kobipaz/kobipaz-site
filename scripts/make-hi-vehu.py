#!/usr/bin/env python3
# היא והוא וההיא + הכתבה במלאבס. הרצה: python3 -I scripts/make-hi-vehu.py <כרזה> <כתבה עמ 38-39> <כתבה עמ 40>
# פס פרטי הקשר של ההפקה בפינה הימנית העליונה מוסר: השטח מתמלא בגוון הקיר שמתחתיו ומשמאלו. האנשים לא משתנים.
import sys
import numpy as np
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB')
W, H = im.size
a = np.asarray(im).astype(float)
x0, y1 = 1610, 104
blur = np.asarray(im.filter(ImageFilter.GaussianBlur(14))).astype(float)
row = blur[y1 + 40, x0:W]                      # גוון הקיר מתחת לפס
col = blur[0:y1, x0 - 40]                      # גוון הקיר משמאל לפס
fill = row[None, :, :] + (col - blur[y1 + 40, x0 - 40])[:, None, :] * np.linspace(1, .6, W - x0)[None, :, None]
grain = a[y1 + 2:2 * y1 + 2, x0 - 0:W] - blur[y1 + 2:2 * y1 + 2, x0:W]
fill = fill + grain
m = np.ones((y1, W - x0)); f = 24
m[:, :f] *= np.linspace(0, 1, f)[None, :]; m[-10:, :] *= np.linspace(1, 0, 10)[:, None]
a[0:y1, x0:W] = a[0:y1, x0:W] * (1 - m[..., None]) + fill * m[..., None]
im = Image.fromarray(a.clip(0, 255).astype('uint8'))
o = 'public/images/hi-vehu-vehahi/'
for w in (1024, 2048):
    im.resize((w, round(H * w / W)), Image.LANCZOS).save(f'{o}poster-{w}.webp', quality=84, method=6)
c = im.crop((114, 0, 1934, H))
for w in (400, 800):
    c.resize((w, w * 3 // 4), Image.LANCZOS).save(f'{o}card-{w}.webp', quality=82, method=6)
p = Image.open(sys.argv[2]).convert('RGB').crop((0, 0, 2048, 1450))
p.save('public/images/press/melabes-2016-2048.webp', quality=84, method=6)
p.resize((1100, round(1450 * 1100 / 2048)), Image.LANCZOS).save('public/images/press/melabes-2016-1100.webp', quality=82, method=6)
q = Image.open(sys.argv[3]).convert('RGB').crop((100, 0, 2048, 1560))
q.save('public/images/press/melabes-2016-b-1948.webp', quality=84, method=6)
q.resize((900, round(1560 * 900 / 1948)), Image.LANCZOS).save('public/images/press/melabes-2016-b-900.webp', quality=82, method=6)
