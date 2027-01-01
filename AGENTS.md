## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## כללי האתר

- **דפי הזמנה במפת האתר (החלטת קובי, 28.12.2026):** דף הזמנה לא מופיע כשורה נפרדת לצד העמוד שהוא שייך אליו, אלא כשורה קטנה ומוזחת מתחתיו ("הזמנת מופע" או "הזמנת הקורס").
  - זה קורה אוטומטית, גם בתפריט: מוסיפים ל-`src/data/routes.ts` כתובת שהיא כתובת העמוד ועוד `booking/`, ולא מוסיפים כלום ל-`menu.ts`.
- **בלי חיצי דפדוף (החלטת קובי, 29.12.2026):** לא מוסיפים כפתורי חיצים "הקודם / הבא" בשום עמוד. יוצא מן הכלל אחד: כפתורי הדילוג בנגן הרצף (`PlayAll.astro`), לבקשת קובי (1.1.2027). בנגנים בוחרים מהרשימה; בתמונות לוחצים על צד התמונה (`.turn-zone` ב-global.css), מחליקים או משתמשים במקלדת.
- **תפריט אחד לכל האתר (החלטת קובי, 31.12.2026):** הקטגוריות נמצאות ב-`src/data/menu.ts`, ומשם נבנים התפריט העליון, התפריט בטלפון, "מה אני עושה" בעמוד הבית וקיר "כל העבודות". כל דף מופיע בתפריט פעם אחת (יוצא מן הכלל: "הצצה אל מאחורי הקלעים", בשלוש קטגוריות, קובי 2.1.2027). עמוד חדש ב-`routes.ts` נכנס לתפריט לבד לפי תחילת הכתובת, ועמוד `soon` לא מופיע בו.
  - ניצוח הוא לא "יצירה" ולא הדרכת הרכבים: הוא תחת "בניצוחי: מקהלות ותזמורות". ההרכבים שקובי מנגן בהם נפרדים מהחבורות והתזמורות שהוא מנצח עליהן.
