import { writingRoadmapEntries } from '../../../data/writing-roadmap';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const fastCompanyArticle = 'https://www.fastcompany.com/91632403/figma-dylan-field-design-ai-wall-street';

export const headline = 'Clarity & vision for teams in motion.';
export const position = 'Chief Product Designer at feature[23]';
export const introduction = 'The decisions that shape a business, its products, and the organization behind them? That’s me. I set direction, focus investment, and build the conditions for teams to deliver what’s next.';
export const perspectives = 'On business, design, technology, and human activity.';

const [featuredDraft, ...writingQueue] = writingRoadmapEntries;

export const essay = {
  ...featuredDraft,
  href: `${base}writing/${featuredDraft.slug}/`,
  label: 'Essay draft',
};

export { writingQueue };

export const catalist = {
  description: 'Catalist is my personal product: one private catalog for the books, music, tools, technology, and other things people own.',
  role: 'Product strategy, design, development, and operation',
  href: 'https://www.usecatalist.com/?utm_source=danmalarkey.com&utm_medium=referral&utm_campaign=portfolio',
  collection: {
    src: `${base}images/catalist/music-collection-desktop.webp`,
    width: 2497,
    height: 1440,
    alt: 'Catalist’s music collection with album artwork and details for a selected record.',
  },
  detail: {
    src: `${base}images/catalist/music-item-photo-viewer-desktop.webp`,
    width: 2510,
    height: 1427,
    alt: 'Catalist’s catalog photo viewer displays a Modest Mouse album cover beside its record details.',
  },
};
