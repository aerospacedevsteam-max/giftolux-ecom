import { ShoppingBag, Truck, X } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { Button } from '@/components/common/Button';
import { FREE_SHIPPING_THRESHOLD } from '@/data/content';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { formatPrice } from '@/utils/format';

export function CartDrawer() {
  const { isCartOpen, closeCart } = useUI();
  const { items, itemCount, subtotal, discountAmount, amountToFreeShipping } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const progress = Math.min(100, Math.round(((subtotal - discountAmount) / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141413]/45 backdrop-blur-[1px] animate-fade-in"
      onClick={closeCart}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DFD8CC] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#141413]">Your Bag</h2>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B655E]">
              {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center border border-[#DFD8CC] text-[#141413] transition-colors hover:border-[#141413]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="border-b border-[#DFD8CC] bg-[#F1ECE4]/70 px-6 py-3.5">
            <div className="flex items-center gap-2 text-xs text-[#141413]">
              <Truck className="h-3.5 w-3.5 shrink-0 text-[#B89B6A]" />
              {amountToFreeShipping === 0 ? (
                <span>Complimentary Express Delivery &amp; Atelier Wrapping unlocked</span>
              ) : (
                <span>
                  Add <strong>{formatPrice(amountToFreeShipping)}</strong> more for complimentary
                  express delivery
                </span>
              )}
            </div>
            <div className="mt-2 h-1 w-full overflow-hidden bg-[#DFD8CC]">
              <div
                className="h-full bg-[#B89B6A] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DFD8CC] bg-[#F1ECE4]">
                <ShoppingBag className="h-5 w-5 text-[#6B655E]" />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#141413]">Your bag is empty</h3>
              <p className="mt-2 max-w-xs text-sm text-[#6B655E]">
                Explore our newest Italian leather goods, mulberry silk, and tailored outerwear.
              </p>
              <Button
                className="mt-6"
                onClick={() => {
                  closeCart();
                  navigate('/shop');
                }}
              >
                Explore Collection
              </Button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} compact onNavigate={closeCart} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#DFD8CC] bg-[#FAF8F5] px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6B655E]">
                <span>Subtotal</span>
                <span className="text-[#141413]">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#3A5A40]">
                  <span>Atelier Privilege</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <p className="text-[11px] text-[#6B655E]">
                Shipping, taxes, and privilege codes finalized at checkout.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Button
                variant="outline"
                onClick={() => {
                  closeCart();
                  navigate('/cart');
                }}
              >
                View Bag
              </Button>
              <Button
                onClick={() => {
                  closeCart();
                  navigate('/checkout');
                }}
              >
                Checkout
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
