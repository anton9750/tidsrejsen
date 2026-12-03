import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client for login. The anon key is public by design; access is controlled by Row Level Security
 * in the database. Never put the service_role key in this app.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!, {
      auth: {
        // PKCE is the recommended flow for browser apps: the code is exchanged for a session after redirect
        flowType: 'pkce',
        detectSessionInUrl: true,
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;
