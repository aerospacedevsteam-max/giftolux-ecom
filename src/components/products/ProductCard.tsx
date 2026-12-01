import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/common/Badge';
import { ProductImage } from '@/components/common/ProductImage';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { useUI } from '@/context/UIContext';
import { useWishlist } from '@/context/WishlistContext';
import type { Product } from '@/types';
import { cn, formatPrice, getDiscountPercentage } from '@/utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openQuickView, openCart } = useUI();
  const { showToast } = useToast();

  const saved = isInWishlist(product.id);
  const discount = getDiscountPercentage(product.price, product.salePrice);
  const secondaryImage = product.images[1];

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    showToast(
      added ? `${product.name} saved to wishlist` : `${product.name} removed from wishlist`,
      'info',
    );
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, {
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0],
    });
    showToast(`${product.name} added to your bag`);
    openCart();
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden bg-[#F1ECE4]">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <ProductImage
            src={product.images[0]}
            alt={`${product.name} — ${product.categoryName} front view`}
            loading="lazy"
            className={cn(
              'h-full w-full object-cover object-center transition-all duration-700 ease-out',
              secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.04]',
            )}
          />
          {secondaryImage && (
            <ProductImage
              src={secondaryImage}
              alt={`${product.name} — side angle view`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {discount ? (
            <Badge variant="sale">-{discount}%</Badge>
          ) : product.newArrival ? (
            <Badge variant="default">New Arrival</Badge>
          ) : product.bestSeller ? (
            <Badge variant="dark">Best Seller</Badge>
          ) : null}
        </div>

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={cn(
            'absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300',
            saved
              ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
              : 'border-[#DFD8CC]/80 bg-[#FAF8F5]/90 text-[#141413] hover:border-[#141413]',
          )}
        >
          <Heart className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
        </button>

        {/* Hover Quick Actions Bar */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-2 gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-sm:translate-y-0 max-sm:opacity-100">
          <button
            type="button"
            onClick={handleQuickView}
            className="flex flex-1 items-center justify-center gap-1.5 border border-[#DFD8CC] bg-[#FAF8F5]/95 px-2.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#141413] backdrop-blur-sm transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF8F5]"
          >
            <Eye className="h-3 w-3" />
            <span className="hidden sm:inline">Quick View</span>
          </button>
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={product.stockStatus === 'out_of_stock'}
            className="flex flex-1 items-center justify-center gap-1.5 bg-[#141413]/95 px-2.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5] backdrop-blur-sm transition-colors hover:bg-[#B89B6A] disabled:opacity-40"
          >
            <ShoppingBag className="h-3 w-3" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between pt-3.5">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#6B655E]">
              {product.categoryName}
            </span>
            {product.colors.length > 0 && (
              <div className="flex items-center gap-1">
                {product.colors.slice(0, 3).map((color) => (
                  <span
                    key={color.name}
                    title={color.name}
                    className="h-2.5 w-2.5 rounded-full border border-[#DFD8CC]"
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="block font-serif text-lg leading-snug text-[#141413] transition-colors group-hover:text-[#B89B6A]"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-2 flex items-baseline gap-2.5">
          {product.salePrice ? (
            <>
              <span className="text-sm font-medium text-[#8C3B3B]">
                {formatPrice(product.salePrice)}
              </span>
              <span className="text-xs text-[#6B655E] line-through">
                {formatPrice(product.price)}
              </span>
            </>
          ) : (
            <span className="text-sm font-medium text-[#141413]">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
