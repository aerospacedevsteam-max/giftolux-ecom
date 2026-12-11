import { CheckCircle2, CreditCard, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { COMPANY_DETAILS } from '@/data/company';
import { DELIVERY_OPTIONS, FREE_SHIPPING_THRESHOLD } from '@/data/content';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { orderService } from '@/services/orderService';
import { profileService } from '@/services/profileService';
import type { DeliveryMethod, OrderRecord, PaymentMethod, ShippingAddress } from '@/types';
import { cn, formatPrice, getEffectivePrice } from '@/utils/format';
import { type ShippingValidationErrors, validateShippingAddress } from '@/utils/validation';

export function CheckoutPage() {
  useDocumentTitle('Checkout');
  const { user } = useAuth();
  const { items, subtotal, discountAmount, appliedCoupon, clearCart } = useCart();
  const { showToast } = useToast();

  const [address, setAddress] = useState<ShippingAddress>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United Kingdom',
  });

  const [errors, setErrors] = useState<ShippingValidationErrors>({});
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('842');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    profileService.getProfile(user.id).then((prof) => {
      if (!active || !prof) return;
      setAddress((prev) => ({
        ...prev,
        ...(prof.defaultShippingAddress || {}),
        firstName: prof.defaultShippingAddress?.firstName || prof.firstName || prev.firstName,
        lastName: prof.defaultShippingAddress?.lastName || prof.lastName || prev.lastName,
        email: prof.email || prev.email,
        phone: prof.defaultShippingAddress?.phone || prof.phone || prev.phone,
      }));
    });
    return () => {
      active = false;
    };
  }, [user?.id]);

  const selectedDelivery =
    DELIVERY_OPTIONS.find((opt) => opt.id === deliveryMethod) ?? DELIVERY_OPTIONS[0];
  const shippingCost =
    selectedDelivery.freeOverThreshold && subtotal - discountAmount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : selectedDelivery.price;
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleFieldChange = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateShippingAddress(address);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please review the highlighted shipping details.', 'error');
      return;
    }

    if (paymentMethod === 'card' && (!cardNumber.trim() || !cardExpiry.trim() || !cardCvc.trim())) {
      showToast('Please complete the payment card details.', 'error');
      return;
    }

    setSubmitting(true);
    const order = await orderService.createOrder({
      items,
      shippingAddress: address,
      deliveryMethod,
      paymentMethod,
      subtotal,
      discount: discountAmount,
      couponCode: appliedCoupon?.code,
      shippingCost,
      total,
    });
    if (user?.id) {
      void profileService.upsertProfile(user.id, {
        firstName: address.firstName,
        lastName: address.lastName,
        email: address.email,
        phone: address.phone,
        defaultShippingAddress: address,
      });
    }
    setSubmitting(false);
    setConfirmedOrder(order);
    clearCart();
    showToast(`Order ${order.orderNumber} confirmed`);
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
        <div className="border border-[#DFD8CC] bg-[#FAF8F5] p-8 sm:p-12">
          <div className="flex items-center gap-3 text-[#3A5A40]">
            <CheckCircle2 className="h-6 w-6 text-[#B89B6A]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em]">
              Acquisition Confirmed
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-normal text-[#141413]">
            Thank You, {confirmedOrder.shippingAddress.firstName}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6B655E]">
            Your order <strong className="text-[#141413]">{confirmedOrder.orderNumber}</strong> has
            been received by {COMPANY_DETAILS.brandName}. A confirmation summary has been prepared for{' '}
            <span className="text-[#141413]">{confirmedOrder.customerEmail}</span>. For order
            assistance, contact{' '}
            <a
              href={`mailto:${COMPANY_DETAILS.contactEmail}`}
              className="text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
            >
              {COMPANY_DETAILS.contactEmail}
            </a>
            .
          </p>

          <div className="mt-8 space-y-4 border-y border-[#DFD8CC] py-6">
            {confirmedOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.selectedSize}-${item.selectedColor}`}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-11 bg-[#F1ECE4] object-cover"
                  />
                  <div>
                    <p className="font-serif text-base text-[#141413]">{item.name}</p>
                    <p className="text-xs text-[#6B655E]">
                      {item.selectedColor} · {item.selectedSize} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium text-[#141413]">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between text-[#6B655E]">
              <span>Subtotal</span>
              <span>{formatPrice(confirmedOrder.subtotal)}</span>
            </div>
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-[#3A5A40]">
                <span>Privilege ({confirmedOrder.couponCode})</span>
                <span>-{formatPrice(confirmedOrder.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6B655E]">
              <span>Courier Delivery</span>
              <span>
                {confirmedOrder.shippingCost === 0
                  ? 'Complimentary'
                  : formatPrice(confirmedOrder.shippingCost)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#DFD8CC] pt-3 text-base font-medium text-[#141413]">
              <span>Total Paid (Mock Preview)</span>
              <span className="font-serif text-2xl">{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop">
              <Button>Continue Exploring</Button>
            </Link>
            <Link to="/account">
              <Button variant="outline">View Order History</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#141413]">Your bag is empty</h1>
        <p className="mt-2 text-sm text-[#6B655E]">
          Select one or more pieces from our collection before proceeding to checkout.
        </p>
        <Link to="/shop" className="mt-6 inline-block">
          <Button>Explore Collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Breadcrumbs items={[{ label: 'Shopping Bag', to: '/cart' }, { label: 'Checkout' }]} />

      <div className="mt-6 border-b border-[#DFD8CC] pb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
          Private Client Checkout
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#141413]">Checkout</h1>
      </div>

      <form onSubmit={handlePlaceOrder} noValidate className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Forms */}
        <div className="space-y-10 lg:col-span-7">
          {/* 1. Customer & Shipping Address */}
          <section className="space-y-5">
            <h2 className="font-serif text-2xl text-[#141413]">1. Client &amp; Shipping Details</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField
                label="First Name"
                value={address.firstName}
                onChange={(v) => handleFieldChange('firstName', v)}
                error={errors.firstName}
                required
              />
              <InputField
                label="Last Name"
                value={address.lastName}
                onChange={(v) => handleFieldChange('lastName', v)}
                error={errors.lastName}
                required
              />
              <InputField
                label="Email Address"
                type="email"
                value={address.email}
                onChange={(v) => handleFieldChange('email', v)}
                error={errors.email}
                required
              />
              <InputField
                label="Phone Number"
                type="tel"
                value={address.phone}
                onChange={(v) => handleFieldChange('phone', v)}
                error={errors.phone}
                required
              />
            </div>

            <InputField
              label="Street Address"
              value={address.addressLine1}
              onChange={(v) => handleFieldChange('addressLine1', v)}
              error={errors.addressLine1}
              required
            />
            <InputField
              label="Apartment, Suite, or Floor (Optional)"
              value={address.addressLine2 || ''}
              onChange={(v) => handleFieldChange('addressLine2', v)}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <InputField
                label="City"
                value={address.city}
                onChange={(v) => handleFieldChange('city', v)}
                error={errors.city}
                required
              />
              <InputField
                label="State / Province"
                value={address.state}
                onChange={(v) => handleFieldChange('state', v)}
                error={errors.state}
                required
              />
              <InputField
                label="Postal Code"
                value={address.postalCode}
                onChange={(v) => handleFieldChange('postalCode', v)}
                error={errors.postalCode}
                required
              />
            </div>

            <InputField
              label="Country"
              value={address.country}
              onChange={(v) => handleFieldChange('country', v)}
              error={errors.country}
              required
            />
          </section>

          {/* 2. Delivery Method */}
          <section className="space-y-4 border-t border-[#DFD8CC] pt-8">
            <h2 className="font-serif text-2xl text-[#141413]">2. Courier &amp; Presentation</h2>
            <div className="space-y-3">
              {DELIVERY_OPTIONS.map((option) => {
                const isFree =
                  option.freeOverThreshold &&
                  subtotal - discountAmount >= FREE_SHIPPING_THRESHOLD;
                const active = deliveryMethod === option.id;

                return (
                  <label
                    key={option.id}
                    className={cn(
                      'flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors',
                      active
                        ? 'border-[#141413] bg-[#F1ECE4]/70'
                        : 'border-[#DFD8CC] bg-[#FAF8F5] hover:border-[#141413]/50',
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={active}
                        onChange={() => setDeliveryMethod(option.id)}
                        className="mt-1 accent-[#141413]"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#141413]">
                          {option.name}{' '}
                          <span className="font-normal text-[#6B655E]">({option.eta})</span>
                        </p>
                        <p className="mt-0.5 text-xs text-[#6B655E]">{option.description}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#141413]">
                      {isFree ? 'Complimentary' : formatPrice(option.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* 3. Payment Method UI */}
          <section className="space-y-4 border-t border-[#DFD8CC] pt-8">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#141413]">3. Payment Selection</h2>
              <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#6B655E]">
                <Lock className="h-3 w-3 text-[#B89B6A]" />
                Encrypted UI Preview
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={cn(
                  'flex items-center justify-center gap-2 border px-4 py-3 text-xs uppercase tracking-[0.14em]',
                  paymentMethod === 'card'
                    ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                    : 'border-[#DFD8CC] text-[#141413]',
                )}
              >
                <CreditCard className="h-4 w-4" />
                <span>Card</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('apple_pay')}
                className={cn(
                  'flex items-center justify-center gap-2 border px-4 py-3 text-xs uppercase tracking-[0.14em]',
                  paymentMethod === 'apple_pay'
                    ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                    : 'border-[#DFD8CC] text-[#141413]',
                )}
              >
                <Smartphone className="h-4 w-4" />
                <span>Apple Pay</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('klarna')}
                className={cn(
                  'flex items-center justify-center gap-2 border px-4 py-3 text-xs uppercase tracking-[0.14em]',
                  paymentMethod === 'klarna'
                    ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                    : 'border-[#DFD8CC] text-[#141413]',
                )}
              >
                <span>Pay in 4</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4 border border-[#DFD8CC] bg-[#F1ECE4]/40 p-5">
                <InputField
                  label="Card Number (Demo Input)"
                  value={cardNumber}
                  onChange={setCardNumber}
                />
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Expiration (MM/YY)"
                    value={cardExpiry}
                    onChange={setCardExpiry}
                  />
                  <InputField label="Security Code" value={cardCvc} onChange={setCardCvc} />
                </div>
                <p className="text-[11px] text-[#6B655E]">
                  Frontend preview only — no real payment is processed or transmitted.
                </p>
              </div>
            )}

            {paymentMethod !== 'card' && (
              <div className="border border-[#DFD8CC] bg-[#F1ECE4]/40 p-5 text-xs text-[#6B655E]">
                You selected{' '}
                <strong className="text-[#141413]">
                  {paymentMethod === 'apple_pay' ? 'Apple Pay' : '4 Interest-Free Installments'}
                </strong>
                . Click Place Order to complete this frontend preview checkout.
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 border border-[#DFD8CC] bg-[#F1ECE4]/55 p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-[#141413]">Order Summary</h2>

            <div className="mt-5 max-h-[340px] divide-y divide-[#DFD8CC] overflow-y-auto pr-1">
              {items.map((item) => {
                const unitPrice = getEffectivePrice(item.product.price, item.product.salePrice);
                return (
                  <div key={item.id} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="h-16 w-12 bg-[#E7E0D5] object-cover"
                      />
                      <div>
                        <p className="font-serif text-base text-[#141413]">{item.product.name}</p>
                        <p className="text-xs text-[#6B655E]">
                          {item.selectedColor.name} · {item.selectedSize} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#141413]">
                      {formatPrice(unitPrice * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[#DFD8CC] pt-5 text-sm">
              <div className="flex justify-between text-[#6B655E]">
                <span>Subtotal</span>
                <span className="text-[#141413]">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#3A5A40]">
                  <span>Privilege ({appliedCoupon?.code})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B655E]">
                <span>{selectedDelivery.name}</span>
                <span className="text-[#141413]">
                  {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#DFD8CC] pt-4 text-base font-medium text-[#141413]">
                <span>Total</span>
                <span className="font-serif text-2xl">{formatPrice(total)}</span>
              </div>
            </div>

            <Button type="submit" fullWidth size="lg" isLoading={submitting} className="mt-6">
              Place Order
            </Button>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#6B655E]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#B89B6A]" />
              <span>Complimentary 30-day returns &amp; authenticity guarantee</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  error,
  type = 'text',
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
        {label} {required && <span className="text-[#8C3B3B]">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'w-full border bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:outline-none',
          error ? 'border-[#8C3B3B]' : 'border-[#DFD8CC] focus:border-[#141413]',
        )}
      />
      {error && <p className="text-[11px] text-[#8C3B3B]">{error}</p>}
    </div>
  );
}
