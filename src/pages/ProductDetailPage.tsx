import { Check, ChevronDown, Heart, Minus, Plus, RotateCcw, ShieldCheck, Star, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Badge } from '@/components/common/Badge';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { ProductImage } from '@/components/common/ProductImage';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { useUI } from '@/context/UIContext';
import { useWishlist } from '@/context/WishlistContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { productService } from '@/services/productService';
import type { Product, ProductColor } from '@/types';
import { cn, formatPrice, getDiscountPercentage } from '@/utils/format';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openCart } = useUI();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState<ProductColor | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState<'specs' | 'care' | 'shipping'>('specs');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const found = slug ? await productService.getProductBySlug(slug) : null;
      if (!active) return;

      setProduct(found);
      if (found) {
        setActiveImageIdx(0);
        setSelectedSize(found.sizes[0] || 'One Size');
        setSelectedColor(found.colors[0]);
        setQuantity(1);
        const rel = await productService.getRelatedProducts(found, 4);
        if (active) setRelated(rel);
      }
      setLoading(false);
    };
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentTitle(
    product ? product.seoTitle || product.name : 'Piece Not Found',
    product?.seoDescription || product?.shortDescription,
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12">
        <div className="grid animate-pulse grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="aspect-square bg-[#F1ECE4] lg:col-span-7" />
          <div className="space-y-4 lg:col-span-5">
            <div className="h-4 w-1/3 bg-[#F1ECE4]" />
            <div className="h-10 w-3/4 bg-[#F1ECE4]" />
            <div className="h-6 w-1/4 bg-[#F1ECE4]" />
            <div className="h-28 w-full bg-[#F1ECE4]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89B6A]">404 Archive</p>
        <h1 className="mt-3 font-serif text-4xl text-[#141413]">Piece Not Found</h1>
        <p className="mt-3 text-sm text-[#6B655E]">
          This creation may have retired from our seasonal edition. Explore our current archive.
        </p>
        <Link to="/shop" className="mt-8 inline-block">
          <Button>Return to Shop</Button>
        </Link>
      </div>
    );
  }

  const saved = isInWishlist(product.id);
  const discount = getDiscountPercentage(product.price, product.salePrice);

  const handleAddToCart = () => {
    addToCart(product, {
      quantity,
      size: selectedSize,
      color: selectedColor || product.colors[0],
    });
    showToast(`${product.name} added to your bag`);
    openCart();
  };

  const handleBuyNow = () => {
    addToCart(product, {
      quantity,
      size: selectedSize,
      color: selectedColor || product.colors[0],
    });
    navigate('/checkout');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
      <Breadcrumbs
        items={[
          { label: 'Shop', to: '/shop' },
          { label: product.categoryName, to: `/shop?category=${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Product Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-square w-full overflow-hidden bg-[#F1ECE4]">
            <ProductImage
              src={product.images[activeImageIdx] || product.images[0]}
              alt={`${product.name} — ${['front view', 'side profile view', 'close-up material detail', 'styled lifestyle view'][activeImageIdx] || `angle ${activeImageIdx + 1}`}`}
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
            {discount && (
              <div className="absolute left-4 top-4">
                <Badge variant="sale">-{discount}% Privilege</Badge>
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={cn(
                    'aspect-square overflow-hidden border bg-[#F1ECE4] transition-all',
                    activeImageIdx === idx
                      ? 'border-[#141413] opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100',
                  )}
                >
                  <ProductImage
                    src={img}
                    alt={`${product.name} — ${['front view', 'side view', 'detail view', 'lifestyle view'][idx] || `view ${idx + 1}`}`}
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-6">
            <div className="space-y-2 border-b border-[#DFD8CC] pb-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B89B6A]">
                  {product.categoryName}
                  {product.subcategory ? ` · ${product.subcategory}` : ''}
                </span>
                <span className="text-[11px] tracking-wider text-[#6B655E]">SKU {product.sku}</span>
              </div>

              <h1 className="font-serif text-3xl font-normal leading-tight text-[#141413] sm:text-4xl">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex items-baseline gap-3">
                  {product.salePrice ? (
                    <>
                      <span className="text-xl font-medium text-[#8C3B3B]">
                        {formatPrice(product.salePrice)}
                      </span>
                      <span className="text-sm text-[#6B655E] line-through">
                        {formatPrice(product.price)}
                      </span>
                    </>
                  ) : (
                    <span className="text-xl font-medium text-[#141413]">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#6B655E]">
                  <Star className="h-3.5 w-3.5 fill-[#B89B6A] text-[#B89B6A]" />
                  <span className="font-medium text-[#141413]">{product.rating.toFixed(1)}</span>
                  <span>({product.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#6B655E]">{product.description}</p>

            {/* Color Selector */}
            {product.colors.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B655E]">
                  Color: <span className="font-medium text-[#141413]">{selectedColor?.name}</span>
                </p>
                <div className="flex items-center gap-3">
                  {product.colors.map((color) => {
                    const active = selectedColor?.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        title={color.name}
                        aria-label={`Select color ${color.name}`}
                        className={cn(
                          'h-8 w-8 rounded-full border p-0.5 transition-all',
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

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B655E]">
                    Size: <span className="font-medium text-[#141413]">{selectedSize}</span>
                  </p>
                  <span className="text-[11px] text-[#3A5A40]">
                    {product.stockStatus === 'low_stock'
                      ? `Only ${product.stockCount} remaining in atelier`
                      : 'In Stock — Ready to Dispatch'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          'min-w-[54px] border px-4 py-2.5 text-xs tracking-wider transition-colors',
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

            {/* Quantity & CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-[48px] items-center border border-[#DFD8CC]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-2 text-[#141413] hover:bg-[#F1ECE4]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[36px] text-center text-xs font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3.5 py-2 text-[#141413] hover:bg-[#F1ECE4]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <Button
                  fullWidth
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={product.stockStatus === 'out_of_stock'}
                >
                  Add to Bag
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWishlist(product);
                    showToast(
                      added
                        ? `${product.name} saved to wishlist`
                        : `${product.name} removed from wishlist`,
                      'info',
                    );
                  }}
                  aria-label="Save to wishlist"
                  className={cn(
                    'flex h-[48px] w-[48px] shrink-0 items-center justify-center border transition-colors',
                    saved
                      ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                      : 'border-[#DFD8CC] text-[#141413] hover:border-[#141413]',
                  )}
                >
                  <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
                </button>
              </div>

              <Button
                variant="outline"
                fullWidth
                size="lg"
                onClick={handleBuyNow}
                disabled={product.stockStatus === 'out_of_stock'}
              >
                Buy Now — Express Checkout
              </Button>
            </div>

            {/* Assurance Micro-List */}
            <div className="grid grid-cols-1 gap-2.5 border-y border-[#DFD8CC] py-4 text-xs text-[#6B655E]">
              <div className="flex items-center gap-2.5">
                <Check className="h-3.5 w-3.5 text-[#B89B6A]" />
                <span>Presented in our signature ivory keepsake box</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Truck className="h-3.5 w-3.5 text-[#B89B6A]" />
                <span>Complimentary UK express shipping on orders over £250</span>
              </div>
              <div className="flex items-center gap-2.5">
                <RotateCcw className="h-3.5 w-3.5 text-[#B89B6A]" />
                <span>30-day complimentary returns &amp; size exchanges</span>
              </div>
            </div>

            {/* Accordion Specifications */}
            <div className="divide-y divide-[#DFD8CC] border-b border-[#DFD8CC]">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'specs' ? 'care' : 'specs')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.18em] text-[#141413]"
                >
                  <span>Specifications &amp; Provenance</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform',
                      openSection === 'specs' && 'rotate-180',
                    )}
                  />
                </button>
                {openSection === 'specs' && (
                  <dl className="space-y-2 pb-4 text-xs">
                    {product.specifications.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4">
                        <dt className="text-[#6B655E]">{spec.label}</dt>
                        <dd className="text-right font-medium text-[#141413]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'care' ? 'shipping' : 'care')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.18em] text-[#141413]"
                >
                  <span>Atelier Care Instructions</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform',
                      openSection === 'care' && 'rotate-180',
                    )}
                  />
                </button>
                {openSection === 'care' && (
                  <p className="pb-4 text-xs leading-relaxed text-[#6B655E]">
                    {product.careInstructions}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'shipping' ? 'specs' : 'shipping')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.18em] text-[#141413]"
                >
                  <span>Shipping &amp; Returns</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform',
                      openSection === 'shipping' && 'rotate-180',
                    )}
                  />
                </button>
                {openSection === 'shipping' && (
                  <div className="space-y-2 pb-4 text-xs leading-relaxed text-[#6B655E]">
                    <p>
                      Orders placed before 2:00 PM GMT ship the same working day via insured
                      courier. Complimentary UK tracked shipping applies automatically over £250.
                    </p>
                    <p className="flex items-center gap-1.5 text-[#141413]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#B89B6A]" />
                      <Link to="/return-policy" className="underline underline-offset-4">
                        Read full Return &amp; Refund Policy
                      </Link>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-[#DFD8CC] pt-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
              Complementary Pairings
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#141413]">You May Also Desire</h2>
          </div>
          <Link
            to="/shop"
            className="text-[11px] uppercase tracking-[0.18em] text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
          >
            View All
          </Link>
        </div>
        <ProductGrid products={related} />
      </section>
    </div>
  );
}
