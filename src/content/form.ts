// Форма заявки (Figma: Desktop - Form / Become a Partner, Join team, Form Success; Figma Variables → Form, Inputs)
// type: 'partner' — партнерство, 'join' — у команду (з вакансії назва підставляється автоматично)
// Forminit: Form ID з app.forminit.com (Form Settings → режим Public). Порожньо — відправка лише імітується
export const FORMINIT_ID = 'kjy016efbq2';
// Google Apps Script (таблиця «Заявки» + Telegram): URL веб-застосунку /exec
export const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwM7UHDRCnkPdXicGlwBVo5nng71DIaxciwGqEM4tTwz8Cu-b_kqqdGnQAsuf-G9vXp/exec';
export const CV_MAX_MB = 2;
export const CV_TYPES = ['.pdf', '.doc', '.docx'];

export default {
  en: {
    title: 'Application form',
    description: 'Please fill the following form',
    types: { partner: 'Become a partner', join: 'Join team' },
    typeLabel: 'Request type',
    fields: {
      name: 'Full Name*',
      email: 'Email*',
      phone: 'Phone*',
      company: 'Company/organisation',
      job: 'Job title',
      cv: 'Attach CV*',
      message: 'Your message...',
    },
    submit: 'Submit',
    sending: 'Sending...',
    policy: { text: 'By submitting this form, you agree to our ', link: 'Privacy Policy', href: '/privacy-policy' },
    close: 'Close form',
    errors: {
      required: 'This field is required',
      name: 'Enter your full name (letters only)',
      email: 'Enter a valid email, e.g. name@mail.com',
      phone: 'Enter a valid phone number, e.g. +380 50 123 45 67',
      cvRequired: 'Please attach your CV',
      cvType: 'Only PDF or DOC files are allowed',
      cvSize: 'File is larger than 2 MB',
      send: 'Something went wrong. Please try again later',
      wait: 'Please wait a few seconds and try again',
    },
  },
  uk: {
    title: 'Форма заявки',
    description: 'Будь ласка, заповніть форму',
    types: { partner: 'Стати партнером', join: 'Хочу в команду' },
    typeLabel: 'Тип заявки',
    fields: {
      name: "Ім'я Прізвище*",
      email: 'Пошта*',
      phone: 'Телефон*',
      company: 'Компанія/організація',
      job: 'Назва вакансії',
      cv: 'Прикріпіть резюме*',
      message: 'Ваше повідомлення...',
    },
    submit: 'Подати',
    sending: 'Надсилаємо...',
    policy: { text: 'Відправляючи форму, Ви погоджуєтесь з нашою ', link: 'Політикою конфіденційності', href: '/privacy-policy' },
    close: 'Закрити форму',
    errors: {
      required: "Це поле обов'язкове",
      name: "Введіть ім'я та прізвище (лише літери)",
      email: 'Введіть коректну пошту, напр. name@mail.com',
      phone: 'Введіть коректний номер, напр. +380 50 123 45 67',
      cvRequired: 'Прикріпіть, будь ласка, резюме',
      cvType: 'Дозволені лише файли PDF або DOC',
      cvSize: 'Файл більший за 2 МБ',
      send: 'Щось пішло не так. Спробуйте, будь ласка, пізніше',
      wait: 'Зачекайте кілька секунд і спробуйте ще раз',
    },
  },
};
