// פרטים כלליים של האתר.
// פרטי הקשר של קובי (וואטסאפ ומייל לעמוד הבית ולכפתורי "צור קשר") עוד לא נקבעו.
// כל עוד השדה ריק, הכפתור המתאים פשוט לא מוצג.
export const site = {
  name: 'קובי פז',
  description: 'קובי פז – מלחין, מעבד ומנצח, מפיק מוזיקלי, איש סאונד ואיש חינוך.',
  whatsapp: '', // מספר בפורמט בינלאומי בלי +, למשל 9725XXXXXXXX
  email: '',
  social: {
    spotify: '',
    youtube: 'https://www.youtube.com/@kobipazmusic',
    instagram: '',
    facebook: '',
  },
};

export const waLink = (num: string) => `https://wa.me/${num}`;
