import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

function safeNextPath(next: string | null): string {
  if (!next) return "/"
  if (!next.startsWith("/")) return "/"
  if (next.startsWith("//")) return "/"
  return next
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const provider = (url.searchParams.get("provider") ?? "google") as any
  const next = safeNextPath(url.searchParams.get("next"))

  const supabase = await createClient()

  const redirectTo = new URL("/auth/callback", url.origin)
  redirectTo.searchParams.set("next", next)

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: redirectTo.toString(),
      queryParams: {
        // Friendly default for Google: shows account chooser when multiple accounts exist.
        prompt: "select_account",
      },
    },
  })

  if (error || !data?.url) {
    const message = error?.message ?? "Failed to start OAuth sign-in"
    const errUrl = new URL("/auth/error", url.origin)
    errUrl.searchParams.set("error", message)
    return NextResponse.redirect(errUrl, { status: 303 })
  }

  return NextResponse.redirect(data.url, { status: 303 })
}

