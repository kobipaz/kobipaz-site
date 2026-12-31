// הסרטים בעמוד "הלחנה לקולנוע וטלוויזיה", בעברית ובאנגלית. משמש גם את /en/film-tv/
export type Txt = { paras: string[]; score: string; credits: { role: string; name: string }[] };
export const films: { title: string; heb: string; kind: string; year: string; tag: string; id: string; he: Txt; en: Txt }[] = [
  // פרטי ההקרנה מהזמנת הפסטיבל (קובי, 31.12.2026)
  {
    title: 'The Lodz Guide', heb: 'המדריך ללודג׳', kind: 'סרט קצר', year: '2019', tag: 'פסטיבל הקולנוע היהודי ירושלים', id: '3vaK0YP9scM',
    he: {
      paras: ['הסרט הוקרן בפסטיבל הקולנוע היהודי ה־21 בירושלים, בדצמבר 2019, בסינמטק ירושלים, במסגרת ״ירושלים – לודז׳: קצב של שתי ערים״.'],
      score: 'מוזיקה מקורית שכתבתי לסרט.',
      credits: [
        { role: 'הקרנה', name: 'פסטיבל הקולנוע היהודי ירושלים · סינמטק ירושלים, 21.12.2019' },
        { role: 'מוזיקה מקורית', name: 'קובי פז' },
      ],
    },
    en: {
      paras: ['The film was screened at the 21st Jerusalem Jewish Film Festival in December 2019, at the Jerusalem Cinematheque, as part of “Jerusalem–Lodz: A Rhythm of Two Cities”.'],
      score: 'Original music I wrote for the film.',
      credits: [
        { role: 'Screening', name: 'Jerusalem Jewish Film Festival · Jerusalem Cinematheque, 21 December 2019' },
        { role: 'Original music', name: 'Kobi Paz' },
      ],
    },
  },
  {
    title: 'Second Class Mail', heb: 'דואר מחלקה שנייה', kind: 'סרט אנימציה קצר', year: '1984 · פסקול 2019', tag: 'אנימציה · פסקול חדש', id: '3L1qyjc3e7g',
    he: {
      paras: [
        'סרט של אליסון סנודן על אישה מבוגרת שמחפשת אהבה וחברה – עם סוף בלתי צפוי. אליסון יצרה אותו כסטודנטית בבית הספר הלאומי לקולנוע וטלוויזיה (NFTS) ב־1984. דייוויד כתב איתה את התסריט, עשה את הסאונד וחלק מהאנימציה. הסרט נעשה בשלושה חודשים בלבד, בסוף ארבע שנות לימוד שהוקדשו בעיקר לצילום חי.',
        'בצוות היו שמות גדולים בעולם האנימציה – ניק פארק, מארק בייקר ובארי בייקר. הסרט אורך 4 דקות בלבד, אבל זכה בכמה פרסים, ביניהם סרט הסטודנטים הטוב ביותר באנסי, והיה מועמד לאוסקר. כאן – הגרסה המשוחזרת הדיגיטלית.',
      ],
      score: 'פסקול חדש שכתבתי לסרט ב־2019, כעבודת הגמר בקורס ״מוזיקה לסרטים״ של פרופ׳ סלבה גנלין, בלימודי התואר השני בהלחנה לקולנוע ולבמה באקדמיה למוסיקה ולמחול בירושלים.',
      credits: [
        { role: 'בימוי', name: 'אליסון סנודן' },
        { role: 'תסריט, סאונד ואנימציה', name: 'דייוויד' },
        { role: 'בצוות', name: 'ניק פארק, מארק בייקר, בארי בייקר' },
        { role: 'פרסים', name: 'סרט הסטודנטים הטוב ביותר באנסי · מועמדות לאוסקר' },
        { role: 'מוזיקה מקורית', name: 'קובי פז (2019)' },
      ],
    },
    en: {
      paras: [
        'Second Class Mail is a film by Alison Snowden and is about an old woman’s quest for love and companionship, with an unexpected ending. Alison made it as a student at the National Film and Television School in 1984. David co-wrote it, did the sound and some of the animation. It was made in just three months at the end of their four year film school course, which otherwise, consisted of live action work.',
        'The crew on the film included such big time animation names as Nick Park, Mark Baker and Barry Baker. Second Class Mail runs only 4 minutes, but it won a number of awards including best student film at Annecy and an Oscar nomination. This is the digitally restored version of the film.',
      ],
      score: 'A new score I wrote in 2019 as the final assignment in Prof. Slava Ganelin’s “Music for Films” course, during my Master’s studies in Composition for Film and Stage at the Jerusalem Academy of Music and Dance.',
      credits: [
        { role: 'Director', name: 'Alison Snowden' },
        { role: 'Co-writer, sound, animation', name: 'David' },
        { role: 'Crew', name: 'Nick Park, Mark Baker, Barry Baker' },
        { role: 'Awards', name: 'Best Student Film, Annecy · Oscar nomination' },
        { role: 'Original music', name: 'Kobi Paz (2019)' },
      ],
    },
  },
  {
    title: 'Tom and Jerry', heb: 'טום וג׳רי', kind: 'סדרת סרטים מצוירים', year: 'מאז 1940', tag: 'סרט מצויר · פסקול חדש', id: 'CFwNTXqXQ88',
    he: {
      paras: ['טום וג׳רי היא סדרת סרטים מצוירים אמריקאית בסגנון קומדיית סלפסטיק, שיצרו ויליאם האנה וג׳וזף ברברה ב־1940. במרכזה היריבות בין טום, החתול, לג׳רי, העכבר. בפרקים רבים מופיעות גם כמה דמויות חוזרות.'],
      score: 'פסקול חדש שכתבתי לפרק במסגרת לימודי התואר השני בהלחנה לקולנוע ולבמה, באקדמיה למוסיקה ולמחול בירושלים.',
      credits: [
        { role: 'יוצרים', name: 'ויליאם האנה וג׳וזף ברברה' },
        { role: 'סוגה', name: 'קומדיית סלפסטיק מצוירת' },
        { role: 'מוזיקה מקורית', name: 'קובי פז – תואר שני, האקדמיה למוסיקה ולמחול בירושלים' },
      ],
    },
    en: {
      paras: ['Tom and Jerry is an American comedy slapstick cartoon series created in 1940 by William Hanna and Joseph Barbera. It centers on a rivalry between the title characters Tom, a cat, and Jerry, a mouse. Many episodes also feature several recurring characters.'],
      score: 'A new score I wrote for the episode as part of my Master’s studies in Composition for Film and Stage at the Jerusalem Academy of Music and Dance.',
      credits: [
        { role: 'Created by', name: 'William Hanna & Joseph Barbera' },
        { role: 'Genre', name: 'Slapstick comedy cartoon' },
        { role: 'Original music', name: 'Kobi Paz – Master’s studies, Jerusalem Academy of Music and Dance' },
      ],
    },
  },
];
