import { isSupabaseConfigured, supabase } from '@/utils/supabase';

const INQUIRIES_STORAGE_KEY = 'giftolux_support_inquiries_v1';

export interface SupportInquiryPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Customer support inquiry logger.
 * Persists inquiries to Supabase `support_inquiries` (linking user_id if signed in),
 * with localStorage fallback.
 */
export const supportService = {
  async submitInquiry(payload: SupportInquiryPayload): Promise<void> {
    const record = {
      id: `inq_${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      subject: payload.subject,
      message: payload.message.trim(),
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data: userData } = await supabase.auth.getUser();
        await supabase.from('support_inquiries').insert({
          user_id: userData.user?.id ?? null,
          name: record.name,
          email: record.email,
          subject: record.subject,
          message: record.message,
        });
      } catch {
        // Fallback to local log if table is not yet provisioned
      }
    }

    try {
      const existing = JSON.parse(localStorage.getItem(INQUIRIES_STORAGE_KEY) || '[]');
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage errors
    }
  },
};
