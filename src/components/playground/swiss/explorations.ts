import { base, catalist } from '../variations/content';

type Classification = 'Ideas' | 'Products' | 'Practice' | 'Research' | 'Press';

export interface Exploration {
  classification: Classification;
  title: string;
  description?: string;
  details?: readonly string[];
  image?: { src: string; alt: string; width: number; height: number };
  href: string;
  destination: 'internal' | 'external';
  linkLabel?: string;
}

export const explorations: [Exploration, ...Exploration[]] = [
  {
    classification: 'Press',
    title: 'Figma’s Fight for Survival',
    details: ['Fast Company · By Clive Thompson', 'Interview · Winter 2026/2027'],
    image: {
      src: `${base}images/playground/swiss/fast-company-figma.png`,
      alt: 'A toy conductor in a blue coat leads four robot musicians.',
      width: 971,
      height: 719,
    },
    href: 'https://apple.news/AKwMKJWsZTmujmSGPZEN_rg',
    destination: 'external',
    linkLabel: 'Read on Apple News',
  },
  {
    classification: 'Products',
    title: 'Catalist',
    description: catalist.description,
    details: [catalist.role],
    image: catalist.collection,
    href: catalist.href,
    destination: 'external',
    linkLabel: 'Explore Catalist',
  },
];
