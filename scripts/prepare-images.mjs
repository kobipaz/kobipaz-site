// הכנת תמונות לאתר מתוך ~/media/kobipaz (המקור – קריאה בלבד, לא כותבים שם כלום).
// הקטנה בלבד, בלי חיתוך (fit: inside), בלי הגדלה, בפורמט WebP. המידע הנלווה (EXIF, כולל מיקום) מוסר.
// הרצה: node scripts/prepare-images.mjs [שם-עמוד]
// הפלט: public/images/<page>/<name>-<width>.webp
import sharp from 'sharp';
import { mkdir, access, readdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const SRC = path.join(homedir(), 'media', 'kobipaz');
const OUT = path.join(import.meta.dirname, '..', 'public', 'images');

// לכל עמוד: קובץ מקור → שם באנגלית, ורוחבי יעד (1x ו-2x לגודל התצוגה בעיצוב)
const pages = {
  yoshvim: {
    dir: 'יושבים על הגדר - הופעות',
    widths: [534, 1068], // באנר רץ: 534×300 במחשב, 356×200 בטלפון
    files: {
      'נוקטורנו לייב ירושלים.png': 'nocturno-jerusalem',
      'שוהם.jpeg': 'shoham',
      'שרת פתח תקווה.jpeg': 'sharet-petah-tikva', // הומר מ-HEIC על ידי קובי
    },
  },
  // גלריה – "בין האמנים איתם עבדתי": עמודות של כ-400px, גובה לפי התמונה (בלי חיתוך)
  artists: {
    dir: 'אומנים איתם עבדתי',
    widths: [400, 800],
    files: {
      'קובי אריאלי.jpeg': 'kobi-arieli', // הומר מ-HEIC על ידי קובי
      'גבי ברלין.tiff': 'gabi-berlin',
      'חיים רומנו.tiff': 'haim-romano',
      'ישראל גוריון.tiff': 'israel-gurion',
      'נירה רבינוביץ׳.tiff': 'nira-rabinovich',
      'אפי נצר רן אלירן.tiff': 'efi-netzer-ran-eliran',
      'רן אלירן שולי נתן 1.tiff': 'ran-eliran-shuli-natan-1',
      'יאיר קלינגר.tiff': 'yair-klinger',
      'ליא קניג.png': 'lia-koenig',
      'תלמה אליגון רוז.tiff': 'talma-aligon-rose',
      'נעמי פולני.tiff': 'naomi-polani',
      'עוזי פוקס.tiff': 'uzi-fox',
      'רן אלירן.tiff': 'ran-eliran',
      'רן אלירן שולי נתן 2.tiff': 'ran-eliran-shuli-natan-2',
      'שרה׳לה שרון.tiff': 'sarale-sharon',
      'אבשלום קור.jpg': 'avshalom-kor',
      'להקת האחים והאחיות.jpg': 'haachim-vehaachayot',
    },
  },
};

// באנרים רצים: גובה קבוע ורוחב לפי התמונה – מקטינים לפי גובה (heights במקום widths).
// files יכול להיות 'auto': כל התמונות בתיקייה, לפי סדר השם, בשם <prefix>-01, -02...
const ribbon = (dir, prefix, h) => ({ dir, heights: [h, h * 2], files: 'auto', prefix });
pages.ahava = ribbon('אהבה מעבר לים', 'ahava', 380);

const only = process.argv[2];
let failed = 0;
for (const [page, cfg] of Object.entries(pages)) {
  if (only && only !== page) continue;
  const outDir = path.join(OUT, page);
  await mkdir(outDir, { recursive: true });
  let files = cfg.files;
  if (files === 'auto') {
    const all = (await readdir(path.join(SRC, cfg.dir))).filter((f) => /\.(jpe?g|png|tiff?)$/i.test(f)).sort();
    files = Object.fromEntries(all.map((f, i) => [f, `${cfg.prefix}-${String(i + 1).padStart(2, '0')}`]));
  }
  for (const [file, name] of Object.entries(files)) {
    const src = path.join(SRC, cfg.dir, file);
    try {
      await access(src);
      const meta = await sharp(src).metadata();
      const sizes = cfg.heights ? cfg.heights.map((h) => ({ height: h, tag: `h${h}` })) : cfg.widths.map((w) => ({ width: w, tag: w }));
      for (const { tag, ...size } of sizes) {
        const dest = path.join(outDir, `${name}-${tag}.webp`);
        const info = await sharp(src)
          .rotate() // לפי כיוון הצילום
          .resize({ ...size, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 80 })
          .toFile(dest);
        console.log(`✓ ${page}/${name}-${tag}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)}KB  (מקור ${meta.width}×${meta.height})`);
      }
    } catch (e) {
      failed++;
      console.log(`✗ ${page}: ${file} – ${String(e.message).split('\n').pop()}`);
    }
  }
}
process.exitCode = failed ? 1 : 0;
