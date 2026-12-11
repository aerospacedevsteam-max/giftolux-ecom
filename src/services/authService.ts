import type { Session, User } from '@supabase/supabase-js';
import { COMPANY_DETAILS } from '@/data/company';
import type { AuthSession, CustomerProfile } from '@/types';
import { isSupabaseConfigured, supabase } from '@/utils/supabase';

const SESSION_STORAGE_KEY = 'sgp_auth_session_v1';

function getAuthRedirectUrl(path: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : COMPANY_DETAILS.website;
  return `${origin}${path}`;
}

function mapSupabaseSession(user: User, session: Session | null): AuthSession {
  const meta = (user.user_metadata || {}) as Record<string, string | undefined>;
  const profile: CustomerProfile = {
    id: user.id,
    firstName: meta.first_name || user.email?.split('@')[0] || 'Client',
    lastName: meta.last_name || '',
    email: user.email || '',
    createdAt: user.created_at,
  };

  return {
    user: profile,
    accessToken: session?.access_token || '',
    expiresAt: session?.expires_at
      ? new Date(session.expires_at * 1000).toISOString()
      : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  };
}

/**
 * Authentication service powered by Supabase Auth (`@/utils/supabase`),
 * with local session caching for instant initial render.
 */
export const authService = {
  getSession(): AuthSession | null {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as AuthSession;
    } catch {
      return null;
    }
  },

  async restoreSession(): Promise<AuthSession | null> {
    if (!isSupabaseConfigured) return this.getSession();

    try {
      const { data, error } = await supabase.auth.getSession();
      if (error || !data.session) {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }
      const mapped = mapSupabaseSession(data.session.user, data.session);
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(mapped));
      return mapped;
    } catch {
      return this.getSession();
    }
  },

  async signIn(email: string, password: string): Promise<AuthSession> {
    const normalizedEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

      if (error) {
        throw new Error(error.message);
      }
      if (!data.user || !data.session) {
        throw new Error('Unable to establish session.');
      }

      const mapped = mapSupabaseSession(data.user, data.session);
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(mapped));
      return mapped;
    }

    throw new Error('Authentication service is not configured.');
  },

  async signUp(payload: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }): Promise<{ session: AuthSession | null; requiresEmailConfirmation: boolean }> {
    const normalizedEmail = payload.email.trim().toLowerCase();

    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password: payload.password,
        options: {
          emailRedirectTo: getAuthRedirectUrl('/account'),
          data: {
            first_name: payload.firstName.trim(),
            last_name: payload.lastName.trim(),
          },
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (data.user && data.session) {
        const mapped = mapSupabaseSession(data.user, data.session);
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(mapped));
        return { session: mapped, requiresEmailConfirmation: false };
      }

      return { session: null, requiresEmailConfirmation: true };
    }

    throw new Error('Authentication service is not configured.');
  },

  async signOut(): Promise<void> {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(SESSION_STORAGE_KEY);
  },

  async requestPasswordReset(email: string): Promise<{ message: string }> {
    const normalized = email.trim().toLowerCase();
    if (isSupabaseConfigured) {
      const { error } = await supabase.auth.resetPasswordForEmail(normalized, {
        redirectTo: getAuthRedirectUrl('/login'),
      });
      if (error) {
        throw new Error(error.message);
      }
    }

    return {
      message: `If an account exists for ${normalized}, password reset instructions have been dispatched.`,
    };
  },
};
