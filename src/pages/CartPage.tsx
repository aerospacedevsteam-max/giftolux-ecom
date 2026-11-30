import { ArrowRight, ShoppingBag, Tag, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatPrice } from '@/utils/format';

export function CartPage() {
  useDocumentTitle('Shopping Bag');
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    items,
    itemCount,
    subtotal,
    discountAmount,
    appliedCoupon,
    estimatedShipping,
    estimatedTotal,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await applyCoupon(couponInput);
    if (res.valid) {
      showToast(res.message, 'success');
      setCouponInput('');
    } else {
      showToast(res.message, 'error');
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />

      <div className="mt-6 border-b border-[#DFD8CC] pb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
          Client Selection
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413]">
          Shopping Bag ({itemCount})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="my-12 flex flex-col items-center justify-center border border-[#DFD8CC] bg-[#FAF8F5] px-6 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFD8CC] bg-[#F1ECE4]">
            <ShoppingBag className="h-6 w-6 text-[#6B655E]" />
          </div>
          <h2 className="mt-6 font-serif text-3xl text-[#141413]">Your bag is currently empty</h2>
          <p className="mt-2 max-w-md text-sm text-[#6B655E]">
            Discover our newest Italian calfskin handbags, cashmere tailoring, and signature
            keepsakes.
          </p>
          <Link to="/shop" className="mt-8">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Items Column */}
          <div className="lg:col-span-8">
            <div className="border-t border-[#DFD8CC]">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>

            <div className="mt-6">
              <Link
                to="/shop"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
              >
                &larr; Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary Column */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 border border-[#DFD8CC] bg-[#F1ECE4]/55 p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-[#141413]">Order Summary</h2>

              {/* Privilege Code */}
              <form onSubmit={handleApplyCoupon} className="mt-6 space-y-2">
                <label
                  htmlFor="coupon-code"
                  className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B655E]"
                >
                  Atelier Privilege Code (Try GIFTOLUX10)
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon-code"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2.5 text-xs uppercase tracking-wider text-[#141413] focus:border-[#141413] focus:outline-none"
                  />
                  <Button type="submit" variant="secondary" size="sm">
                    Apply
                  </Button>
                </div>
              </form>

              {appliedCoupon && (
                <div className="mt-3 flex items-center justify-between border border-[#3A5A40]/30 bg-[#FAF8F5] px-3 py-2 text-xs text-[#3A5A40]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Tag className="h-3.5 w-3.5" />
                    {appliedCoupon.code} applied
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    aria-label="Remove coupon"
                    className="text-[#6B655E] hover:text-[#141413]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Totals */}
              <div className="mt-6 space-y-3 border-t border-[#DFD8CC] pt-5 text-sm">
                <div className="flex justify-between text-[#6B655E]">
                  <span>Subtotal</span>
                  <span className="text-[#141413]">{formatPrice(subtotal)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#3A5A40]">
                    <span>Privilege Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#6B655E]">
                  <span>Estimated Shipping</span>
                  <span className="text-[#141413]">
                    {estimatedShipping === 0 ? 'Complimentary' : formatPrice(estimatedShipping)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-[#DFD8CC] pt-4 text-base font-medium text-[#141413]">
                  <span>Estimated Total</span>
                  <span className="font-serif text-2xl">{formatPrice(estimatedTotal)}</span>
                </div>
              </div>

              <Button
                fullWidth
                size="lg"
                onClick={() => navigate('/checkout')}
                className="mt-6"
              >
                Proceed to Checkout
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>

              <p className="mt-4 text-center text-[11px] text-[#6B655E]">
                Complimentary ivory keepsake gift box included with every order.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
