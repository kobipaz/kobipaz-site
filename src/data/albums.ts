// אלבומי הגלריה (/gallery/ ו-/gallery/<id>/). כל אלבום משתמש בתמונות ובנתונים שכבר יש באתר, בלי עותק שני:
// תמונה שמוסיפים או מורידים בעמוד המקור משתנה גם כאן.
// אלבום חדש: שורה ב-albums. כתובת חדשה נוצרת לבד.
import { url } from './routes';
import live from './liveAlbum.json';
import launch from './launchShow.json';
import greek from './greekPhotos.json';
import tropical from './tropicalPhotos.json';
import samba from './sambaPhotos.json';
import shchuna from './shchunaPhotos.json';
import dolev from './dolevPhotos.json';
import coaching from './coachingPhotos.json';
import { general, IMG_BASE } from '../components/guitar-studio/galleryData';

export interface APhoto { id: string; thumb: string; large: string; w: number; h: number; alt: string; cap?: string }
export interface Album { id: string; name: string; text: string; photos: APhoto[]; more?: { href: string; label: string }; /** קישור ליוטיוב, מתחת לכותרת */ video?: { href: string; label: string }; /** סכום היחסים הרצוי בשורה במחשב. 5.4 = שלוש תמונות רחבות */ row?: number; /** מסגרת לבנה דקה סביב כל תמונה */ framed?: boolean; /** תמונת שיתוף, JPG 1200x630 ב-public/og */ og?: string }

// האמנים: שם הקובץ ב-public/images/artists (<id>-400.webp, <id>-800.webp), מידות, והשם שמוצג.
// הסדר קובע את השורות. homeNames: השמות בעמוד הבית שמובילים לתמונה הזאת. בסוף, אם צריך: תיאור לקוראי מסך במקום "קובי פז עם …".
const artistRows: [string, number, number, string, string[]?, string?][] = [
  ['gabi-berlin', 800, 600, 'גבי ברלין', ['גבי ברלין']],
  ['israel-gurion', 800, 1207, 'ישראל גוריון', ['ישראל גוריון']],
  ['ran-eliran-shuli-natan-1', 800, 533, 'רן אלירן ושולי נתן', ['שולי נתן']],
  ['yair-klinger', 800, 390, 'יאיר קלינגר', ['יאיר קלינגר']],
  ['naomi-polani', 800, 450, 'נעמי פולני', ['נעמי פולני']],
  ['lia-koenig', 646, 719, 'ליא קניג', ['ליא קניג']],
  ['haachim-vehaachayot', 800, 600, 'להקת האחים והאחיות', ['להקת האחים והאחיות']],
  ['talma-aligon-rose', 800, 1066, 'תלמה אליגון רוז', ['תלמה אליגון רוז']],
  ['uzi-fox', 800, 453, 'עוזי פוקס', ['עוזי פוקס']],
  ['ran-eliran', 800, 693, 'רן אלירן', ['רן אלירן']],
  ['nira-rabinovich', 800, 1199, 'נירה רבינוביץ׳', ['נירה רבינוביץ׳']],
  ['haim-romano', 800, 361, 'חיים רומנו', ['חיים רומנו']],
  ['adi-avrahami', 800, 532, 'עדי אברהמי', ['עדי אברהמי']],
  ['avshalom-kor', 800, 1421, 'אבשלום קור', ['אבשלום קור']],
  ['kobi-arieli', 800, 600, 'קובי אריאלי', ['קובי אריאלי']],
  ['ran-eliran-shuli-natan-2', 800, 450, 'רן אלירן ושולי נתן'],
  ['efi-netzer-ran-eliran', 800, 1422, 'אפי נצר ורן אלירן', ['אפי נצר']],
  ['sarale-sharon', 800, 450, 'שרה׳לה שרון', ['שרה׳לה שרון']],
  ['noam-gilor', 800, 1067, 'נועם גילאור', ['נועם גילאור']],
  ['irit-dotan', 800, 1200, 'עירית דותן', ['עירית דותן']],
  ['rachel-shapira', 800, 600, 'רחל שפירא', ['רחל שפירא']],
  ['yoram-rotem', 800, 450, 'יורם רותם', ['יורם רותם']],
  ['hani-dinur', 800, 1067, 'חני דינור', ['חני דינור']],
  ['micha-biton', 800, 470, 'מיכה ביטון', ['מיכה ביטון'], 'קובי פז בגיטרה על הבמה עם מיכה ביטון, זמרת וקלידן'],
  ['leah-shabat-dafna-armoni', 720, 540, 'לאה שבת ודפנה ארמוני', ['לאה שבת', 'דפנה ארמוני'], 'לאה שבת ודפנה ארמוני באולפן ההקלטות, ליד המיקרופון'],
  ['alona-alexander', 800, 1225, 'אלונה אלכסנדר', ['אלונה אלכסנדר']],
  ['dani-granot', 800, 1200, 'דני גרנות', ['דני גרנות'], 'דני גרנות שר ומנגן בגיטרה באולפן ההקלטות'],
  ['edna-goren', 720, 478, 'עדנה גורן', ['עדנה גורן'], 'עדנה גורן שרה על הבמה, קובי פז לצידה בגיטרה, ומאחור נגני אקורדיון, סקסופון וקלידים'],
  ['nirit-milis', 747, 1328, 'נירית מיליס', ['נירית מיליס']],
  ['nurit-hirsh', 800, 600, 'נורית הירש', ['נורית הירש']],
  ['meital-trabelsi', 453, 604, 'מיטל טרבלסי', ['מיטל טרבלסי'], 'מיטל טרבלסי באולפן ההקלטות'],
];
/** שם אמן בעמוד הבית → קישור לתמונה שלו באלבום (נפתחת בגדול) */
export const artistPhoto = new Map(artistRows.flatMap(([id, , , , names]) => (names ?? []).map((n) => [n, `${url('galleryArtists')}#${id}`] as const)));

type Raw = { src: string; w: number; h: number; alt: string; cap?: string };
const from = (list: Raw[], base: string, t: string, l: string): APhoto[] =>
  list.map((p) => ({ id: p.src.split('/').pop()!, thumb: `${base}${p.src}${t}`, large: `${base}${p.src}${l}`, w: p.w, h: p.h, alt: p.alt, cap: p.cap }));

export const albums: Album[] = [
  {
    id: 'artists', name: 'בין האמנים איתם עבדתי', text: 'על הבמה, באולפן ובין לבין.',
    photos: artistRows.map(([id, w, h, cap, , alt]) => ({ id, thumb: `/images/artists/${id}-800.webp`, large: `/images/artists/${id}-800.webp`, w, h, cap, alt: alt ?? `קובי פז עם ${cap}` })),
    
  },
  { id: 'live', name: 'הופעות חיות', text: 'גיטרה, קלידים ושירה מול קהל.', photos: from(live, '/images/live/', '-t.webp', '-l.webp'),  more: { href: url('liveShows'), label: 'לעמוד ההופעות' } },
  {
    id: 'studio', name: 'באולפן', text: 'הקלטות, נגנים וציוד באולפני גיטר.',
    photos: general.map(([n, w, h], i) => ({ id: n, thumb: `${IMG_BASE}/${n}-t.webp`, large: `${IMG_BASE}/${n}-l.webp`, w, h, alt: `באולפני גיטר, תמונה ${i + 1}` })),
     more: { href: url('studioGallery'), label: 'לכל אלבומי אולפני גיטר' },
  },
  { id: 'greek', name: 'הקלטות האלבום היווני', text: 'הנגנים והזמרים, מאחורי המיקרופון.', photos: from(greek.photos, '', '-h420.webp', '-l.webp'),  more: { href: url('greekAlbum'), label: 'לעמוד האלבום היווני' } },
  {
    id: 'shchuna', name: 'הקלטות לקליפ - בשכונת הילדות', text: 'שירה, נגינה ועבודה באולפן.', row: 5.4, framed: true, og: '/og/shchuna.jpg', photos: from(shchuna, '', '-h420.webp', '-l.webp'),
    video: { href: 'https://www.youtube.com/watch?v=VzoGfjcidaQ', label: 'לצפייה בקליפ ביוטיוב ←' }, more: { href: url('bikzeHabdidut'), label: 'לעמוד האלבום ״בקצה הבדידות״' },
  },
  { id: 'launch', name: 'השקת ״בקצה הבדידות״', text: 'ערב ההשקה של האלבום.', photos: from(launch, '/images/bikze-launch/', '-t.webp', '-l.webp'),  more: { href: url('bikzeHabdidut'), label: 'לעמוד האלבום' } },
  { id: 'coaching', name: 'הדרכת הרכבים', text: 'חזרות והופעות עם נגנים וזמרים צעירים.', photos: coaching.map((p) => ({ id: p.src.split('/').pop()!, thumb: `${p.src}-h400.webp`, large: `${p.src}-h800.webp`, w: p.w * 2, h: 800, alt: p.alt })),  more: { href: url('coaching'), label: 'לעמוד הדרכת ההרכבים' } },
  { id: 'tropical', name: 'ארץ טרופית יפה', text: 'ערב המחווה, בצבעים מלאים.', photos: from(tropical, '', '-h420.webp', '-l.webp'),  more: { href: url('tropicalTribute'), label: 'לעמוד המופע' } },
  { id: 'samba', name: 'אין כמו הסמבה', text: 'גיטרה, סקסופון ושירה באורות הבמה.', photos: from(samba, '', '-h420.webp', '-l.webp'), more: { href: url('einKmoHasamba'), label: 'לעמוד המופע' } },
  { id: 'dolev', name: 'זוכרים את דולב', text: 'ערב לזכרו של דולב, כפר סבא.', photos: from(dolev, '', '-h420.webp', '-l.webp'),  more: { href: url('zochrimEtDolev'), label: 'לעמוד המופע' } },
];

/** תמונות השער בעמוד הגלריה: אחת גדולה ושלוש קטנות. מוצגות בשלמותן, בלי חיתוך */
const COVERS: Record<string, string[]> = {
  live: ['live-11', 'live-13', 'live-02', 'live-07'],
  studio: ['general-14', 'general-12', 'general-25', 'general-01'],
  greek: ['rec-40', 'rec-01', 'rec-54', 'rec-18'],
  shchuna: ['shchuna-01', 'shchuna-19', 'shchuna-24', 'shchuna-20'],
  launch: ['launch-23', 'launch-06', 'launch-02', 'launch-14'],
  coaching: ['coaching-01', 'coaching-04', 'coaching-07', 'coaching-12'],
  tropical: ['show-12', 'show-03', 'show-02', 'show-18'],
  samba: ['samba-01', 'samba-02', 'samba-03', 'samba-04'],
  dolev: ['dolev-73', 'dolev-113', 'dolev-139', 'dolev-60'],
};
export const coversOf = (a: Album) => {
  const c = (COVERS[a.id] ?? []).flatMap((id) => a.photos.find((p) => p.id === id) ?? []);
  return c.length ? c : a.photos.slice(0, 4);
};
/** התמונות שמציגות את אלבום האמנים בראש הגלריה, בשתי שורות */
export const artistSpread = [['lia-koenig', 'gabi-berlin', 'israel-gurion', 'yair-klinger'], ['ran-eliran-shuli-natan-2', 'talma-aligon-rose', 'naomi-polani', 'uzi-fox']]
  .map((row) => row.map((id) => albums[0].photos.find((p) => p.id === id)!));
