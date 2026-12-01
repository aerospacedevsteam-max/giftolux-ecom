import { CATEGORIES } from '@/data/categories';
import { COLLECTIONS } from '@/data/collections';
import { PRODUCTS } from '@/data/products';
import type { Category, Collection, Product, ProductFilterParams } from '@/types';
import { mapRowToProduct } from '@/utils/productMapper';
import { isSupabaseConfigured, supabase } from '@/utils/supabase';

const STRICT_SUPABASE = import.meta.env.VITE_STRICT_SUPABASE === 'true';

/**
 * Product, Category, and Collection repository.
 * Queries Supabase first; uses local mock data only when tables are not yet seeded
 * and VITE_STRICT_SUPABASE is not set to 'true'.
 */
export const productService = {
  async getProducts(filters: ProductFilterParams = {}): Promise<Product[]> {
    let sourceProducts: Product[] = STRICT_SUPABASE ? [] : PRODUCTS;

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data) && (data.length > 0 || STRICT_SUPABASE)) {
          sourceProducts = data.map(mapRowToProduct);
        } else if (error && STRICT_SUPABASE) {
          throw new Error(error.message);
        }
      } catch (err) {
        if (STRICT_SUPABASE) throw err;
      }
    }

    let result = [...sourceProducts];

    if (filters.category && filters.category !== 'all') {
      result = result.filter((p) => p.categorySlug === filters.category);
    }

    if (filters.collection) {
      result = result.filter((p) => p.collectionSlugs.includes(filters.collection!));
    }

    if (filters.onlyFeatured) {
      result = result.filter((p) => p.featured);
    }

    if (filters.onlyNewArrivals) {
      result = result.filter((p) => p.newArrival);
    }

    if (filters.onlyBestSellers) {
      result = result.filter((p) => p.bestSeller);
    }

    if (filters.inStockOnly) {
      result = result.filter((p) => p.stockStatus !== 'out_of_stock');
    }

    if (filters.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          (p.subcategory ? p.subcategory.toLowerCase().includes(q) : false) ||
          p.sku.toLowerCase().includes(q),
      );
    }

    if (typeof filters.minPrice === 'number') {
      result = result.filter((p) => (p.salePrice ?? p.price) >= filters.minPrice!);
    }

    if (typeof filters.maxPrice === 'number') {
      result = result.filter((p) => (p.salePrice ?? p.price) <= filters.maxPrice!);
    }

    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'popular':
        result.sort((a, b) => b.popularityScore - a.popularityScore);
        break;
      case 'price_asc':
        result.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case 'price_desc':
        result.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case 'featured':
      default:
        result.sort((a, b) => {
          if (a.featured === b.featured) return b.popularityScore - a.popularityScore;
          return a.featured ? -1 : 1;
        });
        break;
    }

    return result;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('slug', slug)
          .maybeSingle();

        if (!error && data) {
          return mapRowToProduct(data);
        }
        if (STRICT_SUPABASE) return null;
      } catch (err) {
        if (STRICT_SUPABASE) throw err;
      }
    }
    return STRICT_SUPABASE ? null : (PRODUCTS.find((p) => p.slug === slug) ?? null);
  },

  async getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
    const all = await this.getProducts();
    const sameCategory = all.filter(
      (p) => p.id !== product.id && p.categoryId === product.categoryId,
    );
    const others = all.filter(
      (p) => p.id !== product.id && p.categoryId !== product.categoryId,
    );
    return [...sameCategory, ...others].slice(0, limit);
  },

  async getCategories(): Promise<Category[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .order('sort_order', { ascending: true });

        if (!error && Array.isArray(data) && (data.length > 0 || STRICT_SUPABASE)) {
          return data.map((row) => ({
            id: String(row.id),
            name: String(row.name),
            slug: String(row.slug),
            description: String(row.description ?? ''),
            image: String(row.image ?? ''),
            featured: Boolean(row.featured),
            sortOrder: Number(row.sort_order ?? 0),
          }));
        }
      } catch (err) {
        if (STRICT_SUPABASE) throw err;
      }
    }
    return STRICT_SUPABASE ? [] : [...CATEGORIES].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  async getCollections(): Promise<Collection[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('collections').select('*');
        if (!error && Array.isArray(data) && (data.length > 0 || STRICT_SUPABASE)) {
          return data.map((row) => ({
            id: String(row.id),
            name: String(row.name),
            slug: String(row.slug),
            eyebrow: String(row.eyebrow ?? 'Collection'),
            description: String(row.description ?? ''),
            image: String(row.image ?? ''),
            ctaLabel: String(row.cta_label ?? 'Explore'),
          }));
        }
      } catch (err) {
        if (STRICT_SUPABASE) throw err;
      }
    }
    return STRICT_SUPABASE ? [] : [...COLLECTIONS];
  },

  async getCollectionBySlug(slug: string): Promise<Collection | null> {
    const all = await this.getCollections();
    return all.find((c) => c.slug === slug) ?? null;
  },
};
