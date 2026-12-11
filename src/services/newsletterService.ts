import { isSupabaseConfigured, supabase } from '@/utils/supabase';

const NEWSLETTER_STORAGE_KEY = 'sgp_newsletter_v1';

/**
 * Newsletter subscription service.
 * Inserts into Supabase `newsletter_subscribers` (handling duplicate email gracefully).
 */
export const newsletterService = {
  async subscribe(email: string): Promise<{ success: boolean; message: string }> {
    const normalized = email.trim().toLowerCase();
    let alreadyRegistered = false;

    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase
          .from('newsletter_subscribers')
          .insert({ email: normalized });

        if (error && error.code === '23505') {
          alreadyRegistered = true;
        }
      } catch {
        // Continue with local fallback if table is not yet created
      }
    }

    const existing = this.getSubscribers();
    if (alreadyRegistered || existing.includes(normalized)) {
      if (!existing.includes(normalized)) {
        localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify([...existing, normalized]));
      }
      return {
        success: true,
        message: 'You are already inscribed in the SHREE GOVIND PURCHASE Private Journal.',
      };
    }

    localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify([...existing, normalized]));
    return {
      success: true,
      message: 'Welcome to SHREE GOVIND PURCHASE. Enjoy 10% off with code SGP10.',
    };
  },

  getSubscribers(): string[] {
    try {
      const raw = localStorage.getItem(NEWSLETTER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  },
};
