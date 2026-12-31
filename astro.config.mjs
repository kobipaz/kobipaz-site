// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // הכתובת הציבורית של האתר (GitHub Pages עם דומיין משלנו, לכן בלי base)
  site: 'https://kobipaz.co.il',
  // הדף הכפול אוחד עם /compositions/ (31.12.2026). קישורים ישנים מועברים לשם
  redirects: { '/songwriter/compositions/': '/compositions/' },
});
