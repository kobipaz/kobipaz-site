// הפרברים: פרטים משותפים לעמוד ההרכב ולעמוד הזמנת המופע. הופעה חדשה מוסיפים כאן, במקום אחד.
export const facebook = 'https://www.facebook.com/TheParvarim';
// ההזמנות אצל צפריר, קום הפקות. הטופס בעמוד ההזמנה נשלח לאותו מייל
export const booking = { phone: '+972522635490', phoneLabel: '052-2635490', email: 'kum.hafakot@gmail.com', whatsapp: '972522635490',
  // מפתח ציבורי של Web3Forms (טופס Haparvarim, בחשבון של קובי): מיועד להופיע בקוד העמוד, אינו סוד
  accessKey: '94aaaffc-8839-42e1-b62b-ec76a430c0e4' };

export const gigs: { date: string; place: string; time?: string; url: string }[] = [
  { date: '5.1.27', place: 'תיאטרון גבעתיים', time: '20:00', url: 'https://t-g.smarticket.co.il/%D7%94%D7%A4%D7%A8%D7%91%D7%A8%D7%99%D7%9D_-_%D7%90%D7%95%D7%A8%D7%99_%D7%94%D7%A8%D7%A4%D7%96_%D7%95%D7%A7%D7%95%D7%91%D7%99_%D7%A4%D7%96?id=13374' },
  { date: '14.1.27', place: 'מרכז תרבות סביון', time: '20:00', url: 'https://savyon.smarticket.co.il/%D7%94%D7%A4%D7%A8%D7%91%D7%A8%D7%99%D7%9D_-_%D7%90%D7%95%D7%A8%D7%99_%D7%94%D7%A8%D7%A4%D7%96_%D7%95%D7%A7%D7%95%D7%91%D7%99_%D7%A4%D7%96_' },
  { date: '20.1.27', place: 'מועדון ״הגולה״, פתח תקווה', time: '20:45', url: 'https://tic.li/OX6EJrg' },
];
