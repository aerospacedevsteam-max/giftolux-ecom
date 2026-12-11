import { LogOut, Package, Save, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { COMPANY_DETAILS } from '@/data/company';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { orderService } from '@/services/orderService';
import { profileService } from '@/services/profileService';
import type { OrderRecord } from '@/types';
import { formatDate, formatPrice } from '@/utils/format';

export function AccountPage() {
  useDocumentTitle('Client Account');
  const { user, isAuthenticated, signOut } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [phone, setPhone] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    let active = true;

    profileService.getProfile(user.id).then((prof) => {
      if (!active || !prof) return;
      setFirstName(prof.firstName || user.firstName);
      setLastName(prof.lastName || user.lastName);
      setPhone(prof.phone || '');
    });

    setLoadingOrders(true);
    orderService.getOrdersForUser(user.id).then((list) => {
      if (active) {
        setOrders(list);
        setLoadingOrders(false);
      }
    });

    return () => {
      active = false;
    };
  }, [user?.id, user?.firstName, user?.lastName]);

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89B6A]">Private Client</p>
        <h1 className="mt-2 font-serif text-4xl text-[#141413]">Sign In Required</h1>
        <p className="mt-3 text-sm text-[#6B655E]">
          Sign in to view your SHREE GOVIND PURCHASE client profile and order history.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/login">
            <Button>Sign In</Button>
          </Link>
          <Link to="/register">
            <Button variant="outline">Create Account</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      await profileService.upsertProfile(user.id, {
        firstName,
        lastName,
        email: user.email,
        phone,
      });
      showToast('Client profile updated');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not update profile', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    showToast('Signed out of SHREE GOVIND PURCHASE', 'info');
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Breadcrumbs items={[{ label: 'Client Account' }]} />

      <div className="mt-6 flex flex-col justify-between gap-4 border-b border-[#DFD8CC] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
            Private Client Profile
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413]">
            Welcome, {firstName || user.firstName} {lastName || user.lastName}
          </h1>
        </div>
        <Button variant="outline" size="sm" onClick={handleSignOut}>
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Profile Card */}
        <div className="lg:col-span-4">
          <form
            onSubmit={handleSaveProfile}
            className="space-y-4 border border-[#DFD8CC] bg-[#F1ECE4]/50 p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD8CC] bg-[#FAF8F5]">
                <User className="h-5 w-5 text-[#B89B6A]" />
              </div>
              <div>
                <p className="font-serif text-xl text-[#141413]">
                  {firstName || user.firstName} {lastName || user.lastName}
                </p>
                <p className="text-xs text-[#6B655E]">{user.email}</p>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#DFD8CC] pt-4">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655E]">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="mt-1 w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655E]">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-1 w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655E]">
                  Telephone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 7..."
                  className="mt-1 w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#141413] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <Button type="submit" size="sm" fullWidth isLoading={savingProfile}>
                <Save className="h-3.5 w-3.5" />
                Save Profile
              </Button>
            </div>

            <div className="border-t border-[#DFD8CC] pt-4 text-xs text-[#6B655E] space-y-2">
              <p>Member since {formatDate(user.createdAt)}</p>
              <Link to="/wishlist" className="block text-[#141413] underline underline-offset-4">
                View Saved Wishlist
              </Link>
              <p className="pt-1">
                Client Concierge:{' '}
                <a
                  href={`mailto:${COMPANY_DETAILS.contactEmail}`}
                  className="text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
                >
                  {COMPANY_DETAILS.contactEmail}
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Orders Archive */}
        <div className="lg:col-span-8">
          <h2 className="font-serif text-2xl text-[#141413]">Order History</h2>
          {loadingOrders ? (
            <div className="mt-4 space-y-3">
              <div className="h-28 animate-pulse bg-[#F1ECE4]" />
              <div className="h-28 animate-pulse bg-[#F1ECE4]" />
            </div>
          ) : orders.length === 0 ? (
            <div className="mt-4 border border-[#DFD8CC] bg-[#FAF8F5] p-10 text-center">
              <Package className="mx-auto h-6 w-6 text-[#6B655E]" />
              <p className="mt-3 font-serif text-xl text-[#141413]">No orders recorded yet</p>
              <p className="mt-1 text-xs text-[#6B655E]">
                Completed checkout acquisitions will appear here for your reference.
              </p>
              <Link to="/shop" className="mt-5 inline-block">
                <Button size="sm">Explore Collection</Button>
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-[#DFD8CC] bg-[#FAF8F5] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD8CC] pb-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#141413]">
                        Order {order.orderNumber}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B655E]">
                        {formatDate(order.createdAt)} · {order.items.length} item(s)
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block border border-[#3A5A40]/30 bg-[#3A5A40]/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#3A5A40]">
                        {order.status}
                      </span>
                      <p className="mt-1 font-serif text-lg text-[#141413]">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {order.items.map((item) => (
                      <div key={`${order.id}-${item.sku}`} className="flex items-center gap-2.5 text-xs">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-9 bg-[#F1ECE4] object-cover"
                        />
                        <div>
                          <p className="text-[#141413]">{item.name}</p>
                          <p className="text-[#6B655E]">Qty {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
