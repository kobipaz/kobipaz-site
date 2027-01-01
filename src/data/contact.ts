// דף "צור קשר": נושאי הפנייה ופרטי הקשר של קובי.
// הקלטות וקליפ בוטיק לא כאן: הם דרך אולפני גיטר (קובי, 31.12.2026).
// קישור לדף עם נושא שכבר נבחר: contactUrl('lessons'). בלי נושא: url('contact').
import { url } from './routes';

// המייל שמוצג לגולשים הוא של האולפן. המייל הפרטי של קובי לא מופיע באתר (קובי, 1.1.2027); הטפסים ממשיכים להגיע אליו דרך המפתח שלמטה
export const contact = { whatsapp: '972549765098', whatsappLabel: '054-9765098', email: 'guitarstudios.music@gmail.com' };
// מפתח ציבורי של Web3Forms (מגיע למייל של קובי, אותו מפתח כמו בהזמנת הקורס בדוריקו). מיועד להופיע בקוד העמוד, אינו סוד
export const accessKey = '34116b44-32b4-4268-aed6-0f4d9c380bdf';

export const contactTopics = {
  show: 'הזמנת הופעה',
  production: 'הפקת שיר או אלבום',
  mix: 'מיקס ומאסטרינג',
  arranging: 'עיבודים ותזמורים',
  direction: 'עיבודים וניהול מוזיקלי למופע',
  media: 'מוזיקה למדיה (תאטרון, קולנוע, טלוויזיה)',
  song: 'הלחנת שיר',
  lessons: 'שיעורים וקורסים',
  coaching: 'הדרכת הרכבים',
  build: 'בניית אולפן או חדר הקלטות',
} as const;
export type ContactTopic = keyof typeof contactTopics;
export const otherTopic = 'נושא אחר';

export const contactUrl = (topic?: ContactTopic) => url('contact') + (topic ? `?topic=${topic}` : '');
