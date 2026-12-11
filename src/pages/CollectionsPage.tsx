import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { productService } from '@/services/productService';
import type { Collection, Product } from '@/types';

export function CollectionsPage() {
  useDocumentTitle(
    'Seasonal Collections',
    'Discover SHREE GOVIND PURCHASE curated editorial collections across leather craft, tailoring, and evening objects.',
  );

  const [collections, setCollections] = useState<Collection[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    let active = true;
    Promise.all([productService.getCollections(), productService.getProducts()]).then(
      ([cols, prods]) => {
        if (!active) return;
        setCollections(cols);
        setProducts(prods);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Breadcrumbs items={[{ label: 'Collections' }]} />

      <div className="mt-6 border-b border-[#DFD8CC] pb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
          Editorial Capsules
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413] sm:text-5xl">
          SHREE GOVIND PURCHASE Collections
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6B655E]">
          Each capsule brings together complementary textures—from vegetable-tanned leather to
          fine cashmere—designed as a cohesive wardrobe.
        </p>
      </div>

      <div className="mt-12 space-y-16">
        {collections.map((collection, idx) => {
          const pieceCount = products.filter((p) =>
            p.collectionSlugs.includes(collection.slug),
          ).length;
          const reversed = idx % 2 === 1;

          return (
            <section
              key={collection.id}
              className="grid grid-cols-1 items-center gap-8 border border-[#DFD8CC] bg-[#F1ECE4]/50 lg:grid-cols-12"
            >
              <div
                className={`aspect-[4/3] overflow-hidden bg-[#E7E0D5] lg:col-span-6 lg:aspect-[5/4] ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="space-y-5 p-8 sm:p-12 lg:col-span-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
                  {collection.eyebrow} · {pieceCount} Pieces
                </p>
                <h2 className="font-serif text-3xl font-normal text-[#141413] sm:text-4xl">
                  {collection.name}
                </h2>
                <p className="text-sm leading-relaxed text-[#6B655E] sm:text-base">
                  {collection.description}
                </p>
                <div className="pt-2">
                  <Link to={`/collections/${collection.slug}`}>
                    <Button>
                      {collection.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
