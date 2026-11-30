import { Outlet } from 'react-router-dom';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { ToastContainer } from '@/components/common/ToastContainer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { SearchModal } from '@/components/layout/SearchModal';
import { QuickViewModal } from '@/components/products/QuickViewModal';

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#141413]">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
      <QuickViewModal />
      <ToastContainer />
    </div>
  );
}
