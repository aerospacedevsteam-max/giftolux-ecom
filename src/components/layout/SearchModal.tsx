import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProductImage } from '@/components/common/ProductImage';
import { useUI } from '@/context/UIContext';
import { useDebounce } from '@/hooks/useDebounce';
import { productService } from '@/services/productService';
import type { Product } from '@/types';
import { formatPrice } from '@/utils/format';

const SUGGESTED_TERMS = ['Cashmere', 'Calfskin', 'Silk Scarf', 'Watch', 'Clutch'];

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const debouncedQuery = useDebounce(query, 180);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSearchOpen, closeSearch]);

  useEffect(() => {
    let active = true;
    const fetchMatches = async () => {
      setLoading(true);
      const data = await productService.getProducts({
        search: debouncedQuery,
        sortBy: 'popular',
      });
      if (active) {
        setResults(data.slice(0, 6));
        setLoading(false);
      }
    };
    if (isSearchOpen) {
      fetchMatches();
    }
    return () => {
      active = false;
    };
  }, [debouncedQuery, isSearchOpen]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    navigate(query.trim() ? `/shop?search=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#141413]/45 backdrop-blur-[2px] animate-fade-in"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
      aria-label="Search SHREE GOVIND PURCHASE"
    >
      <div
        className="w-full border-b border-[#DFD8CC] bg-[#FAF8F5] px-4 py-6 sm:px-8 lg:px-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto max-w-5xl">
          <form onSubmit={handleSubmit} className="relative flex items-center border-b border-[#141413] pb-3">
            <Search className="h-5 w-5 text-[#6B655E]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search handbags, cashmere coats, mulberry silk, watches..."
              className="w-full bg-transparent px-4 font-serif text-xl text-[#141413] placeholder:text-[#6B655E]/70 focus:outline-none sm:text-2xl"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mr-3 text-xs uppercase tracking-widest text-[#6B655E] hover:text-[#141413]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="flex h-8 w-8 items-center justify-center text-[#141413] hover:text-[#B89B6A]"
            >
              <X className="h-5 w-5" />
            </button>
          </form>

          {/* Suggested Queries */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B655E]">
              Popular:
            </span>
            {SUGGESTED_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="border border-[#DFD8CC] px-3 py-1 text-[11px] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#F1ECE4]"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Live Results */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B655E]">
                {loading
                  ? 'Searching Archive...'
                  : query.trim()
                  ? `Showing ${results.length} matching pieces`
                  : 'Curated Highlights'}
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#141413] hover:text-[#B89B6A]"
              >
                <span>View All Results</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {results.length === 0 && !loading ? (
              <p className="py-8 text-center text-sm text-[#6B655E]">
                No creations found matching &ldquo;{query}&rdquo;. Try another keyword.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group space-y-2"
                  >
                    <div className="aspect-square overflow-hidden bg-[#F1ECE4]">
                      <ProductImage
                        src={product.images[0]}
                        alt={`${product.name} — ${product.categoryName}`}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <p className="truncate font-serif text-sm text-[#141413] group-hover:text-[#B89B6A]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#6B655E]">
                        {formatPrice(product.salePrice ?? product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
