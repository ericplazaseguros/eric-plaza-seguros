/**
 * Hero photos. To use your own, replace the two files in src/assets/photos/
 * (same names, or change the imports) and update alt/width/height.
 * Current photos are CC0 from Wikimedia Commons: see src/assets/photos/CREDITS.md.
 */
import hero1 from '../assets/photos/hero-1.webp';
import hero2 from '../assets/photos/hero-2.webp';

export interface Photo { src: string; alt: string; width: number; height: number }

export const HERO_PHOTOS: [Photo, Photo] = [
  { src: hero1, alt: 'Familia mirando un lago, con un chico sobre los hombros de su papá', width: 1000, height: 750 },
  { src: hero2, alt: 'Casa blanca con cerco de madera en un día de otoño', width: 480, height: 480 },
];
