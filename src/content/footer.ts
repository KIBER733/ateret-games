import linkedin from '../assets/ui/ic-linkedin.svg';
import send from '../assets/ui/ic-send.svg';

const links = [{ label: 'LinkedIn', icon: linkedin, href: 'https://ua.linkedin.com/company/ateret-games' }];
const ticker = 'Ateret Games ⬩ ';

export default {
  en: {
    social: { title: 'We in social media', links },
    subscribe: { title: 'Subscribe to our news', placeholder: 'Email*', button: { label: 'Subscribe', icon: send } },
    privacy: { label: 'Privacy Policy', href: '/privacy-policy' },
    ticker,
  },
  uk: {
    social: { title: 'Ми в соцмережах', links },
    subscribe: { title: 'Підписуйтесь на наші новини', placeholder: 'Пошта*', button: { label: 'Підписатися', icon: send } },
    privacy: { label: 'Політика конфіденційності', href: '/privacy-policy' },
    ticker,
  },
};
