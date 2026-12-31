# תמונת השיתוף של הגלריה: שתי שורות תמונות שלמות, 1200x630 → public/og/gallery.jpg
from PIL import Image
rows = [['lia-koenig', 'gabi-berlin', 'uzi-fox'], ['ran-eliran-shuli-natan-2', 'talma-aligon-rose', 'yair-klinger']]
W, H, G = 1200, 630, 8
c = Image.new('RGB', (W, H), '#111')
ims = [[Image.open(f'public/images/artists/{n}-800.webp').convert('RGB') for n in r] for r in rows]
hs = [(W - G * (len(r) + 1)) / sum(i.width / i.height for i in r) for r in ims]
k = min(1, (H - 3 * G) / sum(hs))
y = (H - sum(hs) * k - G) / 2
for r, h in zip(ims, hs):
    h *= k
    x = (W - sum(i.width / i.height * h for i in r) - G * (len(r) - 1)) / 2
    for i in r:
        w = i.width / i.height * h
        c.paste(i.resize((round(w), round(h)), Image.LANCZOS), (round(x), round(y)))
        x += w + G
    y += h + G
c.save('public/og/gallery.jpg', quality=86)
