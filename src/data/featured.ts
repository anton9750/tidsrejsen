import type { BilingualTitle } from '../types/content';

export const FEATURED_PEOPLE: BilingualTitle[] = [
  { da: 'Julius Cæsar', en: 'Julius Caesar' },
  { da: 'Napoleon', en: 'Napoleon' },
  { da: 'Kleopatra', en: 'Cleopatra' },
  { da: 'Albert Einstein', en: 'Albert Einstein' },
  { da: 'Leonardo da Vinci', en: 'Leonardo da Vinci' },
  { da: 'Mahatma Gandhi', en: 'Mahatma Gandhi' },
  { da: 'Winston Churchill', en: 'Winston Churchill' },
  { da: 'Martin Luther King', en: 'Martin Luther King Jr.' },
  { da: 'Nelson Mandela', en: 'Nelson Mandela' },
  { da: 'Marie Curie', en: 'Marie Curie' },
];

export const FEATURED_BATTLES: BilingualTitle[] = [
  { da: 'Napoleonskrigene', en: 'Napoleonic Wars' },
  { da: 'Den Franske Revolution', en: 'French Revolution' },
  { da: 'Den Amerikanske Borgerkrig', en: 'American Civil War' },
  { da: 'Anden verdenskrig', en: 'World War II' },
  { da: 'Den kolde krig', en: 'Cold War' },
];

export const FEATURED_ERAS: BilingualTitle[] = [
  { da: 'Pangæa', en: 'Pangaea' },
  { da: 'Istid', en: 'Ice age' },
  { da: 'Den moderne tid', en: 'Modern history' },
];

/** Image bundled with the app for the "modern times" card, since Wikipedia has no good picture. */
export const MODERN_ERA_IMAGE = 'modern.webp';
