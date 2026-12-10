import scene from '../assets/hero/scene.png';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.png', { eager: true });
const photo = (name: string) => photos[`../assets/team/${name}.png`].default;

const team = [
  'denys-kulida', 'artem-untilov', 'dmytro-dudnik', 'richard-herts', 'vadym-borysov',
  'maksym-pidhornyi', 'svitlana-polishchuk', 'maksym-remskyi', 'anastasia-chetverikova',
  'illya-voronov', 'yulia-seliukova', 'kateryna-zanevych', 'mykyta-nikitin', 'maksym-haponov',
  'andriy-bondar', 'final-durmanenko', 'olha-slabosyla', 'daryna-shcherbak', 'mykhailo-romanyshyn',
];

const shared = {
  // Лише на десктопі (≥1280px)
  image: { src: scene, alt: 'The Priest: Echoes of Path' },
  team: team.map((name) => ({ src: photo(name), alt: name.replace('-', ' ') })),
};

export default {
  en: {
    ...shared,
    title: ['We are', 'Ateret Games'],
    description: [
      'A team united by a passion for developing unique RPGs. Our current focus is The Priest: Echoes of Path, an ambitious role-playing project that plunges players into a world of secrets, impactful choices, and profound narrative.',
      'We craft games that tell profound stories, forcing players to weigh their choices and immerse themselves in dark, gripping atmospheres. Our flagship project, The Priest: Echoes of Path, is a 3D action-RPG driven by moral ambiguity. Here, there is no right or wrong—only choices and their consequences.',
    ],
    teamLabel: 'Team',
  },
  uk: {
    ...shared,
    // Pirata One не має кирилиці — у макеті «Ми» набрано латиницею
    title: ['✸Mu✸', 'Ateret Games'],
    description: [
      'Ateret Games — компанія, для якої цінності команди є основою всього що ми робимо. Ми віримо в український GameDev і розвиваємо його. Також ділимось тим, що відбувається всередині — командою, процесом, рішеннями і тим, що рухає нас вперед.',
      'Ми створюємо ігри, які розповідають глибокі історії, змушують гравців зважувати свої рішення та занурюватись з головою у темну атмосферу. Зараз наш головний проєкт — "The Priest: Echoes of Path", 3D action-RPG з морально складними рішеннями. Тут немає правильно чи неправильно — тут є рішення та його наслідки.',
    ],
    teamLabel: 'Команда',
  },
};
