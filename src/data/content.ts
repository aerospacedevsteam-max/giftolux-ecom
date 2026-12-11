import type { CouponCode, FaqItem, Testimonial } from '@/types';

export const COUPON_CODES: CouponCode[] = [
  {
    code: 'SGP10',
    discountType: 'percentage',
    value: 10,
    minOrderAmount: 120,
    description: '10% welcome privilege on orders over £120',
  },
  {
    code: 'ATELIER50',
    discountType: 'fixed',
    value: 50,
    minOrderAmount: 350,
    description: '£50 private atelier credit on orders over £350',
  },
];

export const FREE_SHIPPING_THRESHOLD = 250;

export const DELIVERY_OPTIONS = [
  {
    id: 'standard' as const,
    name: 'UK Signature Tracked Delivery',
    eta: '2–4 working days',
    price: 12,
    freeOverThreshold: true,
    description: 'Insured UK courier delivery in our protective ivory presentation box.',
  },
  {
    id: 'express' as const,
    name: 'Next-Day Royal Mail Special / Air Express',
    eta: '1 working day',
    price: 24,
    freeOverThreshold: false,
    description: 'Guaranteed next-working-day dispatch with direct signature required.',
  },
  {
    id: 'atelier' as const,
    name: 'London White-Glove Courier',
    eta: 'Same or next day (Greater London)',
    price: 45,
    freeOverThreshold: false,
    description: 'Dedicated courier service with bespoke gift wrapping and handwritten card.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Charlotte Harrington',
    location: 'Chelsea, London',
    productPurchased: 'Valmont Structured Top-Handle',
    quote:
      'The calfskin grain and brushed champagne clasp feel extraordinarily refined. It arrived in a keepsake box that felt like opening a bespoke commission.',
    rating: 5,
  },
  {
    id: 'test-2',
    author: 'Amelia Kensington',
    location: 'Edinburgh, UK',
    productPurchased: 'Céline Double-Faced Cashmere Coat',
    quote:
      'Impeccable drape and weight. SHREE GOVIND PURCHASE understands quiet luxury — nothing loud, only thoughtful craftsmanship and timeless proportions.',
    rating: 5,
  },
  {
    id: 'test-3',
    author: 'Oliver Whitaker',
    location: 'Manchester, UK',
    productPurchased: 'Horloge Ultra-Thin Dress Watch',
    quote:
      'Purchased as an anniversary gift. The minimalist ivory dial and espresso strap are understated perfection, and UK support was remarkably attentive.',
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Orders & Gifting',
    question: 'Does every SHREE GOVIND PURCHASE order include signature gift packaging?',
    answer:
      'Yes. Every acquisition arrives nestled in our signature warm-ivory rigid keepsake box with archival tissue, a satin ribbon, and an embossed authenticity card at no additional charge.',
  },
  {
    id: 'faq-2',
    category: 'Shipping & Delivery',
    question: 'How long does UK dispatch and delivery take?',
    answer:
      'Orders placed before 2:00 PM GMT are prepared by our fulfilment team and dispatched the same working day. Complimentary UK Signature Tracked Delivery (2–4 working days) applies on all orders above £250.',
  },
  {
    id: 'faq-3',
    category: 'Returns & Exchanges',
    question: 'What is your UK return and exchange policy?',
    answer:
      'We accept complimentary returns and size exchanges within 30 days of delivery under UK consumer standards, provided pieces remain unworn with all original tags, protective films, and keepsake packaging intact.',
  },
  {
    id: 'faq-4',
    category: 'Materials & Care',
    question: 'How are SHREE GOVIND PURCHASE accessories and leather goods crafted?',
    answer:
      'Our curated collections feature full-grain vegetable-tanned leather, 18-momme mulberry silk, 18k gold vermeil over recycled sterling silver, and Swiss-movement minimalist dress watches.',
  },
  {
    id: 'faq-5',
    category: 'Materials & Care',
    question: 'How should I care for my calfskin handbag or wallet?',
    answer:
      'Store your leather goods upright inside the provided cotton dust bag away from direct heat or moisture, and gently wipe with a dry, soft microfiber cloth.',
  },
  {
    id: 'faq-6',
    category: 'Client Support',
    question: 'How can I reach SHREE GOVIND PURCHASE customer support?',
    answer:
      'You can reach our dedicated UK support team via email at madhur@shreegovindpurchase.uk, by telephone at +44 7366 631464, or through our Contact Us form.',
  },
];
