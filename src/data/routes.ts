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
  sitemap: { path: '/sitemap/', title: 'כל העמודים', status: 'designed', design: 'SiteMap.dc.html' },
  about: { path: '/about/', title: 'אודות', status: 'designed', design: 'About.dc.html' },
  services: { path: '/services/', title: 'שירותים', status: 'designed', design: 'Services.dc.html' },
  gallery: { path: '/gallery/', title: 'גלריה', status: 'designed', design: 'Gallery.dc.html' },
  contact: { path: '/contact/', title: 'צור קשר', status: 'soon' },
  apps: { path: '/apps/', title: 'אפליקציות', status: 'soon' },
  en: { path: '/en/', title: 'English', status: 'soon' },
  accessibility: { path: '/accessibility/', title: 'הצהרת נגישות', status: 'soon' },
  privacy: { path: '/privacy/', title: 'מדיניות פרטיות', status: 'soon' },

  // הפקות במה
  stage: { path: '/stage/', title: 'הפקות במה', status: 'designed', design: 'Stage.dc.html' },
  gvanim: { path: '/stage/gvanim/', title: 'להקת המחול ״גוונים״', status: 'built', design: 'Gvanim.dc.html' },
  nochesDeLadino: { path: '/stage/noches-de-ladino/', title: 'לילות לאדינו', status: 'designed', design: 'NochesDeLadino.dc.html' },
  naomi: { path: '/stage/naomi/', title: 'נעמי – מחווה לנעמי פולני', status: 'designed', design: 'Naomi.dc.html' },
  tropicalTribute: { path: '/stage/tropical-tribute/', title: 'מחווה לארץ טרופית יפה', status: 'designed', design: 'TropicalTribute.dc.html' },
  shlomoBeShnayim: { path: '/stage/shlomo-beshnayim/', title: 'שלמה בשניים', status: 'designed', design: 'ShlomoBeShnayim.dc.html' },
  ahavaMeeverLayam: { path: '/stage/ahava-meever-layam/', title: 'אהבה מעבר לים', status: 'designed', design: 'AhavaMeeverLayam.dc.html' },

  // הפקות אולפן
  greekAlbum: { path: '/studio/greek-album/', title: 'האלבום היווני', status: 'designed', design: 'GreekAlbum.dc.html' },
  oneMoreSoul: { path: '/studio/one-more-soul/', title: 'One more soul – מאיה רוז', status: 'soon' },

  // יצירה
  compositions: { path: '/compositions/', title: 'הלחנה (שירים ויצירות)', status: 'designed', design: 'Compositions.dc.html' },
  filmTv: { path: '/compositions/film-tv/', title: 'הלחנה לקולנוע וטלוויזיה', status: 'designed', design: 'FilmTV.dc.html' },
  arrangements: { path: '/arrangements/', title: 'עיבודים ותזמורים', status: 'designed', design: 'Arrangements.dc.html' },
  conductor: { path: '/conductor/', title: 'מנצח', status: 'designed', design: 'Conductor.dc.html' },
  mikve: { path: '/theatre/mikve/', title: 'מקווה – מוזיקה לתיאטרון', status: 'designed', design: 'Mikve.dc.html' },
  echadMishelanu: { path: '/theatre/echad-mishelanu/', title: 'אחד משלנו – מוזיקה לתיאטרון', status: 'designed', design: 'EchadMishelanu.dc.html' },

  // הרכבים מוזיקליים
  haparvarim: { path: '/ensembles/haparvarim/', title: 'הפרברים', status: 'designed', design: 'Haparvarim.dc.html' },
  yoshvim: { path: '/ensembles/yoshvim-al-hagader/', title: 'יושבים על הגדר', status: 'built', design: 'YoshvimAlHagader.dc.html' },
  magicDays: { path: '/ensembles/magic-days/', title: 'מג׳יק דייז', status: 'soon' },

  // חבורות זמר
  choirs: { path: '/choirs/', title: 'חבורות זמר והרכבים קוליים', status: 'designed', design: 'Choirs.dc.html' },
  akordHadash: { path: '/choirs/akord-hadash/', title: 'אקורד חדש', status: 'designed', design: 'AkordHadash.dc.html' },
  sharimBagiva: { path: '/choirs/sharim-bagiva/', title: 'שרים בגבעה', status: 'soon' },

  // פרויקטים
  projects: { path: '/projects/', title: 'פרויקטים מוזיקליים', status: 'designed', design: 'Projects.dc.html' },
  shirLeCholChag: { path: '/projects/shir-lechol-chag/', title: 'שיר לכל חג', status: 'designed', design: 'ShirLeCholChag.dc.html' },
  livingRoomSongs: { path: '/projects/living-room-songs/', title: 'שירים בסלון – Living Room Songs', status: 'designed', design: 'LivingRoomSongs.dc.html' },
  balcony: { path: '/projects/balcony/', title: 'שירים במרפסת', status: 'designed', design: 'Balcony.dc.html' },
  rabinovichSisters: { path: '/projects/rabinovich-sisters/', title: 'האחיות רבינוביץ׳', status: 'designed', design: 'RabinovichSisters.dc.html' },

  // שיעורים וקורסים
  cubaseNotation: { path: '/lessons/cubase-notation/', title: 'קורס תיווי בקיובייס', status: 'designed', design: 'CubaseNotation.dc.html' },
  studioOnePrime: { path: '/lessons/studio-one-prime/', title: 'קורס הפקה ב־Studio One Prime', status: 'designed', design: 'StudioOnePrime.dc.html' },
  musicProduction: { path: '/lessons/music-production/', title: 'סדרת הפקה מוזיקלית', status: 'designed', design: 'MusicProductionSeries.dc.html' },
  dorico: { path: '/lessons/dorico/', title: 'קורס תיווי ממוחשב בדוריקו', status: 'designed', design: 'DoricoCourse.dc.html' },
  musicTheory: { path: '/lessons/music-theory/', title: 'תאוריה מוזיקלית', status: 'designed', design: 'MusicTheory.dc.html' },
  theoryOnTheBar: { path: '/lessons/theory-on-the-bar/', title: 'תאוריה על הבר', status: 'designed', design: 'TheoryOnTheBar.dc.html' },
  coaching: { path: '/lessons/ensemble-coaching/', title: 'הדרכת הרכבי נוער ומבוגרים', status: 'soon' },
  recitals: { path: '/lessons/recitals/', title: 'רסיטלים – הגשת הרכבי נגינה לבגרות', status: 'designed', design: 'Recitals.dc.html' },
  graduates: { path: '/lessons/graduates/', title: 'בוגרים', status: 'soon' },

  // תת־אתר: זמר־יוצר
  songwriter: { path: '/songwriter/', title: 'קובי פז, זמר־יוצר', status: 'designed', design: 'Songwriter.dc.html' },
  clips: { path: '/songwriter/clips/', title: 'קליפים', status: 'designed', design: 'Clips.dc.html' },
  liveShows: { path: '/songwriter/shows/', title: 'הופעות', status: 'designed', design: 'LiveShows.dc.html' },
  songwriterCompositions: { path: '/songwriter/compositions/', title: 'שירים שהלחנתי לאחרים', status: 'designed', design: 'SongwriterCompositions.dc.html' },
  bikzeHabdidut: { path: '/songwriter/bikze-habdidut/', title: 'בקצה הבדידות', status: 'designed', design: 'AlbumBikzeHabdidut.dc.html' },

  // תת־אתר: אולפני גיטר
  guitarStudio: { path: '/guitar-studio/', title: 'אולפני גיטר', status: 'designed', design: 'GuitarStudio.dc.html' },
  studioGallery: { path: '/guitar-studio/gallery/', title: 'אולפני גיטר – גלריה', status: 'designed', design: 'StudioGallery.dc.html' },
  boutiqueClip: { path: '/guitar-studio/boutique-clip/', title: 'קליפ בוטיק – שיר וקליפ במתנה', status: 'designed', design: 'BoutiqueClip.dc.html' },
} satisfies Record<string, Route>;

export type RouteKey = keyof typeof routes;

export const url = (key: RouteKey, hash?: string) =>
  routes[key].path + (hash ? '#' + hash : '');
