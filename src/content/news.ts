import ourProgress from '../assets/news/our-progress.png';
import atmosphere from '../assets/news/the-atmosphere.png';
import thePriest from '../assets/news/the-priest.png';
import gallery1 from '../assets/games/gallery-1.png';
import gallery2 from '../assets/games/gallery-2.png';
import gallery3 from '../assets/games/gallery-3.png';
import gallery4 from '../assets/games/gallery-4.png';

// Статті (пізніше — з CMS). slug — адреса внутрішньої сторінки /news/<slug>
export type Article = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  preview: ImageMetadata;
  excerpt: string;
  body: string[];
  images: ImageMetadata[];
};

const articlesEn: Article[] = [
  {
    slug: 'our-progress',
    title: 'Our Progress',
    date: '2025-07-25',
    preview: ourProgress,
    excerpt: '"We continue to develop the world of The Priest: Echoes of Path. In a game where the line between holiness and curse is thinner than the edge of a sword, even the interiors tell stories... "',
    body: [
      'This is exactly what the atmosphere of the world of The Priest game will be: the trunks of crooked trees and crumbling tombstones create a feeling of decline of faith and hopelessness, and the heavy silence is broken only by the cries of crows and the distant echo of bells, when every step on damp ground increases the tension, because the light inside the temple is the only hope, dangerous creatures and cursed souls hide beyond the limit of its protection.',
      'The soft light of candles and the exquisite gilded ornaments of the altar, emphasizing the festive but austere grandeur of the place, seem to embody the image of "Justice", reminding that decisions here always have irreversible consequences. 11. 👀',
    ],
    // TODO: тимчасові зображення (у макеті плейсхолдери) — замінити з CMS
    images: [gallery1, gallery2, gallery3, gallery4],
  },
  {
    slug: 'the-atmosphere',
    title: 'The Atmosphere',
    date: '2025-07-02',
    preview: atmosphere,
    excerpt: 'This is exactly what the atmosphere of the world of The Priest game will be: the trunks of crooked trees and crumbling tombstones create a feeling of decline of faith and hopelessness...',
    // TODO: повний текст статті — з CMS
    body: ['This is exactly what the atmosphere of the world of The Priest game will be: the trunks of crooked trees and crumbling tombstones create a feeling of decline of faith and hopelessness...'],
    images: [],
  },
  {
    slug: 'the-priest-echoes-of-path',
    title: 'The Priest: Echoes of Path',
    date: '2025-04-17',
    preview: thePriest,
    excerpt: 'Our project is rapidly growing, we are carefully selecting/creating characters, story, atmosphere and locations that will be in the prototype and later in the game...',
    // TODO: повний текст статті — з CMS
    body: ['Our project is rapidly growing, we are carefully selecting/creating characters, story, atmosphere and locations that will be in the prototype and later in the game...'],
    images: [],
  },
];


// Українські версії статей (slug, дата, зображення — ті самі)
const uk: Record<string, Pick<Article, 'title' | 'excerpt' | 'body'>> = {
  'our-progress': {
    title: 'Наш прогрес',
    excerpt: '"Ми продовжуємо розвивати світ The Priest: Echoes of Path. У грі, де межа між святістю та прокляттям тонша за лезо меча, навіть інтер’єри розповідають історії... "',
    body: [
      'Саме такою буде атмосфера світу гри The Priest: стовбури кривих дерев і надщерблені надгробки створюють відчуття занепаду віри та безнадії, а важку тишу порушують лише крики воронів і далеке відлуння дзвонів, коли кожен крок по вологій землі посилює напругу, адже світло всередині храму — єдина надія, а за межею його захисту ховаються небезпечні створіння та прокляті душі.',
      'М’яке світло свічок і вишукані позолочені орнаменти вівтаря, що підкреслюють урочисту, але сувору велич місця, ніби втілюють образ «Справедливості», нагадуючи, що рішення тут завжди мають незворотні наслідки. 11. 👀',
    ],
  },
  'the-atmosphere': {
    title: 'Атмосфера',
    excerpt: 'Саме такою буде атмосфера світу гри The Priest: стовбури кривих дерев і надщерблені надгробки створюють відчуття занепаду віри та безнадії...',
    body: ['Саме такою буде атмосфера світу гри The Priest: стовбури кривих дерев і надщерблені надгробки створюють відчуття занепаду віри та безнадії...'],
  },
  'the-priest-echoes-of-path': {
    title: 'The Priest: Echoes of Path',
    excerpt: 'Наш проєкт стрімко зростає, ми ретельно підбираємо та створюємо персонажів, сюжет, атмосферу й локації, які будуть у прототипі, а згодом і в грі...',
    body: ['Наш проєкт стрімко зростає, ми ретельно підбираємо та створюємо персонажів, сюжет, атмосферу й локації, які будуть у прототипі, а згодом і в грі...'],
  },
};
const articlesUk = articlesEn.map((a) => ({ ...a, ...uk[a.slug] }));
const byDate = (list: Article[]) => [...list].sort((a, b) => b.date.localeCompare(a.date));

const dateLocales = { en: 'en-US', uk: 'uk-UA' };
export const formatDate = (date: string, locale: keyof typeof dateLocales) =>
  new Date(date).toLocaleDateString(dateLocales[locale], { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const otherVisible = 4; // скільки інших новин видно до Show more

export default {
  en: {
    title: 'News',
    articles: byDate(articlesEn),
    inner: { other: 'Other news', otherVisible, showMore: 'Show more' },
  },
  uk: {
    title: 'Новини',
    articles: byDate(articlesUk),
    inner: { other: 'Інші новини', otherVisible, showMore: 'Показати більше' },
  },
};
