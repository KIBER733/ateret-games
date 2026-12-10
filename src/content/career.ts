import scroll from '../assets/career/scroll.png';
import star from '../assets/career/star.png';
import crown from '../assets/career/crown.png';
import chest from '../assets/career/chest.png';
import growth1 from '../assets/career/growth-1.png';
import growth2 from '../assets/career/growth-2.png';
import growth3 from '../assets/career/growth-3.png';
import growth4 from '../assets/career/growth-4.png';

// Вакансія (пізніше — з CMS). slug — адреса внутрішньої сторінки /career/<slug>, однаковий для всіх мов
export type Job = {
  slug: string;
  title: string;
  department: string; // чіп відділу, напр. Engineering
  skills: string[]; // чіпи навичок, напр. Unreal Engine
  level: string; // Junior / Middle / Senior ...
  years?: number; // роки досвіду
  workplace: string; // Remote / Office / Hybrid
  employment: string; // Full-time / Part-time / Volunteer
  volunteer?: boolean; // волонтерство — зарплата не показується
  location: string; // Ukraine / EU countries / Worldwide ...
  testAssignment?: boolean;
  salary?: string;
  negotiable?: boolean; // toggle в CMS: замість суми показується «Negotiable»
  description: string[];
  responsibilities: string[];
  lookingFor: string[];
  offer: string[];
};

// TODO: демо-вакансії — замінити даними з CMS
const jobsEn: Job[] = [
  {
    slug: 'unreal-engine-developer',
    title: 'Unreal Engine Developer',
    department: 'Engineering',
    skills: ['Unreal Engine', 'C++'],
    level: 'Middle',
    years: 2,
    workplace: 'Remote',
    employment: 'Part-time',
    location: 'Worldwide',
    testAssignment: true,
    salary: '$1,500–2,000',
    description: ['Develop gameplay systems for The Priest: Echoes of Path together with the design team.'],
    responsibilities: ['Implement gameplay mechanics in Unreal Engine', 'Optimize performance', 'Work with designers and artists'],
    lookingFor: ['Experience with Unreal Engine and C++', 'Understanding of game architecture', 'Teamwork skills'],
    offer: ['Remote work in a flexible schedule', 'Influence on the project', 'Professional team'],
  },
  {
    slug: '3d-artist',
    title: '3D Artist',
    department: 'Art',
    skills: ['Blender', 'Substance Painter'],
    level: 'Junior',
    years: 1,
    workplace: 'Remote',
    employment: 'Volunteer',
    volunteer: true,
    location: 'EU countries',
    testAssignment: true,
    description: ['Create props and environment assets for the dark world of The Priest.'],
    responsibilities: ['Model and texture game assets', 'Prepare assets for Unreal Engine'],
    lookingFor: ['Portfolio with 3D works', 'Knowledge of PBR texturing'],
    offer: ['Experience in a game project', 'Mutual support of professionals', 'Prospect of moving to full-time'],
  },
  {
    slug: 'game-designer',
    title: 'Game Designer',
    department: 'Design',
    skills: ['Level Design', 'Narrative'],
    level: 'Senior',
    years: 4,
    workplace: 'Remote',
    employment: 'Full-time',
    location: 'Ukraine',
    negotiable: true,
    description: ['Shape the mechanics, levels and story of our game.'],
    responsibilities: ['Design levels and gameplay', 'Write design documentation', 'Balance the game'],
    lookingFor: ['Shipped projects', 'Strong communication skills'],
    offer: ['Full-time position', 'Percentage of the income'],
  },
];

const jobsUk: Job[] = [
  {
    slug: 'unreal-engine-developer',
    title: 'Розробник Unreal Engine',
    department: 'Розробка',
    skills: ['Unreal Engine', 'C++'],
    level: 'Мідл',
    years: 2,
    workplace: 'Віддалено',
    employment: 'Неповний день',
    location: 'Весь світ',
    testAssignment: true,
    salary: '$1,500–2,000',
    description: ['Розробляй геймплейні системи для The Priest: Echoes of Path разом з командою дизайнерів.'],
    responsibilities: ['Реалізація геймплейних механік в Unreal Engine', 'Оптимізація продуктивності', 'Співпраця з дизайнерами та художниками'],
    lookingFor: ['Досвід роботи з Unreal Engine та C++', 'Розуміння архітектури ігор', 'Навички командної роботи'],
    offer: ['Віддалена робота за гнучким графіком', 'Вплив на проєкт', 'Команда професіоналів'],
  },
  {
    slug: '3d-artist',
    title: '3D-художник',
    department: 'Арт',
    skills: ['Blender', 'Substance Painter'],
    level: 'Джуніор',
    years: 1,
    workplace: 'Віддалено',
    employment: 'Волонтерство',
    volunteer: true,
    location: 'Країни ЄС',
    testAssignment: true,
    description: ['Створюй предмети та елементи оточення для темного світу The Priest.'],
    responsibilities: ['Моделювання і текстурування ігрових асетів', 'Підготовка асетів для Unreal Engine'],
    lookingFor: ['Портфоліо з 3D-роботами', 'Знання PBR-текстурування'],
    offer: ['Досвід в ігровому проєкті', 'Взаємопідтримка професіоналів', 'Перспектива переходу на full-time'],
  },
  {
    slug: 'game-designer',
    title: 'Гейм-дизайнер',
    department: 'Дизайн',
    skills: ['Дизайн рівнів', 'Наратив'],
    level: 'Сеньйор',
    years: 4,
    workplace: 'Віддалено',
    employment: 'Повний день',
    location: 'Україна',
    negotiable: true,
    description: ['Формуй механіки, рівні та сюжет нашої гри.'],
    responsibilities: ['Дизайн рівнів і геймплею', 'Написання дизайн-документації', 'Балансування гри'],
    lookingFor: ['Випущені проєкти', 'Сильні комунікативні навички'],
    offer: ['Повна зайнятість', 'Відсоток від доходу'],
  },
];

const growthImages = [growth1, growth2, growth3, growth4];
const sectionImages = { description: scroll, responsibilities: star, lookingFor: crown, offer: chest };
type SectionKey = keyof typeof sectionImages;
// Блоки внутрішньої сторінки: key — поле вакансії
const sections = (titles: Record<SectionKey, string>) =>
  (Object.keys(sectionImages) as SectionKey[]).map((key) => ({ key, title: titles[key], image: sectionImages[key] }));

export default {
  en: {
    title: 'Open Positions',
    description: 'Explore our job openings and find a role that matches your skills and interests. Click on a job title to learn more and apply.',
    jobs: jobsEn,
    yearsLabel: 'Years of experience:',
    testLabel: 'Test Assignment',
    negotiableLabel: 'Negotiable',
    openLabel: 'Open vacancy',
    growth: {
      title: 'Your Growth',
      items: [
        'Influence the development of the project and implement your own ideas',
        'Combine life with a project by working remotely in your free time',
        'Receive mutual support by working in the company of professionals',
        'The prospect of moving to full-time and possible receiving a percentage of the income by participating in the prototyping stages',
      ].map((text, i) => ({ image: growthImages[i], text })),
    },
    sections: sections({ description: 'Job Description', responsibilities: 'Responsibilities', lookingFor: 'We are looking for', offer: 'What we offer' }),
    button: { label: 'Join team' },
  },
  uk: {
    title: 'Відкриті вакансії',
    description: 'Досліджуйте наші вакансії та знаходьте ту, яка підходить за навичками та інтересами. Натискайте на вакансію, щоб дізнатися більше та подати заявку.',
    jobs: jobsUk,
    yearsLabel: 'Років досвіду:',
    testLabel: 'Є тестове завдання',
    negotiableLabel: 'Обговорюється',
    openLabel: 'Відкрити вакансію',
    growth: {
      title: 'Твій ріст',
      items: [
        'Впливай на розвиток проєкту та реалізуй власні ідеї',
        'Поєднуй життя з проєктом, працюючи віддалено у вільний час',
        'Отримуй взаємопідтримку, працюючи у компанії професіоналів',
        'Перспектива переходу на full-time та можливе отримання відсотку від доходу, долучившись на етапах прототипування',
      ].map((text, i) => ({ image: growthImages[i], text })),
    },
    sections: sections({ description: 'Опис вакансії', responsibilities: "Обов'язки", lookingFor: 'Ми шукаємо', offer: 'Що ми пропонуємо' }),
    button: { label: 'Хочу в команду' },
  },
};

type Labels = { yearsLabel: string; testLabel: string; negotiableLabel: string };

// Теги через буліти: рівень, роки, формат, зайнятість, локація, тестове
export const jobTags = (job: Job, c: Labels) =>
  [
    job.level,
    job.years != null && `${c.yearsLabel} ${job.years}`,
    job.workplace,
    job.employment,
    job.location,
    job.testAssignment && c.testLabel,
  ].filter(Boolean) as string[];

// Зарплата лише для не-волонтерських вакансій
export const jobSalary = (job: Job, c: Labels) => (job.volunteer ? undefined : job.negotiable ? c.negotiableLabel : job.salary);
