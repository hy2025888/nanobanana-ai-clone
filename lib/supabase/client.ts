"use client"

import { createBrowserClient } from "@supabase/ssr"
import { getSupabaseConfigOptional } from "./env"

export function createClientOptional() {
  const config = getSupabaseConfigOptional()
  if (!config) return null
  return createBrowserClient(config.url, config.anonKey)
}

export function createClient() {
  const client = createClientOptional()
  if (!client) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or publishable key) in .env.local.",
    )
  }
  return client
}
