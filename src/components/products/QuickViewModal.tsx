import { Heart, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { ProductImage } from '@/components/common/ProductImage';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { useUI } from '@/context/UIContext';
import { useWishlist } from '@/context/WishlistContext';
import type { ProductColor } from '@/types';
import { cn, formatPrice, getDiscountPercentage } from '@/utils/format';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, openCart } = useUI();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<ProductColor | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] || 'One Size');
      setSelectedColor(quickViewProduct.colors[0]);
      setQuantity(1);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const saved = isInWishlist(product.id);
  const discount = getDiscountPercentage(product.price, product.salePrice);

  const handleAddToBag = () => {
    addToCart(product, {
      quantity,
      size: selectedSize,
      color: selectedColor || product.colors[0],
    });
    showToast(`${product.name} added to your bag`);
    closeQuickView();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/55 p-4 backdrop-blur-[2px] animate-fade-in"
      onClick={closeQuickView}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-[#DFD8CC] bg-[#FAF8F5] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center border border-[#DFD8CC] bg-[#FAF8F5] text-[#141413] transition-colors hover:border-[#141413]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="aspect-square w-full bg-[#F1ECE4]">
          <ProductImage
            src={product.images[0]}
            alt={`${product.name} — ${product.categoryName} front view`}
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#B89B6A]">
                {product.categoryName}
              </span>
              {discount && <Badge variant="sale">-{discount}%</Badge>}
            </div>

            <h2 className="font-serif text-2xl font-normal text-[#141413] sm:text-3xl">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3">
              {product.salePrice ? (
                <>
                  <span className="text-lg font-medium text-[#8C3B3B]">
                    {formatPrice(product.salePrice)}
                  </span>
                  <span className="text-sm text-[#6B655E] line-through">
                    {formatPrice(product.price)}
                  </span>
                </>
              ) : (
                <span className="text-lg font-medium text-[#141413]">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <p className="text-sm leading-relaxed text-[#6B655E]">{product.shortDescription}</p>

            {/* Color Picker */}
            {product.colors.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B655E]">
                  Color: <span className="text-[#141413]">{selectedColor?.name}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((color) => {
                    const active = selectedColor?.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        title={color.name}
                        className={cn(
                          'h-6 w-6 rounded-full border p-0.5 transition-all',
                          active ? 'border-[#141413] scale-110' : 'border-[#DFD8CC]',
                        )}
                      >
                        <span
                          className="block h-full w-full rounded-full"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Picker */}
            {product.sizes.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B655E]">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          'min-w-[44px] border px-3 py-1.5 text-xs tracking-wider transition-colors',
                          active
                            ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                            : 'border-[#DFD8CC] bg-transparent text-[#141413] hover:border-[#141413]',
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-2 pt-1">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B655E]">Quantity</p>
              <div className="inline-flex items-center border border-[#DFD8CC]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-2 text-[#141413] hover:bg-[#F1ECE4]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[36px] text-center text-xs font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 py-2 text-[#141413] hover:bg-[#F1ECE4]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3 pt-4 border-t border-[#DFD8CC]">
            <div className="flex gap-2.5">
              <Button fullWidth onClick={handleAddToBag}>
                Add to Bag
              </Button>
              <button
                type="button"
                onClick={() => {
                  const added = toggleWishlist(product);
                  showToast(
                    added ? `${product.name} saved to wishlist` : `${product.name} removed from wishlist`,
                    'info',
                  );
                }}
                aria-label="Toggle wishlist"
                className={cn(
                  'flex h-[46px] w-[46px] shrink-0 items-center justify-center border transition-colors',
                  saved
                    ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                    : 'border-[#DFD8CC] text-[#141413] hover:border-[#141413]',
                )}
              >
                <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={closeQuickView}
              className="block text-center text-[11px] uppercase tracking-[0.18em] text-[#6B655E] underline underline-offset-4 transition-colors hover:text-[#141413]"
            >
              View Full Product Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
