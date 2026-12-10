import type { Network } from './social';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.png', { eager: true });
const photo = (name: string) => photos[`../assets/team/${name}.png`].default;
// Реальні фото (UI Kit → Media → *-photo) — показуються на hover
const realPhotos = import.meta.glob<{ default: ImageMetadata }>('../assets/team-photo/*.png', { eager: true });
const realPhoto = (name: string) => realPhotos[`../assets/team-photo/${name}.png`].default;

// Посилання на соцмережі — з UI Kit (Social Links). Немає ключа → немає іконки.
type Member = { name: string; role: string; photo: string; links: Partial<Record<Network, string>> };

const members: Member[] = [
  { name: 'Denys Kulida', role: 'CEO / Founder', photo: 'denys-kulida', links: { linkedin: 'https://www.linkedin.com/in/denys-kulida-3915232a6/' } },
  { name: 'Artem Untilov', role: 'Producer', photo: 'artem-untilov', links: { linkedin: 'https://www.linkedin.com/in/artem-untilov-b65918187/' } },
  { name: 'Dmytro Dudnik', role: 'Game Design Lead', photo: 'dmytro-dudnik', links: { linkedin: 'https://www.linkedin.com/in/dudnik-dmitrii/' } },
  { name: 'Richard Herts', role: 'Game Design', photo: 'richard-herts', links: { linkedin: 'https://www.linkedin.com/in/richardherts/' } },
  { name: 'Vadym Borysov', role: 'Game Design', photo: 'vadym-borysov', links: { linkedin: 'https://www.linkedin.com/in/vadym-borysov-010252388/' } },
  { name: 'Maksym Pidhornyi', role: 'Game Design', photo: 'maksym-pidhornyi', links: { linkedin: 'https://www.linkedin.com/in/maksym-pidhornyi-13681a24b/' } },
  { name: 'Svitlana Polischuk-Cheliadinova', role: 'Narrative Design Lead', photo: 'svitlana-polishchuk', links: { linkedin: 'https://www.linkedin.com/in/svitlana-polischuk/' } },
  { name: 'Maksym Remskyi', role: 'Narrative Design', photo: 'maksym-remskyi', links: { linkedin: 'https://www.linkedin.com/in/max-remskyi/' } },
  { name: 'Anastasia Chetverikova', role: 'Game Writer', photo: 'anastasia-chetverikova', links: { linkedin: 'https://www.linkedin.com/in/anastasiia-chetverikova/' } },
  {
    name: 'Illya Voronov', role: 'UI/UX Lead', photo: 'illya-voronov',
    links: { linkedin: 'https://www.linkedin.com/in/nxffux/', behance: 'https://www.behance.net/nxffux', artstation: 'https://www.artstation.com/nxffux' },
  },
  {
    name: 'Yulia Marchenko', role: 'Character Concept Artist', photo: 'yulia-seliukova',
    links: { linkedin: 'https://www.linkedin.com/in/yuliia-marchenko-6a5942113/', carrd: 'https://yuliiasage.carrd.co/' },
  },
  { name: 'Kateryna Zanevych-Keyvan', role: 'Level Concept Artist', photo: 'kateryna-zanevych', links: { linkedin: 'https://www.linkedin.com/in/kateryna-zanevych-keyvan-13b892128/' } },
  {
    name: 'Mykyta Nikitin', role: 'Lead Engineer', photo: 'mykyta-nikitin',
    links: { linkedin: 'https://www.linkedin.com/in/nikita-nikitin-976633138/', github: 'https://github.com/Nikusito' },
  },
  { name: 'Maksym Haponov', role: 'UI Engineer', photo: 'maksym-haponov', links: { linkedin: 'https://www.linkedin.com/in/haponov-maksym-gamedev/' } },
  { name: 'Andrii Bondar', role: 'Combat Engineer', photo: 'andriy-bondar', links: { linkedin: 'https://www.linkedin.com/in/andrii-bondar-512682360/' } },
  { name: 'Oleksandr Durmanenko', role: 'Level Design', photo: 'final-durmanenko', links: { linkedin: 'https://www.linkedin.com/in/oleksandr-durmanenko/' } },
  { name: 'Olha Slabosyla', role: '3D Props Artist', photo: 'olha-slabosyla', links: {} },
  {
    name: 'Daryna Shcherbak', role: 'Sound Designer', photo: 'daryna-shcherbak',
    links: { linkedin: 'https://www.linkedin.com/in/daryna-shcherbak/', carrd: 'https://maisoundlab.carrd.co/' },
  },
  { name: 'Mykhailo Romanyshyn', role: 'Sound Designer', photo: 'mykhailo-romanyshyn', links: { linkedin: 'https://www.linkedin.com/in/mikeromanyshyn/' } },
  { name: 'Artur Pastushenko', role: 'Manual QA', photo: 'artur-pastushenko', links: {} },
];

// Переклад імен і ролей (Figma Variables → Members, Roles)
const uk: Record<string, string> = {
  'Denys Kulida': 'Денис Куліда',
  'Artem Untilov': 'Артем Унтілов',
  'Dmytro Dudnik': 'Дмитро Дуднік',
  'Richard Herts': 'Річард Герц',
  'Vadym Borysov': 'Вадим Борисов',
  'Maksym Pidhornyi': 'Максим Підгорний',
  'Svitlana Polischuk-Cheliadinova': 'Світлана Поліщук-Челядінова',
  'Maksym Remskyi': 'Максим Ремський',
  'Anastasia Chetverikova': 'Анастасія Четверікова',
  'Illya Voronov': 'Ілля Воронов',
  'Yulia Marchenko': 'Юлія Марченко',
  'Kateryna Zanevych-Keyvan': 'Катерина Заневич-Кейван',
  'Mykyta Nikitin': 'Микита Нікітін',
  'Maksym Haponov': 'Максим Гапонов',
  'Andrii Bondar': 'Андрій Бондар',
  'Oleksandr Durmanenko': 'Олександр Дурманенко',
  'Olha Slabosyla': 'Ольга Слабосила',
  'Daryna Shcherbak': 'Дарина Щербак',
  'Mykhailo Romanyshyn': 'Михайло Романишин',
  'Artur Pastushenko': 'Артур Пастушенко',
  'CEO / Founder': 'CEO / засновник',
  'Producer': 'Продюсер',
  'Game Design Lead': 'Головний гейм-дизайнер',
  'Game Design': 'Гейм-дизайн',
  'Narrative Design Lead': 'Головний наративний дизайнер',
  'Narrative Design': 'Наративний дизайн',
  'Game Writer': 'Написання сюжету',
  'UI/UX Lead': 'Головний UI/UX-дизайнер',
  'Character Concept Artist': 'Концепт персонажів',
  'Level Concept Artist': 'Концепт локацій',
  'Lead Engineer': 'Головний інженер',
  'UI Engineer': 'UI-інженер',
  'Combat Engineer': 'Інженер бойової системи',
  'Level Design': 'Дизайн рівнів',
  '3D Props Artist': 'Художник предметів',
  'Sound Designer': 'Саунд-дизайн',
  'Manual QA': 'Тестування',
};

const list = (tr: (s: string) => string) =>
  members.map((m) => ({ ...m, name: tr(m.name), role: tr(m.role), photo: photo(m.photo), realPhoto: realPhoto(m.photo) }));
// Скільки карток видно одразу і скільки додається при скролі
const paging = { initial: 8, step: 8 };

export default {
  en: { title: 'Our Team', ...paging, members: list((s) => s) },
  uk: { title: 'Наша команда', ...paging, members: list((s) => uk[s] ?? s) },
};
