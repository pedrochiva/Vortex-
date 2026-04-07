import { VideoMetadata } from './types';

export const TRENDING_VIDEOS: VideoMetadata[] = [
  {
    id: '1',
    title: 'The Future of AI: Beyond Generative Models',
    thumbnail: 'https://picsum.photos/seed/ai-future/800/450',
    duration: '12:45',
    views: '1.2M',
    author: 'TechVision',
    source: 'youtube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    videoId: 'dQw4w9WgXcQ',
    category: 'Technology'
  },
  {
    id: '2',
    title: 'Exploring the Deep Ocean: New Discoveries',
    thumbnail: 'https://picsum.photos/seed/ocean/800/450',
    duration: '24:10',
    views: '850K',
    author: 'Oceanic Explorer',
    source: 'youtube',
    url: 'https://www.youtube.com/watch?v=9bZkp7q19f0',
    videoId: '9bZkp7q19f0',
    category: 'Science'
  },
  {
    id: '3',
    title: 'Cyberpunk 2077: Phantom Liberty - Official Trailer',
    thumbnail: 'https://picsum.photos/seed/cyberpunk/800/450',
    duration: '03:22',
    views: '5.6M',
    author: 'CD PROJEKT RED',
    source: 'youtube',
    url: 'https://www.youtube.com/watch?v=P99qJGrPNls',
    videoId: 'P99qJGrPNls',
    category: 'Gaming'
  },
  {
    id: '4',
    title: 'Python for Beginners - Full Course',
    thumbnail: 'https://picsum.photos/seed/python/800/450',
    duration: '4:26:52',
    views: '15M',
    author: 'FreeCodeCamp',
    source: 'youtube',
    url: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
    videoId: 'rfscVS0vtbw',
    category: 'Technology'
  },
  {
    id: '5',
    title: 'lofi hip hop radio - beats to relax/study to',
    thumbnail: 'https://picsum.photos/seed/lofi/800/450',
    duration: 'LIVE',
    views: '50K watching',
    author: 'Lofi Girl',
    source: 'youtube',
    url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
    videoId: 'jfKfPfyJRdk',
    category: 'Music'
  },
  {
    id: '6',
    title: 'SpaceX Starship: The Journey to Mars',
    thumbnail: 'https://picsum.photos/seed/spacex/800/450',
    duration: '18:45',
    views: '2.1M',
    author: 'SpaceX',
    source: 'youtube',
    url: 'https://www.youtube.com/watch?v=921VbEMAwwY',
    videoId: '921VbEMAwwY',
    category: 'Space'
  }
];

export const CATEGORIES = [
  'All',
  'Technology',
  'Science',
  'Gaming',
  'Design',
  'Lifestyle',
  'Space',
  'Music',
  'Education'
];
