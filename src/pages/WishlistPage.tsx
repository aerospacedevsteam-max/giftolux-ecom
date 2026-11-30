import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { WishlistCard } from '@/components/wishlist/WishlistCard';
import { useWishlist } from '@/context/WishlistContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function WishlistPage() {
  useDocumentTitle('Wishlist');
  const { items, wishlistCount, clearWishlist } = useWishlist();

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />

      <div className="mt-6 flex flex-col justify-between gap-4 border-b border-[#DFD8CC] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
            Saved Curations
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413]">
            Your Wishlist ({wishlistCount})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="text-[11px] uppercase tracking-[0.18em] text-[#6B655E] underline underline-offset-4 hover:text-[#141413]"
          >
            Clear All Saved Pieces
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="my-12 flex flex-col items-center justify-center border border-[#DFD8CC] bg-[#FAF8F5] px-6 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFD8CC] bg-[#F1ECE4]">
            <Heart className="h-6 w-6 text-[#6B655E]" />
          </div>
          <h2 className="mt-6 font-serif text-3xl text-[#141413]">Your wishlist is empty</h2>
          <p className="mt-2 max-w-md text-sm text-[#6B655E]">
            Save your favorite leather pieces, cashmere silhouettes, and keepsakes to revisit or
            move effortlessly to your bag.
          </p>
          <Link to="/shop" className="mt-8">
            <Button size="lg">Discover the Archive</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <WishlistCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
