import logo from '../assets/ui/logo-heightmap.png';

const shared = {
  logo, // форма логотипу для шейдера
  minTime: 3700, // мс: мінімальний показ (разом з анімацією виходу ≈ 4.5 с)
  maxTime: 4700, // мс: не чекаємо завантаження довше
};

export default {
  en: { ...shared, label: 'Loading' },
  uk: { ...shared, label: 'Завантаження' },
};
