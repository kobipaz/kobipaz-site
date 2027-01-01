// התפריט של האתר – מקור אחד לתפריט העליון, לתפריט בטלפון, לעמוד הבית ("מה אני עושה") ולקיר "כל העבודות".
// הקטגוריות והשמות: החלטות קובי, 31.12.2026.
//
// הוספת עמוד חדש: מוסיפים אותו ל-routes.ts, והוא נכנס לבד לקבוצה לפי תחילת הכתובת (prefix).
// כדי לקבוע מקום או שם קצר – מוסיפים אותו כאן ל-pages.
// כל עמוד מופיע פעם אחת. יוצא מן הכלל: behindTheScenes, בשלוש קטגוריות (קובי, 2.1.2027).
// עמוד 'soon' לא מופיע בתפריט עד שהוא 'built'. דף הזמנה (כתובת של עמוד + booking/ או join/) מופיע לבד מתחת לעמוד שלו.
import { routes, type RouteKey } from './routes';

export type Page = { key: RouteKey; label?: string };
export type Group = {
  key: RouteKey;       // העמוד של הקבוצה: הכותרת מקושרת אליו
  title: string;
  note?: string;       // שורת הסבר, כשאין לקבוצה עמודים משלה
  site?: string;       // אתר נפרד (זמר־יוצר, אולפני גיטר, אקורד חדש): צבע הרקע שלו
  prefix?: string[];   // עמודים חדשים שהכתובת שלהם מתחילה כך נכנסים לכאן
  pages: Page[];
};
export type Category = { id: string; key: RouteKey; title: string; sub: string; groups: Group[] };

export const menu: Category[] = [
  {
    id: 'stage', key: 'stage', title: 'הפקות במה', sub: 'מופעים, ערבי מחווה ולהקת מחול',
    groups: [{
      key: 'stage', title: 'כל הפקות הבמה', prefix: ['/stage/'],
      pages: [
        { key: 'gvanim' }, { key: 'nochesDeLadino' }, { key: 'naomi', label: 'נעמי' }, { key: 'rachelShapira' }, { key: 'emanuelZamir' },
        { key: 'einKmoHasamba' }, { key: 'tropicalTribute' }, { key: 'shlomoBeShnayim' }, { key: 'ahavaMeeverLayam' }, { key: 'sharimLeshuvam' },
        { key: 'zochrimEtDolev' }, { key: 'hiVehuVehahi' },
      ],
    }],
  },
  {
    id: 'studio', key: 'studio', title: 'הפקות אולפן', sub: 'אלבומים, קליפים ואולפני גיטר',
    groups: [
      { key: 'studio', title: 'כל הפקות האולפן', prefix: ['/studio/'], pages: [{ key: 'greekAlbum' }, { key: 'oneMoreSoul' }, { key: 'behindTheScenes' }] },
      { key: 'guitarStudio', title: 'אולפני גיטר', site: '#474558', prefix: ['/guitar-studio/'], pages: [{ key: 'boutiqueClip', label: 'קליפ בוטיק' }, { key: 'studioGallery', label: 'גלריית האולפן' }] },
    ],
  },
  {
    id: 'creation', key: 'creation', title: 'יצירה', sub: 'לחנים לאחרים, תיאטרון וקולנוע, עיבודים, והשירים שלי',
    groups: [
      { key: 'compositions', title: 'שירים שהלחנתי לאחרים', note: 'לחנים בביצוע זמרות וזמרים', pages: [] },
      {
        key: 'media', title: 'יצירות והלחנה למדיה', prefix: ['/media/', '/theatre/', '/compositions/'],
        pages: [{ key: 'mikve', label: 'מקווה' }, { key: 'echadMishelanu', label: 'אחד משלנו' }, { key: 'filmTv', label: 'קולנוע וטלוויזיה' }],
      },
      { key: 'arrangements', title: 'עיבודים ותזמורים', prefix: ['/arrangements/'], pages: [{ key: 'shmeiYamHatichon' }] },
      {
        key: 'songwriter', title: 'קובי פז, זמר־יוצר', site: '#b8401f', prefix: ['/songwriter/'],
        pages: [{ key: 'beiniLveinAtzmi' }, { key: 'bikzeHabdidut' }, { key: 'clips' }, { key: 'liveShows' }],
      },
    ],
  },
  {
    id: 'ensembles', key: 'ensembles', title: 'הרכבים מוזיקליים', sub: 'הפרברים, יושבים על הגדר, Magic Days',
    groups: [{ key: 'ensembles', title: 'כל ההרכבים', prefix: ['/ensembles/'], pages: [{ key: 'haparvarim' }, { key: 'yoshvim' }, { key: 'magicDays' }] }],
  },
  {
    id: 'conducting', key: 'conductor', title: 'בניצוחי: מקהלות ותזמורות', sub: 'אקורד חדש, שרים בגבעה, תזמורות והרכבים קאמריים',
    groups: [
      { key: 'conductor', title: 'שרביט המנצח', note: 'תזמורות והרכבים קאמריים', prefix: ['/conductor/'], pages: [] },
      { key: 'choirs', title: 'חבורות זמר והרכבים קוליים', prefix: ['/choirs/'], pages: [{ key: 'sharimBagiva' }] },
      { key: 'akordHadash', title: 'אקורד חדש', site: '#1f3c7a', pages: [] },
    ],
  },
  {
    id: 'projects', key: 'projects', title: 'פרויקטים מוזיקליים', sub: 'שיר לכל חג, שירים בסלון, שירים במרפסת, דואטים',
    groups: [{
      key: 'projects', title: 'כל הפרויקטים', prefix: ['/projects/'],
      pages: [{ key: 'shirLeCholChag' }, { key: 'livingRoomSongs', label: 'שירים בסלון' }, { key: 'balcony' }, { key: 'duets' }, { key: 'rabinovichSisters' }, { key: 'behindTheScenes' }],
    }],
  },
  {
    id: 'lessons', key: 'lessons', title: 'שיעורים וקורסים', sub: 'תיווי, הפקה, תאוריה, הדרכת הרכבי נוער ומבוגרים',
    groups: [
      {
        key: 'lessons', title: 'כל השיעורים והקורסים', prefix: ['/lessons/'],
        pages: [
          { key: 'productionCourse' }, { key: 'dorico', label: 'תיווי בדוריקו' }, { key: 'cubaseNotation', label: 'תיווי בקיובייס' }, { key: 'studioOnePrime', label: 'הפקה ב־Studio One Prime' },
          { key: 'musicProduction' }, { key: 'musicTheory' }, { key: 'theoryOnTheBar' }, { key: 'behindTheScenes' },
        ],
      },
      { key: 'coaching', title: 'הדרכת הרכבי נוער ומבוגרים', pages: [{ key: 'recitals', label: 'רסיטלים' }, { key: 'graduates' }] },
    ],
  },
  {
    id: 'about', key: 'about', title: 'אודות', sub: 'הדרך שלי, שירותים, גלריה',
    groups: [{ key: 'about', title: 'על קובי', pages: [{ key: 'services' }, { key: 'gallery' }, { key: 'galleryArtists', label: 'אלבום האמנים' }, { key: 'apps' }] }],
  },
];

const allKeys = Object.keys(routes) as RouteKey[];
export const isSoon = (key: RouteKey) => (routes[key].status as string) === 'soon';
export const label = (p: Page) => p.label ?? routes[p.key].title;

// דף הזמנה או הצטרפות ששייך לעמוד
export const bookingOf = (key: RouteKey) =>
  allKeys.find((k) => routes[k].path === routes[key].path + 'booking/' || routes[k].path === routes[key].path + 'join/');
export const bookingLabel = (key: RouteKey) =>
  routes[key].path.endsWith('/join/') ? 'הצטרפות ותיאום חזרת ניסיון' : routes[key].path.startsWith('/lessons/') ? 'הזמנת הקורס' : 'הזמנת מופע';

// שיבוץ אוטומטי של עמודים שנוספו ל-routes.ts ולא נרשמו למעלה
const placed = new Set<RouteKey>();
for (const c of menu) for (const g of c.groups) { placed.add(c.key); placed.add(g.key); g.pages.forEach((p) => placed.add(p.key)); }
for (const key of allKeys) {
  const path: string = routes[key].path;
  if (placed.has(key) || allKeys.some((k) => bookingOf(k) === key)) continue;
  const group = menu.flatMap((c) => c.groups).find((g) => g.prefix?.some((p) => path.startsWith(p)));
  group?.pages.push({ key });
}

// לאיזו קטגוריה שייכת כתובת (להדגשה בתפריט)
export function categoryOf(pathname: string) {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  const covers = (key: RouteKey) => path.startsWith(routes[key].path);
  return menu.find((c) => covers(c.key) || c.groups.some((g) => covers(g.key) || g.pages.some((p) => covers(p.key))))?.id;
}
