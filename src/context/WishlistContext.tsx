import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { wishlistService } from '@/services/wishlistService';
import type { Product, WishlistItem } from '@/types';

interface WishlistContextValue {
  items: WishlistItem[];
  wishlistCount: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: Product) => boolean;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>(() => wishlistService.loadLocalWishlist());

  // Persist locally
  useEffect(() => {
    wishlistService.saveLocalWishlist(items);
  }, [items]);

  // Sync with Supabase when user signs in
  useEffect(() => {
    if (!user?.id) return;
    let active = true;

    wishlistService
      .syncWithSupabase(user.id, wishlistService.loadLocalWishlist())
      .then((remoteItems) => {
        if (active && remoteItems) {
          setItems(remoteItems);
        }
      });

    return () => {
      active = false;
    };
  }, [user?.id]);

  const isInWishlist = useCallback(
    (productId: string) => items.some((item) => item.productId === productId),
    [items],
  );

  const toggleWishlist = useCallback(
    (product: Product): boolean => {
      const exists = items.some((i) => i.productId === product.id);
      const added = !exists;

      setItems((prev) => {
        if (prev.some((i) => i.productId === product.id)) {
          return prev.filter((i) => i.productId !== product.id);
        }
        return [
          {
            id: `wish_${product.id}`,
            productId: product.id,
            product,
            addedAt: new Date().toISOString(),
          },
          ...prev,
        ];
      });

      if (user?.id) {
        if (added) {
          void wishlistService.addRemoteItem(user.id, product.id);
        } else {
          void wishlistService.removeRemoteItem(user.id, product.id);
        }
      }

      return added;
    },
    [items, user?.id],
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      if (user?.id) {
        void wishlistService.removeRemoteItem(user.id, productId);
      }
    },
    [user?.id],
  );

  const clearWishlist = useCallback(() => {
    setItems([]);
    if (user?.id) {
      void wishlistService.clearRemoteWishlist(user.id);
    }
  }, [user?.id]);

  return (
    <WishlistContext.Provider
      value={{
        items,
        wishlistCount: items.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
