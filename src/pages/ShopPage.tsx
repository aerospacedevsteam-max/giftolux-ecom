import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useDebounce } from '@/hooks/useDebounce';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProducts } from '@/hooks/useProducts';
import { productService } from '@/services/productService';
import type { Category, Collection, SortOption } from '@/types';
import { cn } from '@/utils/format';

interface ShopPageProps {
  mode?: 'all' | 'new-arrivals' | 'best-sellers' | 'collection';
}

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: undefined, max: undefined },
  { id: 'under-250', label: 'Under £250', min: undefined, max: 250 },
  { id: '250-600', label: '£250 – £600', min: 250, max: 600 },
  { id: '600-plus', label: '£600 & Above', min: 600, max: undefined },
];

export function ShopPage({ mode = 'all' }: ShopPageProps) {
  const { slug: collectionSlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialSort = (searchParams.get('sort') as SortOption) || (mode === 'new-arrivals' ? 'newest' : mode === 'best-sellers' ? 'popular' : 'featured');

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [totalModeCount, setTotalModeCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      productService.getCategories(),
      productService.getCollections(),
      productService.getProducts({
        collection: mode === 'collection' ? collectionSlug : undefined,
        onlyNewArrivals: mode === 'new-arrivals',
        onlyBestSellers: mode === 'best-sellers',
      }),
    ]).then(([cats, cols, modeProducts]) => {
      if (!active) return;
      setCategories(cats);
      setCollections(cols);
      const counts: Record<string, number> = {};
      for (const item of modeProducts) {
        counts[item.categorySlug] = (counts[item.categorySlug] || 0) + 1;
      }
      setCategoryCounts(counts);
      setTotalModeCount(modeProducts.length);
    });
    return () => {
      active = false;
    };
  }, [mode, collectionSlug]);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  const activeCollection = useMemo(
    () => (collectionSlug ? collections.find((c) => c.slug === collectionSlug) : undefined),
    [collectionSlug, collections],
  );

  const pageMeta = useMemo(() => {
    if (mode === 'new-arrivals') {
      return {
        title: 'New Arrivals',
        eyebrow: 'Latest Atelier Releases',
        description: 'Newly unveiled calfskin silhouettes, tailored wool coats, and Como silk pieces.',
      };
    }
    if (mode === 'best-sellers') {
      return {
        title: 'Best Sellers',
        eyebrow: 'Signature Classics',
        description: 'Our most celebrated icons, trusted by discerning clients worldwide.',
      };
    }
    if (mode === 'collection' && activeCollection) {
      return {
        title: activeCollection.name,
        eyebrow: activeCollection.eyebrow,
        description: activeCollection.description,
      };
    }
    return {
      title: 'The Complete Collection',
      eyebrow: 'SHREE GOVIND PURCHASE Archive',
      description:
        'Explore handcrafted leather goods, refined tailoring, fine jewelry, and timeless objects.',
    };
  }, [mode, activeCollection]);

  useDocumentTitle(pageMeta.title, pageMeta.description);

  const debouncedSearch = useDebounce(searchTerm, 220);
  const activePriceRange = PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];

  const { products, isLoading } = useProducts({
    category: selectedCategory,
    collection: mode === 'collection' ? collectionSlug : undefined,
    search: debouncedSearch,
    minPrice: activePriceRange.min,
    maxPrice: activePriceRange.max,
    sortBy,
    onlyNewArrivals: mode === 'new-arrivals',
    onlyBestSellers: mode === 'best-sellers',
  });

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setPriceRangeId('all');
    setSearchTerm('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    selectedCategory !== 'all' || priceRangeId !== 'all' || searchTerm.trim().length > 0;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Breadcrumbs items={[{ label: pageMeta.title }]} />

      {/* Header */}
      <div className="mt-6 border-b border-[#DFD8CC] pb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
          {pageMeta.eyebrow}
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-4xl font-normal text-[#141413] sm:text-5xl">
              {pageMeta.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#6B655E]">{pageMeta.description}</p>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#6B655E]">
            {products.length} {products.length === 1 ? 'Piece' : 'Pieces'}
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-col gap-4 border-b border-[#DFD8CC] pb-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={cn(
              'border px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors',
              selectedCategory === 'all'
                ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                : 'border-[#DFD8CC] bg-transparent text-[#141413] hover:border-[#141413]',
            )}
          >
            All{totalModeCount !== null ? ` (${totalModeCount})` : ''}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={cn(
                'border px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors',
                selectedCategory === cat.slug
                  ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                  : 'border-[#DFD8CC] bg-transparent text-[#141413] hover:border-[#141413]',
              )}
            >
              {cat.name}
              {totalModeCount !== null ? ` (${categoryCounts[cat.slug] ?? 0})` : ''}
            </button>
          ))}
        </div>

        {/* Search, Price Filter & Sort */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 border border-[#DFD8CC] px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-[#141413] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
          </button>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by keyword..."
                aria-label="Filter products by keyword"
                className="w-48 border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#141413] placeholder:text-[#6B655E] focus:border-[#141413] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B655E] hover:text-[#141413]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              value={priceRangeId}
              onChange={(e) => setPriceRangeId(e.target.value)}
              aria-label="Filter by price"
              className="border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="popular">Sort: Popularity</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Mobile Collapsible Filters */}
      {mobileFiltersOpen && (
        <div className="mt-4 space-y-3 border border-[#DFD8CC] bg-[#F1ECE4]/50 p-4 lg:hidden">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by keyword..."
            className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
          />
          <div className="flex flex-wrap gap-2">
            {PRICE_RANGES.map((range) => (
              <button
                key={range.id}
                type="button"
                onClick={() => setPriceRangeId(range.id)}
                className={cn(
                  'border px-3 py-1.5 text-[11px]',
                  priceRangeId === range.id
                    ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                    : 'border-[#DFD8CC] bg-[#FAF8F5] text-[#141413]',
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Filter Clear */}
      {hasActiveFilters && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-[#6B655E]">
            Showing refined archive results
            {debouncedSearch ? ` for "${debouncedSearch}"` : ''}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-[11px] uppercase tracking-[0.16em] text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Product Grid */}
      <div className="mt-8">
        <ProductGrid
          products={products}
          isLoading={isLoading}
          onResetFilters={resetAllFilters}
        />
      </div>
    </div>
  );
}
