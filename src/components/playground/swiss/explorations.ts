import { base, catalist } from '../variations/content';

type Classification = 'Ideas' | 'Products' | 'Practice' | 'Research' | 'Press';

export interface Exploration {
  classification: Classification;
  title: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number; position?: string };
  href: string;
  destination: 'internal' | 'external';
  linkLabel?: string;
}

export const explorations: [Exploration, ...Exploration[]] = [
  {
    classification: 'Press',
    title: 'Figma’s Fight for Survival',
    description: 'Interviewed by Clive Thompson on how AI is changing design tools and the way software is created.',
    image: {
      src: `${base}images/playground/swiss/fast-company-figma.webp`,
      alt: 'A toy conductor in a blue coat leads four robot musicians.',
      width: 1738,
      height: 1252,
      position: 'center top',
    },
    href: 'https://apple.news/AKwMKJWsZTmujmSGPZEN_rg',
    destination: 'external',
    linkLabel: 'Read on Apple News',
  },
  {
    classification: 'Products',
    title: 'Catalist',
    description: catalist.description,
    image: { ...catalist.collection, position: 'right center' },
    href: catalist.href,
    destination: 'external',
    linkLabel: 'Explore Catalist',
  },
];
