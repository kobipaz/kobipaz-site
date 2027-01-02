// נתוני הגלריה של אולפני גיטר – נבנים מהתיקיות ב-Dropbox (~/media/kobipaz/אולפני גיטר/גלריית תמונות)
// על ידי scripts/prepare-images.mjs, שכותב את src/data/gallery/guitar-studio.json.
// כל תיקייה היא אלבום, ושם התיקייה הוא שם האלבום. הסדר לפי שם הקובץ.
// כל תמונה: [שם הקובץ בלי סיומת, רוחב, גובה]. הקבצים: public/images/guitar-studio/<שם>-t.webp (משבצת) ו-<שם>-l.webp (גדול).
import data from '../../data/gallery/guitar-studio.json';
import extra from '../../data/gallery/studio-extra.json';

export type Photo = [string, number, number];
export interface Album { name: string; photos: Photo[]; covers: number[] }

export const IMG_BASE = '/images/guitar-studio';
// סדר התצוגה של 46 התמונות הכלליות: קבוע, ומפוזר כך שתמונות מאותו סשן או מאותו סוג לא יהיו צמודות.
// המספרים = מספר הקובץ (general-NN, לפי שם הקובץ במקור). תמונה חדשה שתתווסף לתיקייה ולא מופיעה כאן – תוצג בסוף.
const GENERAL_ORDER = [23, 17, 22, 38, 12, 1, 21, 4, 19, 25, 26, 9, 24, 30, 7, 3, 6, 2, 13, 39, 20, 36, 18, 31, 41, 29, 11, 45, 14, 44, 5, 15, 8, 33, 37, 42, 46, 40, 32, 35, 43, 28, 34, 27, 16, 10];
const byName = new Map((data.general as Photo[]).map((p) => [p[0], p]));
const ordered = GENERAL_ORDER.map((n) => byName.get(`general-${String(n).padStart(2, '0')}`)).filter((p): p is Photo => !!p);
const base: Photo[] = [...ordered, ...(data.general as Photo[]).filter((p) => !ordered.includes(p))];
// תמונות שקובי שלח ב-2.1.2027 בשתי קבוצות (scripts/make-studio-extra.py), ועוד אחת שכבר יש באלבום "קליפ לפסח" (אותו קובץ).
// כל קבוצה מתפזרת באופן שווה לאורך האלבום, כדי שחלק מהחדשות ייראו מיד ותמונות מאותו סשן לא יהיו צמודות.
const more = extra as Photo[];
const fromPesach = data.albums.flatMap((a) => a.photos as Photo[]).filter((p) => p[0] === 'album1-05');
const spread = (...lists: Photo[][]): Photo[] =>
  lists.flatMap((l) => l.map((p, i) => ({ p, at: (i + 0.5) / l.length }))).sort((a, b) => a.at - b.at).map(({ p }) => p);
export const general: Photo[] = spread(base, [...more.slice(0, 17), ...fromPesach], more.slice(17));
export const albums: Album[] = data.albums.map((a) => ({
  name: a.name,
  photos: a.photos as Photo[],
  covers: [a.cover], // שער: תמונה אחת לרוחב (אם יש)
}));
