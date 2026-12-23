// נתוני הגלריה של אולפני גיטר – נבנים מהתיקיות ב-Dropbox (~/media/kobipaz/אולפני גיטר/גלריית תמונות)
// על ידי scripts/prepare-images.mjs, שכותב את src/data/gallery/guitar-studio.json.
// כל תיקייה היא אלבום, ושם התיקייה הוא שם האלבום. הסדר לפי שם הקובץ.
// כל תמונה: [שם הקובץ בלי סיומת, רוחב, גובה]. הקבצים: public/images/guitar-studio/<שם>-t.webp (משבצת) ו-<שם>-l.webp (גדול).
import data from '../../data/gallery/guitar-studio.json';

export type Photo = [string, number, number];
export interface Album { name: string; photos: Photo[]; covers: number[] }

export const IMG_BASE = '/images/guitar-studio';
export const general = data.general as Photo[];
export const albums: Album[] = data.albums.map((a) => ({
  name: a.name,
  photos: a.photos as Photo[],
  covers: [a.cover], // שער: תמונה אחת לרוחב (אם יש)
}));
