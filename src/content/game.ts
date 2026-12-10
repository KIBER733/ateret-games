import gallery1 from '../assets/games/gallery-1.png';
import gallery2 from '../assets/games/gallery-2.png';
import gallery3 from '../assets/games/gallery-3.png';
import gallery4 from '../assets/games/gallery-4.png';
import newsletterBg from '../assets/games/newsletter-bg.png';

const numerals = ['I.', 'II.', 'III.', 'IV.', 'V.', 'VI.', 'VII.', 'VIII.', 'IX.', 'X.'];
const faq = (items: [string, string][]) => items.map(([question, answer], i) => ({ numeral: numerals[i], question, answer }));
const gallery = (alt: string) =>
  [gallery1, gallery2, gallery3, gallery4].map((src, i) => ({ src, alt: `The Priest: Echoes of Path — ${alt} ${i + 1}` }));
const title = ['The Priest:', 'Echoes of Path'];
const href = 'https://thepriest.ateretgames.com/';

export default {
  en: {
    intro: {
      title,
      description: [
        'The player is drawn into a war between the Holy Order and the Vampires. Every choice leaves a mark, shaping not only the world around you but also your character, abilities, and destiny. By choosing a side, players do more than influence the story — they define who they become.',
        "The game offers no clear-cut answers. Instead, it confronts players with morally complex decisions whose consequences are reflected in gameplay, character progression, and the world's response. Every compromise, sacrifice, and alliance shifts the balance between opposing forces — and determines your place within that conflict.",
      ],
      button: { label: 'Learn more', href },
    },
    gallery: { title: 'Gallery', images: gallery('screenshot') },
    faq: {
      title: 'FAQ',
      items: faq([
        ['What is The Priest: Echoes of the Path?', 'This is an RPG-horror game set in a dark fantasy world where two forces are in conflict: an order of priests and vampires. The player makes choices that shape the morality and fate of the world.'],
        ['Which stage the game is currently on?', 'We are currently working on a prototype: we are refining the key mechanics, atmosphere, and narrative.'],
        ['Which platforms the game will be out?', 'The initial release is planned for PC. In the future, we will consider adapting it for consoles.'],
        ['Will be there an open world?', 'We are focused on a linear but deep world with branching story choices and consequences.'],
        ['Will there be an option to play as a vampire and a priest?', 'Yes. The player will be able to choose a side and get a unique playthrough experience.'],
        ['Is multiplayer planned?', 'The game is being developed as a single-player experience with an emphasis on atmosphere and story.'],
        ['When can I expect the release?', 'The release date is not yet determined.'],
        ['Will the game have a character development system?', 'Yes. The skill tree is forseen.'],
        ['What kind of atmosphere will the game have?', 'The Priest is a blend of horror and dark fantasy: limited resources, atmospheric pressure, moments of powerlessness, and the feeling that every choice can turn against the player.'],
        ['Who is behind the development?', 'The game is being developed by the indie studio Ateret Games, a small team of enthusiasts focused on atmospheric RPG games.'],
      ]),
    },
    newsletter: {
      title: 'Want to know more?',
      text: 'Subscribe to our mailing list to be among the first in game.',
      placeholder: 'Email*',
      button: 'Subscribe',
      background: newsletterBg,
    },
  },
  uk: {
    intro: {
      title,
      description: [
        'Гравець стає учасником війни між святими та вампірами. Кожне рішення, яке ти приймаєш, залишає слід — на твоєму персонажі, на його силі, на його шляху. Обираючи сторону, гравець формує не просто сюжет, а те, ким він стає.',
        'Гра не дає готових відповідей — вона ставить тебе перед моральними виборами, наслідки яких відчуваються у геймплеї, силах персонажа та реакції світу. Кожен компроміс, кожна жертва чи союз змінює баланс між світами — і твоє місце в ньому.',
      ],
      button: { label: 'Дізнатися більше', href },
    },
    gallery: { title: 'Галерея', images: gallery('скріншот') },
    faq: {
      title: 'Часті питання',
      items: faq([
        ['Що таке The Priest: Echoes of the Path?', 'Це RPG-хорор у темному фентезійному світі, де протистоять дві сили — орден священиків та вампіри. Гравець робить вибір, який формує моральність та долю світу.'],
        ['На якому етапі розробки знаходиться гра?', 'Наразі ми працюємо над прототипом: відпрацьовуємо ключові механіки, атмосферу та наратив.'],
        ['На яких платформах вийде гра?', 'Першочергово планується реліз на PC. У майбутньому розглянемо адаптацію для консолей.'],
        ['Чи буде відкритий світ?', 'Ми зосереджені на лінійному, але глибокому світі з гілками сюжетних виборів і наслідками.'],
        ['Чи буде можливість грати за вампіра або за священника?', 'Так. Гравець зможе обрати сторону й отримати унікальний досвід проходження.'],
        ['Чи планується мультиплеєр?', 'Гра розробляється, як одиночний досвід з акцентом на атмосферу та сюжет.'],
        ['Коли можна очікувати реліз?', 'Дата релізу ще не визначена.'],
        ['Чи буде в грі система розвитку персонажа?', 'Так. У нас передбачене дерево навичок.'],
        ['Яку атмосферу матиме гра?', 'The Priest — це поєднання хорору та темного фентезі: обмежені ресурси, тиск атмосфери, моменти безсилля, а також відчуття, що кожен вибір може обернутися проти гравця.'],
        ['Хто стоїть за розробкою?', 'Гру створює інді-студія Ateret Games, невелика команда ентузіастів із фокусом на атмосферні RPG-ігри.'],
      ]),
    },
    newsletter: {
      title: 'Хочете знати більше?',
      text: 'Підписуйтесь на нашу розсилку, щоб бути одним з перших в грі.',
      placeholder: 'Пошта*',
      button: 'Підписатися',
      background: newsletterBg,
    },
  },
};
