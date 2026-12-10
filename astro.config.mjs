import { defineConfig } from 'astro/config';

// GitHub Pages: https://KIBER733.github.io/ateret-games
export default defineConfig({
  site: 'https://kiber733.github.io',
  base: '/ateret-games',
  // Сторінки завантажуються заздалегідь при наведенні на посилання — переходи миттєві
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
