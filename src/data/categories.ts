import type { Category } from '@/types';

/**
 * Configurable categories dataset.
 * Designed to map cleanly to a future `categories` table in Supabase.
 */
export const CATEGORIES: Category[] = [
  {
    id: 'cat-fashion-accessories',
    name: 'Fashion Accessories',
    slug: 'fashion-accessories',
    description: 'Mulberry silk scarves, sculptural calfskin belts, and cashmere travel wraps.',
    image: '/images/scarf-silk-twill.jpg',
    featured: true,
    sortOrder: 1,
  },
  {
    id: 'cat-womens-accessories',
    name: "Women's Accessories",
    slug: 'womens-accessories',
    description: 'Double-faced cashmere coats, fine-gauge knits, and silk hair accents.',
    image: '/images/outerwear-cashmere-coat.jpg',
    featured: true,
    sortOrder: 2,
  },
  {
    id: 'cat-mens-accessories',
    name: "Men's Accessories",
    slug: 'mens-accessories',
    description: 'Tailored wool blazers, woven silk ties, and brushed brass cufflinks.',
    image: '/images/outerwear-blazer-charcoal.jpg',
    featured: true,
    sortOrder: 3,
  },
  {
    id: 'cat-jewellery',
    name: 'Jewellery',
    slug: 'jewellery',
    description: 'Sculptural 18k gold vermeil cuffs, freshwater pearl drops, and signet rings.',
    image: '/images/jewelry-cuff-gold.jpg',
    featured: true,
    sortOrder: 4,
  },
  {
    id: 'cat-watches',
    name: 'Watches',
    slug: 'watches',
    description: 'Ultra-thin Swiss dress watches, chronographs, and Milanese mesh timepieces.',
    image: '/images/watch-minimal-leather.jpg',
    featured: true,
    sortOrder: 5,
  },
  {
    id: 'cat-bags-wallets',
    name: 'Bags and Wallets',
    slug: 'bags-and-wallets',
    description: 'Architectural top-handle handbags, suede totes, clutches, and calfskin wallets.',
    image: '/images/bag-structured-noir.jpg',
    featured: true,
    sortOrder: 6,
  },
  {
    id: 'cat-sunglasses',
    name: 'Sunglasses',
    slug: 'sunglasses',
    description: 'Hand-beveled tortoiseshell acetate frames and champagne gold aviators.',
    image: '/images/sunglasses-tortoise.jpg',
    featured: false,
    sortOrder: 7,
  },
  {
    id: 'cat-lifestyle',
    name: 'Lifestyle Accessories',
    slug: 'lifestyle-accessories',
    description: 'Pebbled leather travel folios, hand-poured botanical candles, and home objects.',
    image: '/images/brand-atelier.jpg',
    featured: false,
    sortOrder: 8,
  },
  {
    id: 'cat-gift-collections',
    name: 'Gift Collections',
    slug: 'gift-collections',
    description: 'Curated luxury coffrets presented in our signature ivory keepsake boxes.',
    image: '/images/bag-clutch-gold.jpg',
    featured: false,
    sortOrder: 9,
  },
];
