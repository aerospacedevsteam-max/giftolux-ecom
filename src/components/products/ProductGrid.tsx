import { ProductGridSkeleton } from '@/components/common/ProductSkeleton';
import { ProductCard } from '@/components/products/ProductCard';
import type { Product } from '@/types';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  onResetFilters?: () => void;
}

export function ProductGrid({
  products,
  isLoading = false,
  emptyTitle = 'No pieces match your current selection',
  emptyDescription = 'Try adjusting your category, price range, or search terms to explore our full archive.',
  onResetFilters,
}: ProductGridProps) {
  if (isLoading) {
    return <ProductGridSkeleton count={8} />;
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-[#DFD8CC] bg-[#FAF8F5] px-6 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89B6A]">Archive Search</p>
        <h3 className="mt-2 font-serif text-2xl text-[#141413]">{emptyTitle}</h3>
        <p className="mt-2 max-w-md text-sm text-[#6B655E]">{emptyDescription}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 border border-[#141413] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF8F5]"
          >
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
