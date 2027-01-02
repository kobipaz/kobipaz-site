// תמונות שיתוף (Open Graph): JPG 1200x630, עד 300KB. התמונה כולה בתוך המסגרת, בלי חיתוך, על רקע בצבע מתאים.
// אקורד חדש (og/akord-hadash.jpg) וברירת המחדל (og/default.jpg, קובי) הועתקו כמו שהם מ-~/media/kobipaz – כבר 1200x630.
// הרצה: node scripts/make-og.mjs [name ...]   → public/og/<name>.jpg
import sharp from 'sharp';
import { homedir } from 'node:os';
import { statSync } from 'node:fs';

const W = 1200, H = 630, MAX = 300 * 1024;
const M = `${homedir()}/media/kobipaz`;
const items = [
  // אולפני גיטר: הלוגו הלבן במרכז, על הרקע הכהה של דף האולפן, עם שוליים נדיבים
  { name: 'guitar-studio', src: 'public/images/guitar-studio/guitar-studios-logo-white.svg', bg: '#111111', h: 380 },
  { name: 'naomi', src: `${M}/נעמי/נעמי - כרטיס 4x3.jpg` },
  // JPG רגיל ולא progressive, כמו שאר תמונות השיתוף (וואטסאפ). top: ממלא את כל המסגרת לרוחב, וחותך רק למעלה ולמטה, החל מהגובה הזה (px, אחרי הקטנה ל-1200)
  { name: 'gvanim-3', src: 'public/images/gvanim/gvanim-cover-2560.webp', top: 90 },
  { name: 'rabinovich-sisters-2', src: 'public/images/rabinovich/rabinovich-04-h760.webp', top: 0 },
  { name: 'production-course', src: 'public/images/kobi/studio-lesson-2000.webp', top: 58 }, // קובי בחר, 2.1.2027
  { name: 'studio-productions', src: 'public/images/lessons/mix-master-1600.webp', top: 75 }, // קובי בחר, 2.1.2027
  { name: 'living-room-songs', src: 'public/images/living-room/room-1280.webp', top: 22 },
  { name: 'duets', src: 'public/images/works/duets-960.webp', top: 40 },
  { name: 'greek-album-2', src: 'public/images/greek-album/collage-2-still.webp', top: 0 },
  // og/projects.jpg (פרויקטים מוזיקליים): מקבץ של שש תמונות מהסרטונים, הורכב ידנית (29.12.2026)
  { name: 'noches-de-ladino', src: 'public/images/ladino/art/poster-1800.webp', bg: '#000' },
  { name: 'sharim-leshuvam', src: 'public/images/sharim-leshuvam/poster-1080.webp', bg: '#0e1524' },
  { name: 'shmei-yam-hatichon', src: 'public/images/shmei-yam-hatichon/poster-2000.webp', bg: '#0f69b0' },
  { name: 'ahava-meever-layam', src: 'public/images/ahava/poster-2400.webp' },
  { name: 'hi-vehu-vehahi', src: 'public/images/hi-vehu-vehahi/poster-2048.webp' },
  { name: 'shlomo-beshnayim', src: 'public/images/shlomo/cover-2563.webp' },
  { name: 'ein-kmo-hasamba', src: 'public/images/samba/show/samba-04-l.webp', top: 60 },
  { name: 'tropical-tribute', src: 'public/images/tropical/tropical-cover-1720.webp' },
  // שם קובץ חדש בכל החלפת תמונה, כדי שוואטסאפ ופייסבוק לא יציגו את הישנה מהזיכרון
  { name: 'yoshvim-al-hagader-2', src: 'public/images/yoshvim/poster-1254.webp', blur: true }, // ריבועית: הצדדים מולאו באותה תמונה, מטושטשת וכהה
  { name: 'haparvarim', src: 'public/images/parvarim/duo-1600.webp', bg: '#1a1a1a' }, // רקע כהה: ממוצע השוליים יצא חום עכור
  { name: 'sharim-bagiva', src: 'public/images/choirs/shirim-bagiva-1600.webp', bg: '#dcedf8' },
  { name: 'beini-lvein-atzmi', src: 'public/images/songs/beini-lvein-atzmi-1600.webp', top: 0 },
  { name: 'bikze-habdidut', src: `${M}/בקצה הבדידות/web/cover-800.jpg` },
];

// צבע הרקע: ממוצע הפסים בשולי התמונה, כך שהמעבר לרקע רך
async function edgeColor(buf) {
  const { data, info } = await sharp(buf).resize(40, 40, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let r = 0, g = 0, b = 0, n = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    if (x > 1 && x < info.width - 2 && y > 1 && y < info.height - 2) continue;
    const i = (y * info.width + x) * 3; r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
  }
  return { r: Math.round(r / n), g: Math.round(g / n), b: Math.round(b / n) };
}

const only = process.argv.slice(2);
for (const it of items.filter((i) => !only.length || only.includes(i.name))) {
  const isSvg = it.src.endsWith('.svg');
  const input = isSvg ? sharp(it.src, { density: 600 }) : sharp(it.src).rotate();
  if (it.top !== undefined) {
    const wide = await sharp(it.src).resize(W).png().toBuffer();
    await sharp(wide).extract({ left: 0, top: it.top, width: W, height: H }).jpeg({ quality: 84 }).toFile(`public/og/${it.name}.jpg`);
    console.log(`✓ og/${it.name}.jpg  ${Math.round(statSync(`public/og/${it.name}.jpg`).size / 1024)}KB`);
    continue;
  }
  const img = await input.resize(W, it.h ?? H, { fit: 'inside', withoutEnlargement: !isSvg }).png().toBuffer();
  const meta = await sharp(img).metadata();
  const bg = it.bg ?? (await edgeColor(img));
  const canvas = it.blur
    ? sharp(await sharp(it.src).resize(W, H, { fit: 'cover' }).blur(40).modulate({ brightness: 0.55 }).png().toBuffer())
    : sharp({ create: { width: W, height: H, channels: 3, background: bg } });
  const base = canvas
    .composite([{ input: img, left: Math.round((W - meta.width) / 2), top: Math.round((H - meta.height) / 2) }]);
  const flat = await base.png().toBuffer();
  let q = 86, out;
  do { out = await sharp(flat).jpeg({ quality: q, mozjpeg: true, chromaSubsampling: '4:2:0' }).toBuffer(); q -= 6; } while (out.length > MAX && q > 40);
  await sharp(out).toFile(`public/og/${it.name}.jpg`);
  console.log(`✓ og/${it.name}.jpg  inner ${meta.width}×${meta.height}  ${Math.round(statSync(`public/og/${it.name}.jpg`).size / 1024)}KB  q${q + 6}`);
}
