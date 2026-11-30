import type { WishlistItem } from '@/types';
import { mapRowToProduct } from '@/utils/productMapper';
import { isSupabaseConfigured, supabase } from '@/utils/supabase';

const WISHLIST_STORAGE_KEY = 'giftolux_wishlist_v1';

/**
 * Wishlist persistence service.
 * Syncs with Supabase `wishlists` table for authenticated users,
 * while preserving localStorage persistence for guest sessions.
 */
export const wishlistService = {
  loadLocalWishlist(): WishlistItem[] {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveLocalWishlist(items: WishlistItem[]): void {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  },

  async syncWithSupabase(userId: string, localItems: WishlistItem[]): Promise<WishlistItem[] | null> {
    if (!isSupabaseConfigured) return null;

    try {
      // Merge any guest wishlist items into user's Supabase wishlist
      if (localItems.length > 0) {
        await supabase.from('wishlists').upsert(
          localItems.map((item) => ({
            user_id: userId,
            product_id: item.productId,
          })),
          { onConflict: 'user_id,product_id', ignoreDuplicates: true },
        );
      }

      const { data, error } = await supabase
        .from('wishlists')
        .select('id, product_id, created_at, products(*)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error || !Array.isArray(data)) return null;

      const mapped: WishlistItem[] = [];
      for (const row of data) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const prodRow = (row as any).products;
        if (!prodRow) continue;
        mapped.push({
          id: `wish_${row.product_id}`,
          productId: String(row.product_id),
          product: mapRowToProduct(prodRow),
          addedAt: String(row.created_at),
        });
      }
      return mapped;
    } catch {
      return null;
    }
  },

  async addRemoteItem(userId: string, productId: string): Promise<void> {
    if (!isSupabaseConfigured) return;
    try {
      await supabase
        .from('wishlists')
        .upsert({ user_id: userId, product_id: productId }, { onConflict: 'user_id,product_id', ignoreDuplicates: true });
    } catch {
      // Ignore if table not yet provisioned
    }
  },

  async removeRemoteItem(userId: string, productId: string): Promise<void> {
    if (!isSupabaseConfigured) return;
    try {
      await supabase.from('wishlists').delete().eq('user_id', userId).eq('product_id', productId);
    } catch {
      // Ignore if table not yet provisioned
    }
  },

  async clearRemoteWishlist(userId: string): Promise<void> {
    if (!isSupabaseConfigured) return;
    try {
      await supabase.from('wishlists').delete().eq('user_id', userId);
    } catch {
      // Ignore if table not yet provisioned
    }
  },
};
