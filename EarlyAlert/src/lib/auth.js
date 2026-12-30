import { useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from './supabase.js'

export function useAuthSession() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(Boolean(isSupabaseConfigured && supabase))

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return undefined
    }

    let active = true

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return
        setSession(data?.session ?? null)
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        setSession(null)
        setLoading(false)
      })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (!active) return
        setSession(nextSession ?? null)
        setLoading(false)
      },
    )

    return () => {
      active = false
      listener?.subscription?.unsubscribe()
    }
  }, [])

  return { session, user: session?.user ?? null, loading }
}
