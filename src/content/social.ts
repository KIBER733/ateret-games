import linkedin from '../assets/ui/ic-linkedin.svg';
import github from '../assets/ui/ic-github.svg';
import behance from '../assets/ui/ic-behance.svg';
import artstation from '../assets/ui/ic-artstation.svg';
import carrd from '../assets/ui/ic-carrd.svg';

// Соцмережі (UI Kit → Icons). Порядок тут = порядок іконок на картці.
export const networks = {
  linkedin: { label: 'LinkedIn', icon: linkedin },
  behance: { label: 'Behance', icon: behance },
  artstation: { label: 'ArtStation', icon: artstation },
  github: { label: 'GitHub', icon: github },
  carrd: { label: 'Carrd', icon: carrd },
};

export type Network = keyof typeof networks;
