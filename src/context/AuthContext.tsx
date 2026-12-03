// Importerer React hooks og context-funktionalitet
import { createContext, useEffect, useState, type ReactNode } from 'react';
// Importerer Supabase typer til session og bruger
import type { Session, User } from '@supabase/supabase-js';
// Importerer Supabase konfiguration og klient
import { isSupabaseConfigured, supabase } from '../lib/supabase';

// Interface for autentificering-context værdier
export interface AuthContextValue {
  user: User | null; // Den aktuelt loggede ind bruger eller null
  loading: boolean; // Om autentificering endnu loader
  configured: boolean; // Om Supabase er konfigureret
  /** Starter Google sign-in redirect. Returnerer fejlbesked eller null ved succes. */
  signInWithGoogle: () => Promise<string | null>;
  signOut: () => Promise<string | null>; // Logger bruger ud
}

// Opretter context med undefined som default værdi
export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Provider-komponent der wrapper appen og giver adgang til auth-context
export function AuthProvider({ children }: { children: ReactNode }) {
  // State for nuværende session
  const [session, setSession] = useState<Session | null>(null);
  // State for om vi loader - starter som true hvis Supabase er konfigureret
  const [loading, setLoading] = useState(isSupabaseConfigured);
  // State for context-værdi (erstatning for useMemo)
  const [value, setValue] = useState<AuthContextValue>({
    user: null,
    loading: isSupabaseConfigured,
    configured: isSupabaseConfigured,
    signInWithGoogle: async () => 'not-configured',
    signOut: async () => null,
  });

  // Henter session ved opstart og lytter på auth-ændringer
  useEffect(() => {
    if (!supabase) return;

    // Henter nuværende session
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    // Lytter på autentificerings-ændringer (login, logout, token refresh)
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
    });
    // Cleanup: fjerner listener når komponent unmountes
    return () => data.subscription.unsubscribe();
  }, []);

  // Funktion til Google login - afhænger kun af supabase, ikke af state
  const signInWithGoogle = async () => {
    if (!supabase) return 'not-configured';
    // Redirect URL skal matche en under "Redirect URLs" i Supabase dashboard
    const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    });
    return error ? error.message : null;
  };

  // Funktion til logout - afhænger kun af supabase, ikke af state
  const signOut = async () => {
    if (!supabase) return null;
    const { error } = await supabase.auth.signOut();
    return error ? error.message : null;
  };

  // Opdaterer context-værdi når session eller loading ændres (erstatning for useMemo)
  useEffect(() => {
    setValue({
      user: session?.user ?? null,
      loading,
      configured: isSupabaseConfigured,
      signInWithGoogle,
      signOut,
    });
  }, [session, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
