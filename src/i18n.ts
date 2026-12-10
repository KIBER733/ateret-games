// Мови сайту: перша — за замовчуванням (без префікса в адресі), решта — /<код>/...
// Нова мова: додати сюди + ключ у кожен файл src/content/*.ts + сторінки в src/pages/<код>/
export const locales = { en: 'English', uk: 'Українська' } as const;
export type Locale = keyof typeof locales;

const codes = Object.keys(locales) as Locale[];
export const defaultLocale = codes[0];

export const getLocale = (url: URL): Locale =>
  codes.find((l) => l !== defaultLocale && (url.pathname === `/${l}` || url.pathname.startsWith(`/${l}/`))) ?? defaultLocale;

// Часові пояси країн для автовибору мови (окрім мови браузера)
export const regions: Partial<Record<Locale, string[]>> = {
  uk: ['Europe/Kyiv', 'Europe/Kiev', 'Europe/Uzhgorod', 'Europe/Zaporozhye'],
};

// Наступна мова для перемикача в навбарі (по колу)
export const nextLocale = (locale: Locale) => codes[(codes.indexOf(locale) + 1) % codes.length];

// Шлях без мовного префікса: /uk/news → /news
export const stripLocale = (path: string) => {
  const l = getLocale(new URL(path, 'http://x'));
  return l === defaultLocale ? path : path.slice(l.length + 1) || '/';
};

// Внутрішнє посилання для мови: /news → /uk/news
export const localize = (href: string, locale: Locale) =>
  locale === defaultLocale || !href.startsWith('/') ? href : `/${locale}${href === '/' ? '' : href}`;

// Тексти поточної мови з контент-файлу виду { en: {...}, uk: {...} }
export const t = <T>(content: Record<Locale, T>, url: URL) => content[getLocale(url)];
