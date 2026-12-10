import quality from '../assets/values/quality.png';
import teamwork from '../assets/values/teamwork.png';
import openness from '../assets/values/openness.png';
import flexibility from '../assets/values/flexibility.png';

export default {
  en: {
    title: 'Our Values',
    items: [
      { numeral: 'I.', title: 'Quality & innovations', text: 'We strive to make games that leave a mark.', image: quality },
      { numeral: 'II.', title: 'Team work', text: 'We believe that the best ideas are born in discussions.', image: teamwork },
      { numeral: 'III.', title: 'Transparency & openness', text: 'Everyone on the team has the opportunity to express their opinions and influence the process.', image: openness },
      { numeral: 'IV.', title: 'Flexibility', text: 'We value work-life balance.', image: flexibility },
    ],
    button: { label: 'Join team' },
  },
  uk: {
    title: 'Наші цінності',
    items: [
      { numeral: 'I.', title: 'Якість та інновації', text: 'Ми прагнемо робити ігри, що залишають слід.', image: quality },
      { numeral: 'II.', title: 'Командна робота', text: 'Ми віримо, що найкращі ідеї народжуються в обговореннях.', image: teamwork },
      { numeral: 'III.', title: 'Прозорість і відкритість', text: 'Кожен у команді має можливість висловлювати свої думки та впливати на процес.', image: openness },
      { numeral: 'IV.', title: 'Гнучкість', text: 'Ми цінуємо баланс між роботою й особистим життям.', image: flexibility },
    ],
    button: { label: 'Хочу в команду' },
  },
};
