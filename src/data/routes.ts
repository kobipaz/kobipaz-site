// מפת הכתובות של האתר. כל קישור פנימי עובר דרך כאן (url('gvanim')),
// כדי שכתובת תשתנה במקום אחד בלבד.
//
// status:
//   built    – יש עמוד Astro אמיתי ב-src/pages
//   designed – יש עיצוב ב-design/, העמוד עוד לא נבנה (בינתיים "בעבודה")
//   soon     – אין עיצוב עדיין (עמוד "בעבודה")

export type Status = 'built' | 'designed' | 'soon';
export interface Route {
  path: string;
  title: string;
  status: Status;
  design?: string;
}

export const routes = {
  home: { path: '/', title: 'עמוד הבית', status: 'built', design: 'Editorial.dc.html' },
  sitemap: { path: '/sitemap/', title: 'כל העבודות', status: 'built', design: 'SiteMap.dc.html' },
  about: { path: '/about/', title: 'אודות', status: 'built', design: 'About.dc.html' },
  services: { path: '/services/', title: 'שירותים', status: 'built', design: 'Services.dc.html' },
  gallery: { path: '/gallery/', title: 'גלריה', status: 'built', design: 'Gallery.dc.html' },
  galleryArtists: { path: '/gallery/artists/', title: 'בין האמנים איתם עבדתי', status: 'built' },
  contact: { path: '/contact/', title: 'צור קשר', status: 'built' },
  apps: { path: '/apps/', title: 'אפליקציות', status: 'soon' },
  en: { path: '/en/', title: 'English', status: 'soon' },
  accessibility: { path: '/accessibility/', title: 'הצהרת נגישות', status: 'soon' },
  privacy: { path: '/privacy/', title: 'מדיניות פרטיות', status: 'built' },

  // הפקות במה
  stage: { path: '/stage/', title: 'הפקות במה', status: 'built', design: 'Stage.dc.html' },
  gvanim: { path: '/stage/gvanim/', title: 'להקת המחול ״גוונים״', status: 'built', design: 'Gvanim.dc.html' },
  nochesDeLadino: { path: '/stage/noches-de-ladino/', title: 'לילות לאדינו', status: 'built', design: 'NochesDeLadino.dc.html' },
  naomi: { path: '/stage/naomi/', title: 'נעמי – מחווה לנעמי פולני', status: 'built', design: 'Naomi.dc.html' },
  tropicalTribute: { path: '/stage/tropical-tribute/', title: 'מחווה לארץ טרופית יפה', status: 'built', design: 'TropicalTribute.dc.html' },
  shlomoBeShnayim: { path: '/stage/shlomo-beshnayim/', title: 'שלמה בשניים', status: 'built', design: 'ShlomoBeShnayim.dc.html' },
  ahavaMeeverLayam: { path: '/stage/ahava-meever-layam/', title: 'אהבה מעבר לים', status: 'built', design: 'AhavaMeeverLayam.dc.html' },

  // הפקות אולפן
  studio: { path: '/studio/', title: 'הפקות אולפן', status: 'built' },
  greekAlbum: { path: '/studio/greek-album/', title: 'האלבום היווני', status: 'built', design: 'GreekAlbum.dc.html' },
  oneMoreSoul: { path: '/studio/one-more-soul/', title: 'Maya Roz – One more soul', status: 'built' },

  // בשלוש קטגוריות בתפריט: הפקות אולפן, פרויקטים מוזיקליים, שיעורים וקורסים (קובי, 2.1.2027)
  behindTheScenes: { path: '/behind-the-scenes/', title: 'הצצה אל מאחורי הקלעים', status: 'built' },

  // יצירה
  creation: { path: '/creation/', title: 'יצירה', status: 'built' },
  compositions: { path: '/compositions/', title: 'שירים שהלחנתי לאחרים', status: 'built', design: 'Compositions.dc.html' },
  media: { path: '/media/', title: 'יצירות והלחנה למדיה', status: 'built' },
  filmTv: { path: '/compositions/film-tv/', title: 'הלחנה לקולנוע וטלוויזיה', status: 'built', design: 'FilmTV.dc.html' },
  arrangements: { path: '/arrangements/', title: 'עיבודים ותזמורים', status: 'built', design: 'Arrangements.dc.html' },
  shmeiYamHatichon: { path: '/arrangements/shmei-yam-hatichon/', title: 'שמי ים התיכון', status: 'built' },
  conductor: { path: '/conductor/', title: 'שרביט המנצח', status: 'built', design: 'Conductor.dc.html' },
  mikve: { path: '/theatre/mikve/', title: 'מקווה – מוזיקה לתיאטרון', status: 'built', design: 'Mikve.dc.html' },
  echadMishelanu: { path: '/theatre/echad-mishelanu/', title: 'אחד משלנו – מוזיקה לתיאטרון', status: 'built', design: 'EchadMishelanu.dc.html' },

  // הרכבים מוזיקליים
  ensembles: { path: '/ensembles/', title: 'הרכבים מוזיקליים', status: 'built' },
  haparvarim: { path: '/ensembles/haparvarim/', title: 'הפרברים', status: 'built', design: 'Haparvarim.dc.html' },
  haparvarimBooking: { path: '/ensembles/haparvarim/booking/', title: 'הפרברים – הזמנת מופע', status: 'built' },
  yoshvim: { path: '/ensembles/yoshvim-al-hagader/', title: 'יושבים על הגדר', status: 'built', design: 'YoshvimAlHagader.dc.html' },
  yoshvimBooking: { path: '/ensembles/yoshvim-al-hagader/booking/', title: 'יושבים על הגדר – הזמנת מופע', status: 'built' },
  magicDays: { path: '/ensembles/magic-days/', title: 'Magic Days', status: 'built' },

  // חבורות זמר
  choirs: { path: '/choirs/', title: 'חבורות זמר והרכבים קוליים', status: 'built', design: 'Choirs.dc.html' },
  akordHadash: { path: '/choirs/akord-hadash/', title: 'אקורד חדש', status: 'built', design: 'AkordHadash.dc.html' },
  akordJoin: { path: '/choirs/akord-hadash/join/', title: 'אקורד חדש – הצטרפות ותיאום חזרת ניסיון', status: 'built' },
  sharimBagiva: { path: '/choirs/sharim-bagiva/', title: 'שרים בגבעה', status: 'built' },

  // פרויקטים
  projects: { path: '/projects/', title: 'פרויקטים מוזיקליים', status: 'built', design: 'Projects.dc.html' },
  shirLeCholChag: { path: '/projects/shir-lechol-chag/', title: 'שיר לכל חג', status: 'built', design: 'ShirLeCholChag.dc.html' },
  livingRoomSongs: { path: '/projects/living-room-songs/', title: 'שירים בסלון – Living Room Songs', status: 'built', design: 'LivingRoomSongs.dc.html' },
  balcony: { path: '/projects/balcony/', title: 'שירים במרפסת', status: 'built', design: 'Balcony.dc.html' },
  duets: { path: '/projects/duets/', title: 'דואטים מוזיקליים', status: 'built' },
  rabinovichSisters: { path: '/projects/rabinovich-sisters/', title: 'האחיות רבינוביץ׳', status: 'built', design: 'RabinovichSisters.dc.html' },

  // שיעורים וקורסים
  lessons: { path: '/lessons/', title: 'שיעורים וקורסים', status: 'built' },
  cubaseNotation: { path: '/lessons/cubase-notation/', title: 'קורס תיווי בקיובייס', status: 'built', design: 'CubaseNotation.dc.html' },
  studioOnePrime: { path: '/lessons/studio-one-prime/', title: 'קורס הפקה ב־Studio One Prime (Fender Studio)', status: 'built', design: 'StudioOnePrime.dc.html' },
  productionCourse: { path: '/lessons/production-course/', title: 'קורס הפקה מוזיקלית אישי', status: 'built' },
  musicProduction: { path: '/lessons/music-production/', title: 'סדרת הפקה מוזיקלית', status: 'built', design: 'MusicProductionSeries.dc.html' },
  dorico: { path: '/lessons/dorico/', title: 'קורס תיווי ממוחשב בדוריקו', status: 'built', design: 'DoricoCourse.dc.html' },
  doricoBooking: { path: '/lessons/dorico/booking/', title: 'קורס תיווי אישי בדוריקו – הזמנה', status: 'built' },
  musicTheory: { path: '/lessons/music-theory/', title: 'תאוריה מוזיקלית ושיעורי קומפוזיציה', status: 'built', design: 'MusicTheory.dc.html' },
  musicTheoryBooking: { path: '/lessons/music-theory/booking/', title: 'תאוריה מוזיקלית ושיעורי קומפוזיציה – הזמנה', status: 'built' },
  theoryOnTheBar: { path: '/lessons/theory-on-the-bar/', title: 'תאוריה על הבר', status: 'built', design: 'TheoryOnTheBar.dc.html' },
  coaching: { path: '/lessons/ensemble-coaching/', title: 'הדרכת הרכבי נוער ומבוגרים', status: 'built' },
  recitals: { path: '/lessons/recitals/', title: 'רסיטלים – הגשת הרכבי נגינה לבגרות', status: 'built', design: 'Recitals.dc.html' },
  graduates: { path: '/lessons/graduates/', title: 'תלמידים ובוגרים', status: 'built' },

  // תת־אתר: זמר־יוצר
  songwriter: { path: '/songwriter/', title: 'קובי פז, זמר־יוצר', status: 'built', design: 'Songwriter.dc.html' },
  clips: { path: '/songwriter/clips/', title: 'קליפים', status: 'built', design: 'Clips.dc.html' },
  liveShows: { path: '/songwriter/shows/', title: 'הופעות', status: 'built', design: 'LiveShows.dc.html' },
  beiniLveinAtzmi: { path: '/songwriter/beini-lvein-atzmi/', title: 'ביני לבין עצמי', status: 'built' },
  bikzeHabdidut: { path: '/songwriter/bikze-habdidut/', title: 'בקצה הבדידות', status: 'built', design: 'AlbumBikzeHabdidut.dc.html' },

  // תת־אתר: אולפני גיטר
  guitarStudio: { path: '/guitar-studio/', title: 'אולפני גיטר', status: 'built', design: 'GuitarStudio.dc.html' },
  studioGallery: { path: '/guitar-studio/gallery/', title: 'אולפני גיטר – גלריה', status: 'built', design: 'StudioGallery.dc.html' },
  boutiqueClip: { path: '/guitar-studio/boutique-clip/', title: 'קליפ בוטיק – שיר וקליפ במתנה', status: 'built', design: 'BoutiqueClip.dc.html' },

  // עמודי "בעבודה" נוספים שהתגלו בבניית העמודים (כל קבוצה מוסיפה רק באזור שלה)
  // --- group A ---
  // --- end A ---
  // --- group B ---
  studioServices: { path: '/guitar-studio/services/', title: 'אולפני גיטר – שירותים', status: 'soon' },
  // --- end B ---
  // --- group C ---
  // --- end C ---
  // --- group D ---
  einKmoHasamba: { path: '/stage/ein-kmo-hasamba/', title: 'אין כמו הסמבה', status: 'built' },
  sharimLeshuvam: { path: '/stage/sharim-leshuvam/', title: 'שרים לשובם', status: 'built' },
  rachelShapira: { path: '/stage/rachel-shapira/', title: 'ערב מחווה לרחל שפירא', status: 'built' },
  emanuelZamir: { path: '/stage/emanuel-zamir/', title: 'מחווה לעמנואל זמיר וחבורת האש', status: 'built' },
  shuliNatanRanEliran: { path: '/stage/shuli-natan-ran-eliran/', title: 'שולי נתן ורן אלירן', status: 'soon' },
  hiVehuVehahi: { path: '/stage/hi-vehu-vehahi/', title: 'היא והוא וההיא', status: 'built' },
  zochrimEtDolev: { path: '/stage/zochrim-et-dolev/', title: 'זוכרים את דולב', status: 'built' },
  // --- end D ---
  // --- group E ---
  // --- end E ---
  // --- group F ---
  // --- end F ---
  // --- group G ---
  // --- end G ---
  // --- group H ---
  // --- end H ---
  // --- group I ---
  // --- end I ---
  // --- group J ---
  // --- end J ---
} satisfies Record<string, Route>;

export type RouteKey = keyof typeof routes;

export const url = (key: RouteKey, hash?: string) =>
  routes[key].path + (hash ? '#' + hash : '');
