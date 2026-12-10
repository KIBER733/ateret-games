import linkedin from '../assets/ui/ic-linkedin.svg';
import twitter from '../assets/ui/ic-twitter.svg';
import instagram from '../assets/ui/ic-instagram.svg';
import facebook from '../assets/ui/ic-facebook.svg';
import telegram from '../assets/ui/ic-telegram.svg';
import email from '../assets/ui/ic-email.svg';
import link from '../assets/ui/ic-link.svg';

// Кнопки «поділитися». {url} і {title} підставляються на клієнті (усі входження).
// Прев'ю посту соцмережі беруть з OG-тегів сторінки — працює лише на публічному домені, не на localhost.
// Instagram не має веб-шерингу: копіюємо посилання і відкриваємо Instagram.
const links = [
  { id: 'linkedin', icon: linkedin, href: 'https://www.linkedin.com/feed/?shareActive=true&text={title}%20{url}' },
  { id: 'twitter', icon: twitter, href: 'https://twitter.com/intent/tweet?url={url}&text={title}' },
  { id: 'instagram', icon: instagram, href: 'https://www.instagram.com/', copy: true },
  { id: 'facebook', icon: facebook, href: 'https://www.facebook.com/sharer/sharer.php?u={url}' },
  { id: 'telegram', icon: telegram, href: 'https://t.me/share/url?url={url}&text={title}' },
  { id: 'email', icon: email, href: 'mailto:?subject={title}&body={url}' },
  { id: 'copy', icon: link, copy: true },
];
const withLabels = (labels: string[]) => links.map((l, i) => ({ ...l, label: labels[i] }));

export default {
  en: {
    title: 'Thanks for sharing!',
    copied: 'Link copied!',
    links: withLabels(['Share on LinkedIn', 'Share on X', 'Share on Instagram', 'Share on Facebook', 'Share on Telegram', 'Share by email', 'Copy link']),
  },
  uk: {
    title: 'Дякуємо, що поділилися!',
    copied: 'Посилання скопійовано!',
    links: withLabels(['Поділитися в LinkedIn', 'Поділитися в X', 'Поділитися в Instagram', 'Поділитися у Facebook', 'Поділитися в Telegram', 'Надіслати поштою', 'Копіювати посилання']),
  },
};
