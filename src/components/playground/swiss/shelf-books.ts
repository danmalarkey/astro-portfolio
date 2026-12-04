import type { ImageMetadata } from 'astro';
import blueOceanStrategy from '../../../assets/images/playground/shelf/blue-ocean-strategy.jpg';
import designedForDigital from '../../../assets/images/playground/shelf/designed-for-digital.jpg';
import theIdeaFactory from '../../../assets/images/playground/shelf/the-idea-factory.jpg';
import loop from '../../../assets/images/playground/shelf/loop.jpg';

interface ShelfBook {
  title: string;
  authors: string;
  cover?: ImageMetadata;
  status?: 'Currently reading' | 'Recently finished';
}

export const shelfBooks: readonly ShelfBook[] = [
  { title: 'Blue Ocean Strategy', authors: 'W. Chan Kim and Renée Mauborgne', cover: blueOceanStrategy },
  { title: 'Designed for Digital', authors: 'Jeanne W. Ross, Cynthia M. Beath, and Martin Mocker', cover: designedForDigital },
  { title: 'The Idea Factory', authors: 'Jon Gertner', cover: theIdeaFactory },
  { title: 'Loop: Outlearn. Outmarket. Outgrow.', authors: 'Kipp Bodnar and Kieran Flanagan', cover: loop },
];
