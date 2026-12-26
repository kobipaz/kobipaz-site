// פרטים כלליים של האתר.
// פרטי הקשר של קובי (וואטסאפ ומייל לעמוד הבית ולכפתורי "צור קשר") עוד לא נקבעו.
// כל עוד השדה ריק, הכפתור המתאים פשוט לא מוצג.
export const site = {
  name: 'קובי פז',
  description: 'קובי פז – מלחין, מעבד ומנצח, מפיק מוזיקלי, איש סאונד ואיש חינוך.',
  whatsapp: '', // מספר בפורמט בינלאומי בלי +, למשל 9725XXXXXXXX
  email: '',
  // ניטור (Umami). websiteId ריק = הניטור כבוי. המזהה אינו סודי – הוא גלוי ממילא בקוד העמוד
  analytics: {
    websiteId: '2c227873-3763-4c8e-916e-7b8d8f15348b',
    src: 'https://cloud.umami.is/script.js',
    domains: 'kobipaz.co.il,www.kobipaz.co.il',
  },
  social: {
    spotify: '',
    youtube: 'https://www.youtube.com/@kobipazmusic',
    instagram: '',
    facebook: '',
  },
};

export const waLink = (num: string) => `https://wa.me/${num}`;
