import { Background, VideoProject } from '../types';

export const mockBackgrounds: Background[] = [
  {
    id: '1',
    name: 'Blue Gradient',
    imageUrl: 'https://placehold.co/600x400/3b82f6/ffffff?text=Blue+Gradient',
    category: 'gradient',
  },
  {
    id: '2',
    name: 'Green Pattern',
    imageUrl: 'https://placehold.co/600x400/10b981/ffffff?text=Green+Pattern',
    category: 'pattern',
  },
  {
    id: '3',
    name: 'Orange Solid',
    imageUrl: 'https://placehold.co/600x400/f59e0b/ffffff?text=Orange+Solid',
    category: 'solid',
  },
  {
    id: '4',
    name: 'Red Abstract',
    imageUrl: 'https://placehold.co/600x400/ef4444/ffffff?text=Red+Abstract',
    category: 'image',
  },
];

export const mockProjects: VideoProject[] = [
  {
    id: '1',
    title: 'Product Introduction',
    createdAt: new Date('2023-10-15'),
    updatedAt: new Date('2023-10-16'),
    backgroundId: '1',
    script: 'Welcome to our new product demonstration. Today I\'ll be showing you the key features that make our solution stand out.',
    captions: [
      {
        id: '1',
        text: 'Welcome to our new product demonstration.',
        startTime: 0,
        endTime: 3.5,
      },
      {
        id: '2',
        text: 'Today I\'ll be showing you the key features',
        startTime: 3.6,
        endTime: 6.2,
      },
      {
        id: '3',
        text: 'that make our solution stand out.',
        startTime: 6.3,
        endTime: 8.5,
      },
    ],
    videoUrl: 'https://placehold.co/600x400/3b82f6/ffffff?text=Product+Demo',
  },
  {
    id: '2',
    title: 'Tutorial Series: Part 1',
    createdAt: new Date('2023-09-28'),
    updatedAt: new Date('2023-09-30'),
    backgroundId: '3',
    script: 'In this tutorial series, we\'ll explore advanced techniques for digital content creation. Let\'s start with the basics.',
    captions: [
      {
        id: '1',
        text: 'In this tutorial series,',
        startTime: 0,
        endTime: 2.1,
      },
      {
        id: '2',
        text: 'we\'ll explore advanced techniques for digital content creation.',
        startTime: 2.2,
        endTime: 5.8,
      },
      {
        id: '3',
        text: 'Let\'s start with the basics.',
        startTime: 6.0,
        endTime: 7.5,
      },
    ],
    videoUrl: 'https://placehold.co/600x400/10b981/ffffff?text=Tutorial+Series',
  },
];
