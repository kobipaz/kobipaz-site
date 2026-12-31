"""התמונות של באנר "אחד משלנו": המרה ל-WebP בלבד, בלי חיתוך ובלי תיקוני צבע.
הרצה: python3 scripts/make-echad-mishelanu.py <תיקיית "אחד משלנו - תמונות">"""
import sys, glob, re
from PIL import Image
for f in glob.glob(f'{sys.argv[1]}/*.jpg'):
    n = int(re.search(r'(\d+)\.jpg$', f)[1])
    Image.open(f).convert('RGB').save(f'public/images/echad-mishelanu/scene-{n:02d}.webp', quality=84, method=6)
