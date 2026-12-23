// דף מגע לבדיקת תמונות בעין: node scripts/contact-sheet.mjs <out.jpg> <images...>
// (כלי עזר לבדיקה בלבד; הפלט לא נכנס לאתר)
import sharp from 'sharp';
const [out, ...files] = process.argv.slice(2);
const W = Number(process.env.SIZE || 300), H = W, cols = Math.round(1200 / W);
const tiles = await Promise.all(files.map((f) => sharp(f).resize(W, H, { fit: 'contain', background: '#222' }).toBuffer()));
const rows = Math.ceil(tiles.length / cols);
const comp = [];
tiles.forEach((b, i) => {
  const left = (i % cols) * W, top = Math.floor(i / cols) * (H + 24);
  comp.push({ input: b, left, top: top + 24 });
  comp.push({ input: Buffer.from(`<svg width="${W}" height="24"><text x="6" y="17" font-size="15" fill="#fff" font-family="sans-serif">${i + 1}</text></svg>`), left, top });
});
await sharp({ create: { width: cols * W, height: rows * (H + 24), channels: 3, background: '#000' } })
  .composite(comp).jpeg({ quality: 70 }).toFile(out);
