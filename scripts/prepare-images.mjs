// הכנת תמונות לאתר מתוך ~/media/kobipaz (המקור – קריאה בלבד, לא כותבים שם כלום).
// הקטנה בלבד, בלי חיתוך (fit: inside), בלי הגדלה, בפורמט WebP. המידע הנלווה (EXIF, כולל מיקום) מוסר.
// הרצה: node scripts/prepare-images.mjs [שם-עמוד]
// הפלט: public/images/<page>/<name>-<width>.webp
import sharp from 'sharp';
import { mkdir, access, readdir, writeFile } from 'node:fs/promises';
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
      'עדי אבהרמי.tiff': 'adi-avrahami', // כך כתוב שם הקובץ בתיקייה
    },
  },
};

// באנרים רצים: גובה קבוע ורוחב לפי התמונה – מקטינים לפי גובה (heights במקום widths).
// files יכול להיות 'auto': כל התמונות בתיקייה, לפי סדר השם, בשם <prefix>-01, -02...
const ribbon = (dir, prefix, h) => ({ dir, heights: [h, h * 2], files: 'auto', prefix });
pages.ahava = ribbon('אהבה מעבר לים', 'ahava', 380);
pages.ladino = ribbon('לילות לאדינו', 'ladino', 300);
// מוזיקה לתיאטרון: באנר בגובה 360. בתיקיות יש בינתיים תמונה אחת לכל הצגה.
// קובי אישר להציג אותן עם קרדיט (23.12.2026)
pages.akord = ribbon('אקורד חדש', 'akord', 300);
// אקורד חדש – התמונה הראשית (צילום קבוצתי עם קובי בקלידים, 3:2) לעמוד ולכרטיס בחבורות הזמר
pages['akord-main'] = { dir: 'אקורד חדש - תמונה ראשית', out: 'akord', widths: [800, 1400, 2576], files: { 'אקורד חדש - קבוצתי עם קובי.jpg': 'akord-main' } };
pages.parvarim = ribbon('הפרברים', 'parvarim', 300);
pages.shlomo = { dir: 'שלמה בשניים', heights: [340, 680], files: { '_78A2021.jpg': 'shlomo-01', '_78A2056.jpg': 'shlomo-02', '_78A2039.jpg': 'shlomo-03', '_MG_1485.jpg': 'shlomo-04' } };
pages['shlomo-cover'] = { dir: 'שלמה בשניים', out: 'shlomo', widths: [1440, 2563], files: { 'שלמה בשניים - Cover.jpg': 'cover' } };
pages['ahava-poster'] = { dir: 'אהבה מעבר לים - כרזה', out: 'ahava', widths: [1200, 2400], files: { 'אהבה מעבר לים - קאבר לפייסבוק.jpg': 'poster' } };
pages.bikze = ribbon('הקלטות בקצה הבדידות', 'bikze-studio', 300);
pages.samba = ribbon('גלריה/אין כמו הסמבה', 'samba', 300);
// חוברת האלבום: 35 דפים, page-01 (עטיפה) עד page-35; כל דף ריבועי, עד 800px (ו-1400px למסך חד)
pages.booklet = { dir: 'בקצה הבדידות/booklet-pages', out: 'bikze-booklet', widths: [800, 1400],
  files: Object.fromEntries(Array.from({ length: 35 }, (_, i) => [`page-${String(i + 1).padStart(2, '0')}.jpg`, `page-${String(i + 1).padStart(2, '0')}`])) };
pages.tropical = { dir: 'ארץ טרופית', widths: [400, 800, 1200, 1720], files: { 'DSC05446.jpg': 'tropical-cover' } };
pages.gvanim = { dir: 'גוונים', widths: [400, 800, 1440, 2560], files: { '6A2A3653.jpg': 'gvanim-cover' } };
pages['magic-days'] = { dir: 'מג׳יק דייז', widths: [400, 800], files: { '20250226_120543.jpg': 'magic-days-card' } };
pages['parvarim-extra'] = { dir: 'הפרברים - הצמד והזמנה', out: 'parvarim', widths: [460, 920, 1600], files: { 'Profile Photo 1.jpg': 'duo', 'DSC_9875.jpg': 'booking' } };
pages['shirim-bagiva'] = { dir: 'שרים בגבעה', out: 'choirs', widths: [800, 1600], files: { 'שרים בגבעה Cover.jpg': 'shirim-bagiva' } };
// שרים בגבעה – עמוד החבורה. התמונות כולן, בלי חיתוך. (hills-*.webp: הגבעות מתוך הכרזה, על רקע שקוף)
pages.sharim = { dir: 'שרים בגבעה', widths: [800, 1400, 2048], files: {
  '905146288_1630803702177960_6753939535264361986_n.avif.jpeg': 'group',
  '79378815_142937017125686_6372374566836109312_n.jpg': 'home-rehearsal',
  '81376129_146029266816461_1904993947701215232_n.jpg': 'group-keyboard',
  '82508343_153060486113339_4450983834158104576_n.jpg': 'men',
  '471784733_10161817987858400_8389825151365512632_n.jpg': 'first-show',
  '50100607_10156759702378400_8269025987241443328_n.jpg': 'show-2019',
  '52696149_10156830528738400_6457133272521506816_n.jpg': 'kobi',
  '72576324_136350511117670_2770013705579003904_n.jpg': 'home-2019' } };
// גרפיקות לשירים (עמוד הזמר־יוצר): 320 לתמונה הקטנה ברשימה, 1600 לתצוגה בגדול
pages['songs-poets'] = { dir: 'שירי משוררים', out: 'songs', widths: [320, 800, 1600], files: {
  'הפלגה 16x9.jpg': 'haflaga', 'אדוארד אדוארד.jpg': 'edward-edward',
  'הפעמון של העולם 16x9.jpg': 'hapaamon-shel-haolam',
  'אהבה ברשת 16x9.jpg': 'ahava-bareshet', 'פרח הלילה.pdf.png': 'perach-halaila', 'ואחרי כל זה.jpg': 'veacharei-kol-ze', 'זיכרון מהמלחמה 16x9.jpg': 'zikaron-mehamilchama' } }; // ארבעה שירים בגרסת 16:9
pages['songs-beini'] = { dir: 'ביני לבין עצמי', out: 'songs', widths: [320, 800, 1600], files: {
  'אספי את כל אהבתי.jpg': 'ispi-et-kol-ahavati', 'ביני לבין עצמי.jpg': 'beini-lvein-atzmi', 'כל מה שרציתי.jpg': 'kol-ma-sheratziti',
  'חכי לי סלוניקי.jpg': 'chaki-li-saloniki', 'עד קצה העולם 16x9.jpg': 'ad-ktze-haolam', 'כמה שנים 2.jpg': 'kama-shanim' } }; // כמה שנים: גרסה 2 (לבקשת קובי)
// נעמי: כרטיס בדף הפקות במה (4:3) ורצועת הכרזה (המקור 828px – לא מגדילים)
pages.naomi = { dir: 'נעמי', widths: [400, 800], files: { 'נעמי - כרטיס 4x3.jpg': 'naomi-card' } };
pages['naomi-banner'] = { dir: 'נעמי', out: 'naomi', widths: [400, 800, 828], files: { 'נעמי - כרזה רחבה.jpg': 'naomi-banner' } };
pages.mikve = { dir: 'מקווה', heights: [360, 720], files: { 'mikve-113.jpg': 'mikve-01' } };
pages['echad-mishelanu'] = { dir: 'אחד משלנו', heights: [360, 720], files: { 'EchadMeshelanu18.jpg': 'echad-18' } };

// גלריה מתוך תיקיות: הקבצים שבתיקייה הראשית = תמונות כלליות, כל תת־תיקייה = אלבום (שם התיקייה = שם האלבום).
// הסדר לפי שם הקובץ. שתי גרסאות לכל תמונה: t (משבצת, עד 640px) ו-l (חלון גדול, עד 1600px), בלי חיתוך.
// בנוסף נכתב קובץ נתונים ב-src/data/gallery/<page>.json עם השם, הרוחב והגובה של כל תמונה.
const galleries = {
  'guitar-studio': {
    dir: 'אולפני גיטר/גלריית תמונות',
    albums: ['קליפ לפסח', 'שיר ההד', 'הימים שעוד נכונו לנו', 'The Pentatonic Mosquito', 'הקלטות בביתה של ליא קניג', 'Drum & Percussion session in our live room'],
  },
};
const IMG = /\.(jpe?g|png|tiff?)$/i;
async function buildGallery(page, cfg) {
  const outDir = path.join(OUT, page);
  await mkdir(outDir, { recursive: true });
  const one = async (file, name) => {
    let out;
    for (const [tag, box] of [['t', 640], ['l', 1600]]) {
      out = await sharp(file).rotate()
        .resize({ width: box, height: box, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: tag === 't' ? 78 : 82 }).toFile(path.join(outDir, `${name}-${tag}.webp`));
    }
    return [name, out.width, out.height];
  };
  const list = async (dir, prefix) => {
    const files = (await readdir(dir, { withFileTypes: true })).filter((d) => d.isFile() && IMG.test(d.name)).map((d) => d.name).sort();
    const res = [];
    for (const [i, f] of files.entries()) res.push(await one(path.join(dir, f), `${prefix}-${String(i + 1).padStart(2, '0')}`));
    return res;
  };
  const root = path.join(SRC, cfg.dir);
  const data = { general: await list(root, 'general'), albums: [] };
  for (const [k, name] of cfg.albums.entries()) {
    const photos = await list(path.join(root, name), `album${k + 1}`);
    // שער: התמונה הראשונה לרוחב, ואם אין – הראשונה
    const cover = Math.max(0, photos.findIndex(([, w, h]) => w > h));
    data.albums.push({ name, cover, photos });
  }
  const dataDir = path.join(import.meta.dirname, '..', 'src', 'data', 'gallery');
  await mkdir(dataDir, { recursive: true });
  await writeFile(path.join(dataDir, `${page}.json`), JSON.stringify(data, null, 1) + '\n');
  console.log(`✓ ${page}: ${data.general.length} כלליות, ` + data.albums.map((a) => `${a.name} ${a.photos.length}`).join(', '));
}

const only = process.argv[2];
for (const [page, cfg] of Object.entries(galleries)) {
  if (only && only !== page) continue;
  await buildGallery(page, cfg);
}
let failed = 0;
for (const [page, cfg] of Object.entries(pages)) {
  if (only && only !== page) continue;
  const outDir = path.join(OUT, cfg.out || page);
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
