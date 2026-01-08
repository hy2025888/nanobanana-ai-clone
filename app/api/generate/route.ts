import { NextResponse } from "next/server"

type GenerateRequestBody = {
  prompt?: string
  imageDataUrl?: string
}

type OpenRouterImage = {
  image_url?: { url?: string }
  url?: string
}

function extractImageUrls(payload: unknown): string[] {
  const data = payload as any
  const message = data?.choices?.[0]?.message

  const imagesFromImagesArray = Array.isArray(message?.images)
    ? (message.images as OpenRouterImage[])
        .map((img) => img?.image_url?.url ?? (img as any)?.url)
        .filter((u): u is string => typeof u === "string" && u.length > 0)
    : []

  if (imagesFromImagesArray.length > 0) return imagesFromImagesArray

  const content = message?.content
  if (Array.isArray(content)) {
    const imagesFromContent = content
      .map((part: any) => part?.image_url?.url)
      .filter((u: any): u is string => typeof u === "string" && u.length > 0)
    if (imagesFromContent.length > 0) return imagesFromContent
  }

  return []
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "Missing OPENROUTER_API_KEY" }, { status: 500 })
  }

  let body: GenerateRequestBody
  try {
    body = (await request.json()) as GenerateRequestBody
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const prompt = (body.prompt ?? "").trim()
  const imageDataUrl = (body.imageDataUrl ?? "").trim()

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
  }
  if (!imageDataUrl.startsWith("data:image/")) {
    return NextResponse.json({ error: "imageDataUrl must be a data:image/* URL" }, { status: 400 })
  }

  const origin = request.headers.get("origin") ?? process.env.OPENROUTER_SITE_URL ?? "http://localhost:3000"
  const title = process.env.OPENROUTER_APP_NAME ?? "Nano Banana"

  const upstreamRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": origin,
      "X-Title": title,
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash-image",
      modalities: ["image", "text"],
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: imageDataUrl } },
          ],
        },
      ],
    }),
  })

  let upstreamJson: unknown
  try {
    upstreamJson = await upstreamRes.json()
  } catch {
    return NextResponse.json({ error: "Upstream returned non-JSON response" }, { status: 502 })
  }

  if (!upstreamRes.ok) {
    const message =
      (upstreamJson as any)?.error?.message ??
      (upstreamJson as any)?.message ??
      `OpenRouter error (${upstreamRes.status})`
    return NextResponse.json({ error: message, upstream: upstreamJson }, { status: upstreamRes.status })
  }

  const images = extractImageUrls(upstreamJson)
  if (images.length === 0) {
    return NextResponse.json(
      { error: "No images returned from model", upstream: upstreamJson },
      { status: 502 },
    )
  }

  return NextResponse.json({ images })
}
