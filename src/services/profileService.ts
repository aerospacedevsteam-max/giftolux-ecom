import type { CustomerProfile, ShippingAddress } from '@/types';
import { isSupabaseConfigured, supabase } from '@/utils/supabase';

export interface ExtendedCustomerProfile extends CustomerProfile {
  defaultShippingAddress?: ShippingAddress;
}

/**
 * Customer profile service backed by Supabase `customer_profiles`.
 */
export const profileService = {
  async getProfile(userId: string): Promise<ExtendedCustomerProfile | null> {
    if (!isSupabaseConfigured) return null;
    try {
      const { data, error } = await supabase
        .from('customer_profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error || !data) return null;

      return {
        id: String(data.id),
        firstName: String(data.first_name ?? ''),
        lastName: String(data.last_name ?? ''),
        email: String(data.email ?? ''),
        phone: data.phone ? String(data.phone) : undefined,
        defaultShippingAddress: (data.default_shipping_address as ShippingAddress | null) ?? undefined,
        createdAt: String(data.created_at),
      };
    } catch {
      return null;
    }
  },

  async upsertProfile(
    userId: string,
    updates: {
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
      defaultShippingAddress?: ShippingAddress;
    },
  ): Promise<void> {
    if (!isSupabaseConfigured) return;
    const { error } = await supabase.from('customer_profiles').upsert({
      id: userId,
      first_name: updates.firstName.trim(),
      last_name: updates.lastName.trim(),
      email: updates.email.trim().toLowerCase(),
      phone: updates.phone?.trim() || null,
      default_shipping_address: updates.defaultShippingAddress ?? null,
      updated_at: new Date().toISOString(),
    });
    if (error) {
      throw new Error(error.message);
    }
  },
};
