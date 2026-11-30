import type { CartItem, DeliveryMethod, OrderRecord, PaymentMethod, ShippingAddress } from '@/types';
import { getEffectivePrice } from '@/utils/format';
import { isSupabaseConfigured, supabase } from '@/utils/supabase';

const ORDERS_STORAGE_KEY = 'giftolux_orders_v1';

/**
 * Order repository service.
 * Persists orders to Supabase (`orders` + `order_items`) and fetches authenticated
 * clients' order history directly from Supabase, with localStorage fallback.
 */
export const orderService = {
  async createOrder(params: {
    items: CartItem[];
    shippingAddress: ShippingAddress;
    deliveryMethod: DeliveryMethod;
    paymentMethod: PaymentMethod;
    subtotal: number;
    discount: number;
    couponCode?: string;
    shippingCost: number;
    total: number;
  }): Promise<OrderRecord> {
    const orderId =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `00000000-0000-4000-8000-${Date.now().toString().padStart(12, '0').slice(-12)}`;
    const randomRef = Math.floor(100000 + Math.random() * 900000);

    const order: OrderRecord = {
      id: orderId,
      orderNumber: `GLX-${randomRef}`,
      customerEmail: params.shippingAddress.email.trim().toLowerCase(),
      shippingAddress: params.shippingAddress,
      deliveryMethod: params.deliveryMethod,
      paymentMethod: params.paymentMethod,
      items: params.items.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        sku: item.product.sku,
        quantity: item.quantity,
        unitPrice: getEffectivePrice(item.product.price, item.product.salePrice),
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor.name,
        image: item.product.images[0],
      })),
      subtotal: params.subtotal,
      discount: params.discount,
      couponCode: params.couponCode,
      shippingCost: params.shippingCost,
      total: params.total,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data: userData } = await supabase.auth.getUser();
        const { error: orderError } = await supabase.from('orders').insert({
          id: order.id,
          order_number: order.orderNumber,
          user_id: userData.user?.id ?? null,
          customer_email: order.customerEmail,
          shipping_address: order.shippingAddress,
          delivery_method: order.deliveryMethod,
          payment_method: order.paymentMethod,
          subtotal: order.subtotal,
          discount: order.discount,
          coupon_code: order.couponCode ?? null,
          shipping_cost: order.shippingCost,
          total: order.total,
          status: order.status,
        });

        if (!orderError) {
          await supabase.from('order_items').insert(
            order.items.map((item) => ({
              order_id: order.id,
              product_id: item.productId,
              name: item.name,
              sku: item.sku,
              quantity: item.quantity,
              unit_price: item.unitPrice,
              selected_size: item.selectedSize,
              selected_color: item.selectedColor,
              image: item.image,
            })),
          );
        }
      } catch {
        // Fallback silently to local order history if tables are not yet provisioned
      }
    }

    const existing = this.getLocalOrders();
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing]));
    return order;
  },

  async getOrdersForUser(userId?: string): Promise<OrderRecord[]> {
    if (isSupabaseConfigured && userId) {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*, order_items(*)')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          return data.map((row) => ({
            id: String(row.id),
            orderNumber: String(row.order_number),
            customerEmail: String(row.customer_email),
            shippingAddress: row.shipping_address as ShippingAddress,
            deliveryMethod: row.delivery_method as DeliveryMethod,
            paymentMethod: row.payment_method as PaymentMethod,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            items: Array.isArray((row as any).order_items)
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              ? (row as any).order_items.map((oi: Record<string, any>) => ({
                  productId: String(oi.product_id),
                  name: String(oi.name),
                  sku: String(oi.sku),
                  quantity: Number(oi.quantity),
                  unitPrice: Number(oi.unit_price),
                  selectedSize: String(oi.selected_size ?? ''),
                  selectedColor: String(oi.selected_color ?? ''),
                  image: String(oi.image ?? ''),
                }))
              : [],
            subtotal: Number(row.subtotal),
            discount: Number(row.discount ?? 0),
            couponCode: row.coupon_code ? String(row.coupon_code) : undefined,
            shippingCost: Number(row.shipping_cost ?? 0),
            total: Number(row.total),
            status: (row.status as OrderRecord['status']) || 'confirmed',
            createdAt: String(row.created_at),
          }));
        }
      } catch {
        // Fall back to local cache
      }
    }

    return this.getLocalOrders();
  },

  getLocalOrders(): OrderRecord[] {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  getOrders(): OrderRecord[] {
    return this.getLocalOrders();
  },
};
