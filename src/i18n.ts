// Мови сайту: перша — за замовчуванням (без префікса в адресі), решта — /<код>/...
// Нова мова: додати сюди + ключ у кожен файл src/content/*.ts + сторінки в src/pages/<код>/
export const locales = { en: 'English', uk: 'Українська' } as const;
export type Locale = keyof typeof locales;

const codes = Object.keys(locales) as Locale[];
export const defaultLocale = codes[0];

// Префікс сайту (astro.config base), напр. /ateret-games — без слеша в кінці
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
// Шлях без base: /ateret-games/uk/news → /uk/news
const stripBase = (path: string) => (BASE && path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path);

export const getLocale = (url: URL): Locale => {
  const path = stripBase(url.pathname);
  return codes.find((l) => l !== defaultLocale && (path === `/${l}` || path.startsWith(`/${l}/`))) ?? defaultLocale;
};

// Часові пояси країн для автовибору мови (окрім мови браузера)
export const regions: Partial<Record<Locale, string[]>> = {
  uk: ['Europe/Kyiv', 'Europe/Kiev', 'Europe/Uzhgorod', 'Europe/Zaporozhye'],
};

// Наступна мова для перемикача в навбарі (по колу)
export const nextLocale = (locale: Locale) => codes[(codes.indexOf(locale) + 1) % codes.length];

// Шлях без base і мовного префікса: /ateret-games/uk/news → /news
export const stripLocale = (path: string) => {
  const p = stripBase(path);
  const l = getLocale(new URL(p, 'http://x'));
  return l === defaultLocale ? p : p.slice(l.length + 1) || '/';
};

// Внутрішнє посилання для мови (з base): /news → /ateret-games/uk/news
export const localize = (href: string, locale: Locale) => {
  if (!href.startsWith('/')) return href;
  const path = locale === defaultLocale ? href : `/${locale}${href === '/' ? '' : href}`;
  return BASE + path;
};

// Тексти поточної мови з контент-файлу виду { en: {...}, uk: {...} }
export const t = <T>(content: Record<Locale, T>, url: URL) => content[getLocale(url)];
