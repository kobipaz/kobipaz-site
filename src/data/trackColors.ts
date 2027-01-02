// צבע לכל משפחת כלים, כמו ערוצים בתוכנת הקלטה. משמש בראש עמוד "הפקות אולפן" וברשימות הנגנים שבו (2.1.2027)
export const trackColors = { voice: '#ff9478', drums: '#7dbdf5', bass: '#b3a5f5', guitar: '#62cbab', bouzouki: '#bcd96a', keys: '#f7c948', wind: '#f4a0c4', strings: '#d8b48c' } as const;
export type Track = keyof typeof trackColors;

const words: [Track, RegExp][] = [
  ['voice', /קולות|שירה/],
  ['drums', /תופים|הקשה/],
  ['bass', /(?:גיטרה |ו)בס|[ ,]בס(?![א-ת])/],
  ['guitar', /גיטר(?:ה|ות)(?! בס)/],
  ['bouzouki', /בוזוקי/],
  ['keys', /פסנתר|קלידים|המונד|רודס|מקלדות|אקורדיון/],
  ['wind', /נשיפה|סקסופון|חליל/],
  ['strings', /כינור|צ׳לו|כלי קשת/],
];
/** הכלים שבשורת קרדיט, לפי הסדר שבו הם כתובים. ריק = לא תפקיד של נגינה או שירה (מיקס, צילום וכו׳) */
export const tracksOf = (role: string): Track[] =>
  /הקלט|עריכ|ביצוע|הדרכה/.test(role) ? [] : words
    .map(([t, re]) => ({ t, at: role.search(re) })).filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at).map((x) => x.t);
