
import { NavItem, SectionContent } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Our Story', href: '#story' },
  { label: 'SolutionLab', href: '#lab' },
  { label: 'Clients', href: '#clients' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Blog', href: '#blog' },
];

export const SECTIONS: SectionContent[] = [
  {
    id: 'hero',
    title: 'SEGESTA',
    subtitle: 'INNOVATIVE SOLUTIONS',
    description: 'We craft immersive digital experiences that push the boundaries of technology and design.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80',
    accent: 'from-blue-600 to-purple-600'
  },
  {
    id: 'mission',
    title: 'Our Mission',
    description: 'Our purpose is to empower digital relationships through mobility. By designing and developing custom apps and mobile web apps, we act as a guide - leading our clients through the process of building complex digital products.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80',
    accent: 'from-cyan-500 to-blue-500'
  },
  {
    id: 'advantages',
    title: 'Our Advantages',
    description: 'We have been there. In just over four years we have founded our own startup, built over 100 app projects for our clients, and created proprietary software to make our own business more efficient.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    accent: 'from-orange-500 to-red-500'
  }
];
