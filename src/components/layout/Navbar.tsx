import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { useWishlist } from '@/context/WishlistContext';
import { MAIN_NAVIGATION } from '@/data/navigation';
import { cn } from '@/utils/format';

export function Navbar() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated, user } = useAuth();
  const { openCart, openSearch } = useUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DFD8CC] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-12">
          {/* Left: Mobile Menu Button + Primary Nav (Desktop) */}
          <div className="flex items-center gap-4 lg:flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center text-[#141413] lg:hidden"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>

            <nav aria-label="Primary Navigation" className="hidden lg:flex lg:items-center lg:gap-7">
              {MAIN_NAVIGATION.slice(0, 5).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative py-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors',
                      isActive ? 'text-[#141413]' : 'text-[#6B655E] hover:text-[#141413]',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          'absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B89B6A] transition-transform duration-300',
                          isActive ? 'scale-x-100' : 'scale-x-0',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Center: Giftolux Wordmark */}
          <Link
            to="/"
            className="flex flex-col items-center justify-center text-center"
            aria-label="Giftolux Home"
          >
            <span className="font-serif text-2xl font-medium tracking-[0.26em] text-[#141413] sm:text-[28px]">
              GIFTOLUX
            </span>
            <span className="hidden text-[8px] uppercase tracking-[0.38em] text-[#B89B6A] sm:block">
              Maison de Mode
            </span>
          </Link>

          {/* Right: Secondary Nav + Utility Icons */}
          <div className="flex items-center justify-end gap-3 sm:gap-5 lg:flex-1">
            <nav aria-label="Brand Navigation" className="hidden xl:flex xl:items-center xl:gap-6 xl:mr-2">
              {MAIN_NAVIGATION.slice(5).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'text-[11px] font-medium uppercase tracking-[0.18em] transition-colors',
                      isActive ? 'text-[#141413]' : 'text-[#6B655E] hover:text-[#141413]',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={openSearch}
              aria-label="Search catalog"
              className="flex h-9 w-9 items-center justify-center text-[#141413] transition-colors hover:text-[#B89B6A]"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.5]" />
            </button>

            <Link
              to={isAuthenticated ? '/account' : '/login'}
              aria-label={isAuthenticated ? `Account (${user?.firstName})` : 'Sign in'}
              className="relative flex h-9 w-9 items-center justify-center text-[#141413] transition-colors hover:text-[#B89B6A]"
            >
              <User className="h-[18px] w-[18px] stroke-[1.5]" />
              {isAuthenticated && (
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#B89B6A]" />
              )}
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount})`}
              className="relative flex h-9 w-9 items-center justify-center text-[#141413] transition-colors hover:text-[#B89B6A]"
            >
              <Heart className="h-[18px] w-[18px] stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B89B6A] px-1 text-[9px] font-semibold text-[#FAF8F5]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${itemCount})`}
              className="relative flex h-9 w-9 items-center justify-center text-[#141413] transition-colors hover:text-[#B89B6A]"
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#141413] px-1 text-[9px] font-semibold text-[#FAF8F5]">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-[#141413]/45 backdrop-blur-[1px] lg:hidden animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="flex h-full w-full max-w-xs flex-col justify-between bg-[#FAF8F5] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#DFD8CC] pb-4">
                <span className="font-serif text-xl tracking-[0.24em] text-[#141413]">
                  GIFTOLUX
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-8 w-8 items-center justify-center border border-[#DFD8CC] text-[#141413]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {MAIN_NAVIGATION.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'border-b border-[#DFD8CC]/50 py-3.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors',
                        isActive ? 'text-[#B89B6A]' : 'text-[#141413]',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="space-y-3 border-t border-[#DFD8CC] pt-5">
              <Link
                to={isAuthenticated ? '/account' : '/login'}
                className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#141413]"
              >
                <User className="h-4 w-4 text-[#B89B6A]" />
                <span>{isAuthenticated ? `Account (${user?.firstName})` : 'Client Sign In'}</span>
              </Link>
              <Link
                to="/wishlist"
                className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#141413]"
              >
                <Heart className="h-4 w-4 text-[#B89B6A]" />
                <span>Saved Wishlist ({wishlistCount})</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
