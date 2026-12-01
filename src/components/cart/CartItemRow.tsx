import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductImage } from '@/components/common/ProductImage';
import { useCart } from '@/context/CartContext';
import type { CartItem } from '@/types';
import { formatPrice, getEffectivePrice } from '@/utils/format';

interface CartItemRowProps {
  item: CartItem;
  compact?: boolean;
  onNavigate?: () => void;
}

export function CartItemRow({ item, compact = false, onNavigate }: CartItemRowProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const unitPrice = getEffectivePrice(item.product.price, item.product.salePrice);
  const lineTotal = unitPrice * item.quantity;

  return (
    <div className="flex gap-4 border-b border-[#DFD8CC] py-5 last:border-b-0">
      <Link
        to={`/product/${item.product.slug}`}
        onClick={onNavigate}
        className={
          compact
            ? 'h-20 w-20 shrink-0 overflow-hidden bg-[#F1ECE4]'
            : 'h-28 w-28 shrink-0 overflow-hidden bg-[#F1ECE4] sm:h-32 sm:w-32'
        }
      >
        <ProductImage
          src={item.product.images[0]}
          alt={`${item.product.name} — ${item.selectedColor.name}`}
          className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B655E]">
              {item.product.categoryName}
            </p>
            <Link
              to={`/product/${item.product.slug}`}
              onClick={onNavigate}
              className="block font-serif text-base leading-snug text-[#141413] transition-colors hover:text-[#B89B6A] sm:text-lg"
            >
              {item.product.name}
            </Link>
            <p className="text-xs text-[#6B655E]">
              {item.selectedColor.name} · Size {item.selectedSize}
            </p>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remove ${item.product.name}`}
            className="text-[#6B655E] transition-colors hover:text-[#8C3B3B]"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center border border-[#DFD8CC]">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="px-2.5 py-1.5 text-[#141413] transition-colors hover:bg-[#F1ECE4]"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="min-w-[28px] text-center text-xs font-medium">{item.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
              className="px-2.5 py-1.5 text-[#141413] transition-colors hover:bg-[#F1ECE4]"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <div className="text-right">
            <span className="text-sm font-medium text-[#141413]">{formatPrice(lineTotal)}</span>
            {item.quantity > 1 && (
              <p className="text-[11px] text-[#6B655E]">{formatPrice(unitPrice)} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
