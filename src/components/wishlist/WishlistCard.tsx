import { ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { ProductImage } from '@/components/common/ProductImage';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { useUI } from '@/context/UIContext';
import { useWishlist } from '@/context/WishlistContext';
import type { WishlistItem } from '@/types';
import { formatPrice } from '@/utils/format';

export function WishlistCard({ item }: { item: WishlistItem }) {
  const { removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { openCart } = useUI();
  const { showToast } = useToast();

  const { product } = item;

  const handleMoveToBag = () => {
    addToCart(product, {
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0],
    });
    removeFromWishlist(product.id);
    showToast(`${product.name} moved to your bag`);
    openCart();
  };

  return (
    <article className="group flex flex-col border border-[#DFD8CC] bg-[#FAF8F5]">
      <div className="relative aspect-square w-full overflow-hidden bg-[#F1ECE4]">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <ProductImage
            src={product.images[0]}
            alt={`${product.name} — ${product.categoryName}`}
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          type="button"
          onClick={() => {
            removeFromWishlist(product.id);
            showToast(`${product.name} removed from wishlist`, 'info');
          }}
          aria-label={`Remove ${product.name} from wishlist`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-[#DFD8CC] bg-[#FAF8F5]/95 text-[#6B655E] transition-colors hover:border-[#8C3B3B] hover:text-[#8C3B3B]"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#6B655E]">
            {product.categoryName}
          </p>
          <Link
            to={`/product/${product.slug}`}
            className="block font-serif text-lg leading-snug text-[#141413] hover:text-[#B89B6A]"
          >
            {product.name}
          </Link>
          <div className="flex items-baseline gap-2 pt-1">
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
              <span className="text-sm font-medium text-[#141413]">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={handleMoveToBag}
          className="mt-4"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Move to Bag
        </Button>
      </div>
    </article>
  );
}
