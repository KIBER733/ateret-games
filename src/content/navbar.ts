import logo from '../assets/ui/logo.svg';
import menu from '../assets/ui/ic-menu.svg';
import close from '../assets/ui/ic-close.svg';

const shared = { logo: { src: logo, alt: 'Ateret Games', href: '/' } };

export default {
  en: {
    ...shared,
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Our games', href: '/games' },
      { label: 'News', href: '/news' },
      { label: 'Career', href: '/career' },
    ],
    menu: { label: 'Open menu', icon: menu, closeLabel: 'Close menu', closeIcon: close }, // мобільне меню (< 1024px)
  },
  uk: {
    ...shared,
    links: [
      { label: 'Про нас', href: '/about' },
      { label: 'Наші ігри', href: '/games' },
      { label: 'Новини', href: '/news' },
      { label: 'Вакансії', href: '/career' },
    ],
    menu: { label: 'Відкрити меню', icon: menu, closeLabel: 'Закрити меню', closeIcon: close },
  },
};
