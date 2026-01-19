import Link from "next/link"

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <main className="container mx-auto px-4 py-16 max-w-xl">
      <h1 className="text-2xl font-bold">Authentication Error</h1>
      <p className="mt-4 text-muted-foreground break-words">{error ?? "Unknown error"}</p>
      <div className="mt-8">
        <Link className="underline" href="/">
          Back to home
        </Link>
      </div>
    </main>
  )
}

