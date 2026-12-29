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
  - זה קורה אוטומטית ב-`src/pages/sitemap.astro`: מוסיפים ל-`src/data/routes.ts` כתובת שהיא כתובת העמוד ועוד `booking/`, ולא מוסיפים כלום ל-`sections`.
- **בלי חיצי דפדוף (החלטת קובי, 29.12.2026):** לא מוסיפים כפתורי חיצים "הקודם / הבא" בשום עמוד. בנגנים בוחרים מהרשימה; בתמונות לוחצים על צד התמונה (`.turn-zone` ב-global.css), מחליקים או משתמשים במקלדת.
