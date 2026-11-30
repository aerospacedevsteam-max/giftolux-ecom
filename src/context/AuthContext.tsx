import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/authService';
import type { AuthSession, CustomerProfile } from '@/types';
import { isSupabaseConfigured, supabase } from '@/utils/supabase';

interface AuthContextValue {
  session: AuthSession | null;
  user: CustomerProfile | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (payload: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => Promise<{ requiresEmailConfirmation: boolean }>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<string>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => authService.getSession());

  useEffect(() => {
    authService.restoreSession().then((restored) => {
      setSession(restored);
    });

    if (!isSupabaseConfigured) return;

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!nextSession) {
        setSession(null);
      } else {
        authService.restoreSession().then((restored) => setSession(restored));
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const newSession = await authService.signIn(email, password);
    setSession(newSession);
  }, []);

  const signUp = useCallback(
    async (payload: { firstName: string; lastName: string; email: string; password: string }) => {
      const result = await authService.signUp(payload);
      if (result.session) {
        setSession(result.session);
      }
      return { requiresEmailConfirmation: result.requiresEmailConfirmation };
    },
    [],
  );

  const signOut = useCallback(async () => {
    await authService.signOut();
    setSession(null);
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    const res = await authService.requestPasswordReset(email);
    return res.message;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        isAuthenticated: Boolean(session),
        signIn,
        signUp,
        signOut,
        requestPasswordReset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
