// יושבים על הגדר: פרטי הזמנות משותפים לעמוד ההרכב ולעמוד הזמנת המופע.
// ההזמנות אצל צפריר, קום הפקות; המייל של ההרכב – מייל נוסף ולעדכונים
export const booking = { phone: '+972522635490', phoneLabel: '052-2635490', email: 'kum.hafakot@gmail.com', whatsapp: '972522635490',
  // מפתח ציבורי של Web3Forms (טופס Yoshvim Al Hagader, בחשבון של קובי): מיועד להופיע בקוד העמוד, אינו סוד
  accessKey: '49a0d870-afb9-460c-93ee-28c95a11d20b' };
export const bandEmail = 'yoshvimalhagader@gmail.com';

export const songs = ['קפה טורקי', 'קח לך אשה', 'יש בי אהבה', 'אוהב להיות בבית', 'שיר השיירה', 'אמא אדמה', 'עוף גוזל'];

export const cast = [
  { name: 'קובי פז', role: 'שירה וגיטרה', instrument: 'guitar' },
  { name: 'גיל קיטה', role: 'שירה וקלידים', instrument: 'keys' },
  { name: 'אור בנימין', role: 'תופים וכלי הקשה', instrument: 'drums' },
] as const;
