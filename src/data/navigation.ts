import type { NavItem } from '@/types';

export const ANNOUNCEMENTS: string[] = [
  'Complimentary UK Express Delivery on orders over £250 — Signature Atelier Wrapping Included',
  'Autumn / Winter Atelier Edit: Handcrafted leather goods, watches, jewellery & fine gifts',
  'Enjoy 10% off your first acquisition with privilege code GIFTOLUX10',
];

export const MAIN_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Best Sellers', to: '/best-sellers' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_NAVIGATION = {
  shop: [
    { label: 'Shop All', to: '/shop' },
    { label: 'New Arrivals', to: '/new-arrivals' },
    { label: 'Best Sellers', to: '/best-sellers' },
    { label: 'Bags and Wallets', to: '/shop?category=bags-and-wallets' },
    { label: 'Jewellery & Watches', to: '/shop?category=jewellery' },
    { label: 'Gift Collections', to: '/shop?category=gift-collections' },
  ],
  house: [
    { label: 'About Giftolux', to: '/about' },
    { label: 'Seasonal Collections', to: '/collections' },
    { label: 'Contact Support', to: '/contact' },
    { label: 'Client Care & FAQ', to: '/faq' },
  ],
  policies: [
    { label: 'Shipping Policy', to: '/shipping-policy' },
    { label: 'Return & Refund Policy', to: '/return-policy' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms' },
  ],
};
