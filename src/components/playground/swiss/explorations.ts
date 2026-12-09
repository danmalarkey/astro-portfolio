import { base, catalist, fastCompanyArticle } from '../variations/content';

type Classification = 'Ideas' | 'Products' | 'Practice' | 'Research' | 'Press';

export interface Exploration {
  classification: Classification;
  publication?: string;
  title: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number; position?: string };
  href: string;
  destination: 'internal' | 'external';
  linkLabel?: string;
}

export const fastCompanyIssue = 'Winter 2026/2027';

export const fastCompanyExploration = {
  classification: 'Press',
  publication: 'Fast Company',
  title: 'Figma’s Fight for Survival',
  description: `Interviewed by Clive Thompson on how AI is changing design tools and the way software is created. Published in the ${fastCompanyIssue} print issue.`,
  image: {
    src: `${base}images/playground/swiss/fast-company-figma.webp`,
    alt: 'A toy conductor in a blue coat leads four robot musicians.',
    width: 1738,
    height: 1252,
    position: 'center top',
  },
  href: fastCompanyArticle,
  destination: 'external',
  linkLabel: 'Read on Fast Company',
} satisfies Exploration;

export const explorations: [Exploration, ...Exploration[]] = [
  fastCompanyExploration,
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
