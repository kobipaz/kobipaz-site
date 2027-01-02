"""תמונות שקובי שלח בשיחה לאלבום "באולפן" (לא מתיקיית ה-Dropbox).
הרצה: python3 scripts/make-studio-extra.py <תמונה> <תמונה> ...
בלי חיתוך, WebP, עד 640 (t) ועד 1600 (l). ממשיך את המספור של extra-NN ומוסיף ל-src/data/gallery/studio-extra.json.
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageOps
ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data/gallery/studio-extra.json'
rows = json.loads(DATA.read_text()) if DATA.exists() else []
for f in sys.argv[1:]:
    name = f'extra-{len(rows) + 1:02d}'
    src = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    for tag, box, q in (('t', 640, 78), ('l', 1600, 82)):
        im = src.copy(); im.thumbnail((box, box), Image.LANCZOS)
        im.save(ROOT / f'public/images/guitar-studio/{name}-{tag}.webp', quality=q, method=6)
    rows.append([name, *im.size])
DATA.write_text(json.dumps(rows) + '\n')
