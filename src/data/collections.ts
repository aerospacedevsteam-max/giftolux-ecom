import type { Collection } from '@/types';

/**
 * Configurable editorial collections.
 * Ready to be driven by a `collections` Supabase table later.
 */
export const COLLECTIONS: Collection[] = [
  {
    id: 'col-atelier-aw',
    name: 'The Atelier Autumn / Winter Edit',
    slug: 'atelier-autumn-winter',
    eyebrow: 'Seasonal Capsule',
    description:
      'Refined proportions in brushed cashmere, obsidian wool, and warm travertine neutrals designed for effortless layering.',
    image: '/images/outerwear-cashmere-coat.jpg',
    ctaLabel: 'Explore the Edit',
  },
  {
    id: 'col-monolith-leather',
    name: 'Monolith Leather Objects',
    slug: 'monolith-leather',
    eyebrow: 'Artisanal Leathercraft',
    description:
      'Hand-stitched from vegetable-tanned calfskin and accented with custom brushed champagne hardware.',
    image: '/images/bag-tote-camel.jpg',
    ctaLabel: 'Discover Leather Goods',
  },
  {
    id: 'col-lumiere-evening',
    name: 'Lumière Evening & Gifting',
    slug: 'lumiere-evening',
    eyebrow: 'Signature Gifting',
    description:
      'Sculpted clutches, mulberry silk twills, and brushed gold jewellery presented in our signature ivory keepsake boxes.',
    image: '/images/bag-clutch-gold.jpg',
    ctaLabel: 'Shop Lumière',
  },
  {
    id: 'col-horology-heritage',
    name: 'British Horology & Gentlemen',
    slug: 'horology-gentlemen',
    eyebrow: 'Precision & Tailoring',
    description:
      'Minimalist dress timepieces, brushed brass cufflinks, and hand-rolled silk tailoring essentials.',
    image: '/images/watch-minimal-leather.jpg',
    ctaLabel: 'Explore Gentlemen',
  },
];
