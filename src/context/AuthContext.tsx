import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

export interface AuthContextValue {
  user: User | null
  loading: boolean
  configured: boolean
  /** Starts the Google sign-in redirect. Resolves with an error message, or null on success. */
  signInWithGoogle: () => Promise<string | null>
  signOut: () => Promise<string | null>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    // Fires on sign-in, sign-out and automatic token refresh
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      loading,
      configured: isSupabaseConfigured,

      signInWithGoogle: async () => {
        if (!supabase) return 'not-configured'
        // Must match an entry under "Redirect URLs" in Supabase. BASE_URL includes the GitHub Pages path.
        const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}`
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo },
        })
        return error ? error.message : null
      },

      signOut: async () => {
        if (!supabase) return null
        const { error } = await supabase.auth.signOut()
        return error ? error.message : null
      },
    }),
    [session, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
