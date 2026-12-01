import type { Product } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapRowToProduct(row: Record<string, any>): Product {
  return {
    id: String(row.id),
    sku: String(row.sku ?? ''),
    name: String(row.name),
    slug: String(row.slug),
    shortDescription: String(row.short_description ?? ''),
    description: String(row.description ?? ''),
    categoryId: String(row.category_id ?? ''),
    categorySlug: String(row.category_slug ?? ''),
    categoryName: String(row.category_name ?? ''),
    subcategory: row.subcategory ? String(row.subcategory) : undefined,
    seoTitle: row.seo_title ? String(row.seo_title) : undefined,
    seoDescription: row.seo_description ? String(row.seo_description) : undefined,
    collectionSlugs: Array.isArray(row.collection_slugs) ? row.collection_slugs : [],
    price: Number(row.price),
    salePrice: row.sale_price != null ? Number(row.sale_price) : undefined,
    images: Array.isArray(row.images) ? row.images : [],
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    colors: Array.isArray(row.colors) ? row.colors : [],
    stockStatus: row.stock_status ?? 'in_stock',
    stockCount: Number(row.stock_count ?? 10),
    featured: Boolean(row.featured),
    newArrival: Boolean(row.new_arrival),
    bestSeller: Boolean(row.best_seller),
    popularityScore: Number(row.popularity_score ?? 80),
    rating: Number(row.rating ?? 4.9),
    reviewCount: Number(row.review_count ?? 0),
    specifications: Array.isArray(row.specifications) ? row.specifications : [],
    careInstructions: String(row.care_instructions ?? ''),
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}
