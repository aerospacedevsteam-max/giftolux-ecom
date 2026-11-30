import { COUPON_CODES } from '@/data/content';
import type { CartItem, CouponCode } from '@/types';
import { mapRowToProduct } from '@/utils/productMapper';
import { isSupabaseConfigured, supabase } from '@/utils/supabase';

const CART_STORAGE_KEY = 'giftolux_cart_v1';
const COUPON_STORAGE_KEY = 'giftolux_coupon_v1';

/**
 * Shopping cart & coupon service.
 * Syncs with Supabase `cart_items` and `coupons` for authenticated users,
 * with localStorage persistence for guest sessions.
 */
export const cartService = {
  loadLocalCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveLocalCart(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors silently
    }
  },

  loadAppliedCoupon(): CouponCode | null {
    try {
      const raw = localStorage.getItem(COUPON_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as CouponCode;
    } catch {
      return null;
    }
  },

  saveAppliedCoupon(coupon: CouponCode | null): void {
    try {
      if (!coupon) {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      } else {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon));
      }
    } catch {
      // Ignore storage errors
    }
  },

  async syncWithSupabase(userId: string, localItems: CartItem[]): Promise<CartItem[] | null> {
    if (!isSupabaseConfigured) return null;

    try {
      if (localItems.length > 0) {
        await supabase.from('cart_items').upsert(
          localItems.map((item) => ({
            user_id: userId,
            item_key: item.id,
            product_id: item.productId,
            quantity: item.quantity,
            selected_size: item.selectedSize,
            selected_color: item.selectedColor,
          })),
          { onConflict: 'user_id,item_key' },
        );
      }

      const { data, error } = await supabase
        .from('cart_items')
        .select('item_key, product_id, quantity, selected_size, selected_color, products(*)')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });

      if (error || !Array.isArray(data)) return null;

      const mapped: CartItem[] = [];
      for (const row of data) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const prodRow = (row as any).products;
        if (!prodRow) continue;
        mapped.push({
          id: String(row.item_key),
          productId: String(row.product_id),
          product: mapRowToProduct(prodRow),
          quantity: Number(row.quantity),
          selectedSize: String(row.selected_size || 'One Size'),
          selectedColor: row.selected_color || { name: 'Standard', hex: '#141413' },
        });
      }
      return mapped;
    } catch {
      return null;
    }
  },

  async upsertRemoteItem(userId: string, item: CartItem): Promise<void> {
    if (!isSupabaseConfigured) return;
    try {
      await supabase.from('cart_items').upsert(
        {
          user_id: userId,
          item_key: item.id,
          product_id: item.productId,
          quantity: item.quantity,
          selected_size: item.selectedSize,
          selected_color: item.selectedColor,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,item_key' },
      );
    } catch {
      // Ignore if table not yet provisioned
    }
  },

  async removeRemoteItem(userId: string, itemKey: string): Promise<void> {
    if (!isSupabaseConfigured) return;
    try {
      await supabase.from('cart_items').delete().eq('user_id', userId).eq('item_key', itemKey);
    } catch {
      // Ignore if table not yet provisioned
    }
  },

  async clearRemoteCart(userId: string): Promise<void> {
    if (!isSupabaseConfigured) return;
    try {
      await supabase.from('cart_items').delete().eq('user_id', userId);
    } catch {
      // Ignore if table not yet provisioned
    }
  },

  validateCoupon(code: string, subtotal: number): { valid: boolean; coupon?: CouponCode; message: string } {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { valid: false, message: 'Please enter a privilege code.' };
    }

    const match = COUPON_CODES.find((c) => c.code === normalized);
    if (!match) {
      return { valid: false, message: 'That privilege code is not recognized.' };
    }

    if (subtotal < match.minOrderAmount) {
      return {
        valid: false,
        message: `Code ${match.code} requires a minimum bag subtotal of £${match.minOrderAmount}.`,
      };
    }

    return {
      valid: true,
      coupon: match,
      message: `Applied ${match.code}: ${match.description}`,
    };
  },

  async validateCouponAsync(
    code: string,
    subtotal: number,
  ): Promise<{ valid: boolean; coupon?: CouponCode; message: string }> {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { valid: false, message: 'Please enter a privilege code.' };
    }

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('coupons')
          .select('*')
          .eq('code', normalized)
          .eq('active', true)
          .maybeSingle();

        if (!error && data) {
          const coupon: CouponCode = {
            code: String(data.code),
            discountType: data.discount_type,
            value: Number(data.value),
            minOrderAmount: Number(data.min_order_amount),
            description: String(data.description),
          };
          if (subtotal < coupon.minOrderAmount) {
            return {
              valid: false,
              message: `Code ${coupon.code} requires a minimum bag subtotal of £${coupon.minOrderAmount}.`,
            };
          }
          return {
            valid: true,
            coupon,
            message: `Applied ${coupon.code}: ${coupon.description}`,
          };
        }
      } catch {
        // Fallback to local coupon list
      }
    }

    return this.validateCoupon(normalized, subtotal);
  },
};
