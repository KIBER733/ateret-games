import investors from '../assets/coop/investors.png';
import creators from '../assets/coop/creators.png';
import tech from '../assets/coop/tech.png';
import marketing from '../assets/coop/marketing.png';

export default {
  en: {
    title: 'Interested in cooperation?',
    description:
      'The Priest: Echoes of Path project is currently in the prototype stage. We are looking for partners ready to join us on the path of developing the game and the Ateret Games studio.',
    partnership: {
      title: 'We are open to different forms of cooperation',
      cards: [
        { image: investors, title: 'Investors & Publishers', text: 'Financial support and strategic partnership.' },
        { image: creators, title: 'Content Creators', text: 'Musicians, artists, and animators who want to contribute to creating a unique atmosphere.' },
        { image: tech, title: 'Technology Companies', text: 'Services that provide tools or technical support.' },
        { image: marketing, title: 'Marketologists', text: 'Communities, bloggers, and media outlets that will help tell the story of the game' },
      ],
    },
    reasons: {
      title: "Why it's worth to join",
      cards: [
        { numeral: 'i', text: 'Participation in the development of an original RPG horror game with a unique concept of moral choice.' },
        { numeral: 'ii', text: 'The opportunity to influence the future of the indie studio Ateret Games.' },
        { numeral: 'iii', text: "Appearance in the project's media & materials (partner credits on the website, in trailers, and in campaigns)." },
        { numeral: 'iv', text: 'Access to early materials and demo versions.' },
      ],
    },
    button: { label: 'Become a partner' },
  },
  uk: {
    title: 'Зацікавлені в співпраці?',
    description:
      'Проєкт The Priest: Echoes of Path зараз знаходиться на етапі створення прототипу. Ми шукаємо партнерів, готових розділити з нами шлях розвитку гри та студії Ateret Games.',
    partnership: {
      title: 'Ми відкриті для різних форматів співпраці',
      cards: [
        { image: investors, title: 'Інвестори та видавці', text: 'Фінансова підтримка та стратегічне партнерство.' },
        { image: creators, title: 'Творці контенту', text: 'Музиканти, художники, аніматори, що хочуть долучитися до створення унікальної атмосфери.' },
        { image: tech, title: 'Технологічні компанії', text: 'Сервіси, що надають інструменти або технічну підтримку.' },
        { image: marketing, title: 'Маркетологи', text: 'Спільноти, блогери та медіа, які допоможуть розповісти про гру.' },
      ],
    },
    reasons: {
      title: 'Чому варто долучитися',
      cards: [
        { numeral: 'i', text: 'Участь у розвитку оригінального RPG-хорору з унікальною концепцією морального вибору.' },
        { numeral: 'ii', text: 'Можливість впливати на майбутнє інді-студії Ateret Games.' },
        { numeral: 'iii', text: 'Помітність в медіа та матеріалах проєкту (згадування партнерів на сайті, у трейлерах, у кампаніях).' },
        { numeral: 'iv', text: 'Доступ до ранніх матеріалів і демо-версій.' },
      ],
    },
    button: { label: 'Стати партнером' },
  },
};
