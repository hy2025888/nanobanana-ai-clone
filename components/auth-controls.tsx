"use client"

import { useEffect, useMemo, useState } from "react"
import type { User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase/client"
import { getSupabaseConfigOptional } from "@/lib/supabase/env"
import { Button } from "@/components/ui/button"

export function AuthControls() {
  const configured = useMemo(() => getSupabaseConfigOptional() !== null, [])
  const supabase = useMemo(() => {
    if (!configured) return null
    return createClient()
  }, [configured])
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!supabase) {
      setReady(true)
      return
    }

    let mounted = true

    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (!mounted) return
        setUser(data.user ?? null)
        setReady(true)
      })
      .catch(() => {
        if (!mounted) return
        setReady(true)
      })

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      mounted = false
      subscription.subscription.unsubscribe()
    }
  }, [supabase])

  if (!ready) return null

  if (!configured) {
    return (
      <Button variant="outline" disabled title="Supabase auth is not configured (missing env vars)">
        Sign in
      </Button>
    )
  }

  if (!user) {
    return (
      <a href="/auth/oauth?provider=google&next=/">
        <Button>Sign in with Google</Button>
      </a>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <span className="hidden sm:inline text-sm text-muted-foreground max-w-[240px] truncate">{user.email}</span>
      <form action="/auth/signout" method="post">
        <Button type="submit" variant="outline">
          Sign out
        </Button>
      </form>
    </div>
  )
}
