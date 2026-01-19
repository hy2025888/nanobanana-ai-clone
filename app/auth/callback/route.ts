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
  const code = url.searchParams.get("code")
  const next = safeNextPath(url.searchParams.get("next"))

  if (!code) {
    const errUrl = new URL("/auth/error", url.origin)
    errUrl.searchParams.set("error", "Missing OAuth code")
    return NextResponse.redirect(errUrl, { status: 303 })
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.exchangeCodeForSession(code)

  if (error) {
    const errUrl = new URL("/auth/error", url.origin)
    errUrl.searchParams.set("error", error.message)
    return NextResponse.redirect(errUrl, { status: 303 })
  }

  return NextResponse.redirect(new URL(next, url.origin), { status: 303 })
}

