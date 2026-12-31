// הגרסה האנגלית: העמודים, ולאיזה עמוד עברי כל אחד מקביל.
// עמוד חדש באנגלית: קובץ ב-src/pages/en ושורה כאן. מכאן נבנים התפריט האנגלי, מעבר השפה וסימון השפות לגוגל.
import { url } from './routes';

export const enPages = {
  home: { en: '/en/', he: url('home'), label: 'Home' },
  about: { en: '/en/about/', he: url('about'), label: 'About' },
  film: { en: '/en/film-tv/', he: url('filmTv'), label: 'Film & TV' },
  arrangements: { en: '/en/arrangements/', he: url('arrangements'), label: 'Arrangements' },
  lessons: { en: '/en/lessons/', he: url('lessons'), label: 'Lessons' },
  dorico: { en: '/en/lessons/dorico/', he: url('dorico'), label: 'Dorico course' },
  contact: { en: '/en/contact/', he: url('contact'), label: 'Contact' },
} as const;
export type EnKey = keyof typeof enPages;
export const enUrl = (k: EnKey) => enPages[k].en;

export function pairOf(pathname: string) {
  const p = pathname.endsWith('/') ? pathname : pathname + '/';
  return Object.values(enPages).find((x) => x.en === p || x.he === p);
}

// שמות האמנים באנגלית, לפי הסדר האלפביתי של השם הפרטי
export const enArtists = [
  'Shlomo Gronich', 'Ilanit', 'Shuli Natan', 'Ran Eliran', 'Gidi Koren', 'Israel Gurion', 'Dani Granot', 'Edna Goren', 'Natan Yonatan',
  'Uzi Fuchs', 'Yair Klinger', 'Haim Romano', 'Naomi Polani', 'Nira Rabinovich', 'Effi Netzer', 'Lea Koenig', 'Gabi Berlin', 'Sarale Sharon',
  'Nurit Hirsh', 'Talma Alyagon-Rose', 'Irit Dotan', 'Meshi Kleinstein', 'Hani Dinur', 'The Brothers & the Sisters', 'Micha Biton',
  'Avshalom Kor', 'Kobi Arieli', 'Nirit Milis', 'Adi Avrahami', 'Noam Gilor', 'Yoram Rotem', 'Alona Alexander', 'Lea Shabat', 'Dafna Armoni', 'Rachel Shapira',
].sort((a, b) => a.localeCompare(b, 'en'));
