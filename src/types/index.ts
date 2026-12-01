export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export type SortOption = 'featured' | 'newest' | 'popular' | 'price_asc' | 'price_desc';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  featured: boolean;
  sortOrder: number;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  eyebrow: string;
  description: string;
  image: string;
  ctaLabel: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  subcategory?: string;
  seoTitle?: string;
  seoDescription?: string;
  collectionSlugs: string[];
  price: number;
  salePrice?: number;
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  stockStatus: StockStatus;
  stockCount: number;
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  popularityScore: number;
  rating: number;
  reviewCount: number;
  specifications: ProductSpecification[];
  careInstructions: string;
  createdAt: string;
}

export interface ProductFilterParams {
  category?: string;
  collection?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: SortOption;
  onlyFeatured?: boolean;
  onlyNewArrivals?: boolean;
  onlyBestSellers?: boolean;
  inStockOnly?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: ProductColor;
}

export interface WishlistItem {
  id: string;
  productId: string;
  product: Product;
  addedAt: string;
}

export interface CouponCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minOrderAmount: number;
  description: string;
}

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  createdAt: string;
}

export interface AuthSession {
  user: CustomerProfile;
  accessToken: string;
  expiresAt: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type DeliveryMethod = 'standard' | 'express' | 'atelier';
export type PaymentMethod = 'card' | 'apple_pay' | 'klarna';

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerEmail: string;
  shippingAddress: ShippingAddress;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  items: Array<{
    productId: string;
    name: string;
    sku: string;
    quantity: number;
    unitPrice: number;
    selectedSize: string;
    selectedColor: string;
    image: string;
  }>;
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingCost: number;
  total: number;
  status: 'confirmed' | 'processing' | 'shipped';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  productPurchased: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  to: string;
  badge?: string;
}
