import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { FREE_SHIPPING_THRESHOLD } from '@/data/content';
import { cartService } from '@/services/cartService';
import type { CartItem, CouponCode, Product, ProductColor } from '@/types';
import { getEffectivePrice } from '@/utils/format';

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  appliedCoupon: CouponCode | null;
  estimatedShipping: number;
  estimatedTotal: number;
  amountToFreeShipping: number;
  addToCart: (
    product: Product,
    options?: { quantity?: number; size?: string; color?: ProductColor },
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<{ valid: boolean; message: string }>;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() => cartService.loadLocalCart());
  const [appliedCoupon, setAppliedCoupon] = useState<CouponCode | null>(() =>
    cartService.loadAppliedCoupon(),
  );

  useEffect(() => {
    cartService.saveLocalCart(items);
  }, [items]);

  useEffect(() => {
    cartService.saveAppliedCoupon(appliedCoupon);
  }, [appliedCoupon]);

  // Sync with Supabase cart_items when user signs in
  useEffect(() => {
    if (!user?.id) return;
    let active = true;

    cartService.syncWithSupabase(user.id, cartService.loadLocalCart()).then((remoteItems) => {
      if (active && remoteItems) {
        setItems(remoteItems);
      }
    });

    return () => {
      active = false;
    };
  }, [user?.id]);

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => {
      const unit = getEffectivePrice(item.product.price, item.product.salePrice);
      return sum + unit * item.quantity;
    }, 0);
  }, [items]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || subtotal < appliedCoupon.minOrderAmount) return 0;
    if (appliedCoupon.discountType === 'percentage') {
      return Math.round((subtotal * appliedCoupon.value) / 100);
    }
    return Math.min(appliedCoupon.value, subtotal);
  }, [appliedCoupon, subtotal]);

  const estimatedShipping = useMemo(() => {
    if (items.length === 0) return 0;
    const net = subtotal - discountAmount;
    return net >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
  }, [items.length, subtotal, discountAmount]);

  const amountToFreeShipping = useMemo(() => {
    const net = subtotal - discountAmount;
    return Math.max(0, FREE_SHIPPING_THRESHOLD - net);
  }, [subtotal, discountAmount]);

  const estimatedTotal = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + estimatedShipping);
  }, [subtotal, discountAmount, estimatedShipping]);

  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
  );

  const addToCart = useCallback(
    (product: Product, options?: { quantity?: number; size?: string; color?: ProductColor }) => {
      const selectedSize = options?.size || product.sizes[0] || 'One Size';
      const selectedColor =
        options?.color || product.colors[0] || { name: 'Standard', hex: '#141413' };
      const qty = Math.max(1, options?.quantity ?? 1);
      const itemId = `${product.id}__${selectedSize}__${selectedColor.name}`;

      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.id === itemId);
        let nextItem: CartItem;
        let nextItems: CartItem[];

        if (existingIndex > -1) {
          nextItem = {
            ...prev[existingIndex],
            quantity: prev[existingIndex].quantity + qty,
          };
          nextItems = [...prev];
          nextItems[existingIndex] = nextItem;
        } else {
          nextItem = {
            id: itemId,
            productId: product.id,
            product,
            quantity: qty,
            selectedSize,
            selectedColor,
          };
          nextItems = [...prev, nextItem];
        }

        if (user?.id) {
          void cartService.upsertRemoteItem(user.id, nextItem);
        }
        return nextItems;
      });
    },
    [user?.id],
  );

  const removeFromCart = useCallback(
    (cartItemId: string) => {
      setItems((prev) => prev.filter((item) => item.id !== cartItemId));
      if (user?.id) {
        void cartService.removeRemoteItem(user.id, cartItemId);
      }
    },
    [user?.id],
  );

  const updateQuantity = useCallback(
    (cartItemId: string, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) => prev.filter((item) => item.id !== cartItemId));
        if (user?.id) {
          void cartService.removeRemoteItem(user.id, cartItemId);
        }
        return;
      }

      setItems((prev) =>
        prev.map((item) => {
          if (item.id !== cartItemId) return item;
          const updated = { ...item, quantity };
          if (user?.id) {
            void cartService.upsertRemoteItem(user.id, updated);
          }
          return updated;
        }),
      );
    },
    [user?.id],
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedCoupon(null);
    if (user?.id) {
      void cartService.clearRemoteCart(user.id);
    }
  }, [user?.id]);

  const applyCoupon = useCallback(
    async (code: string) => {
      const result = await cartService.validateCouponAsync(code, subtotal);
      if (result.valid && result.coupon) {
        setAppliedCoupon(result.coupon);
      }
      return { valid: result.valid, message: result.message };
    },
    [subtotal],
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discountAmount,
        appliedCoupon,
        estimatedShipping,
        estimatedTotal,
        amountToFreeShipping,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
