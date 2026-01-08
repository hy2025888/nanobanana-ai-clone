"use client"

import type React from "react"

import { useCallback, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles, X } from "lucide-react"

export function ImageUploader() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [outputImages, setOutputImages] = useState<string[]>([])
  const [activeOutputIndex, setActiveOutputIndex] = useState(0)
  const [prompt, setPrompt] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string)
        setOutputImages([])
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string)
        setOutputImages([])
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleGenerate = async () => {
    if (!selectedImage || !prompt.trim()) return

    setIsGenerating(true)
    setError(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          imageDataUrl: selectedImage,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as { images?: string[]; error?: string }
      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`)
      }

      const images = Array.isArray(data.images) ? data.images : []
      if (images.length === 0) {
        throw new Error("No images returned")
      }

      setOutputImages(images)
      setActiveOutputIndex(0)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error")
    } finally {
      setIsGenerating(false)
    }
  }

  const clearImage = () => {
    setSelectedImage(null)
    setOutputImages([])
    setActiveOutputIndex(0)
    setError(null)
  }

  return (
    <Card className="border-border/50">
      <CardContent className="p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload Area */}
          <div className="space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              <Upload className="w-5 h-5 text-yellow-500" />
              Upload Image
            </h4>
            <div
              className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging ? "border-yellow-500 bg-yellow-500/5" : "border-border hover:border-yellow-500/50"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {selectedImage ? (
                <div className="relative">
                  <img
                    src={selectedImage || "/placeholder.svg"}
                    alt="Selected"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button size="icon" variant="destructive" className="absolute top-2 right-2" onClick={clearImage}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-yellow-500/10 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Drag & drop your image here</p>
                    <p className="text-xs text-muted-foreground mb-4">or click to browse (Max 10MB)</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="file-upload"
                      ref={fileInputRef}
                    />
                    <Button variant="outline" type="button" onClick={() => fileInputRef.current?.click()}>
                      Add Image
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Prompt Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Main Prompt</label>
              <Textarea
                placeholder="Write your prompt... e.g., 'Change the background to a beach sunset' or 'Make it look like a studio photo'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-24 resize-none"
              />
            </div>

            <Button
              size="lg"
              className="w-full"
              disabled={!selectedImage || !prompt.trim() || isGenerating}
              onClick={handleGenerate}
            >
              <span
                className="flex items-center justify-center gap-2"
                // Force React to fully switch branches to avoid rare hydration insertBefore errors.
                key={isGenerating ? "generating" : "idle"}
              >
                {isGenerating ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Now</span>
                  </>
                )}
              </span>
            </Button>

            {error ? <p className="text-sm text-destructive">{error}</p> : null}
          </div>

          {/* Output Area */}
          <div className="space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              Output Gallery
            </h4>
            <div
              className={`border-2 border-dashed border-border rounded-lg h-[400px] relative overflow-hidden ${
                isGenerating || outputImages.length === 0 ? "p-8 flex items-center justify-center" : "p-0"
              }`}
            >
              {isGenerating ? (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto">
                    <div className="animate-spin text-5xl">🍌</div>
                  </div>
                  <p className="text-sm text-muted-foreground">Creating your masterpiece...</p>
                </div>
              ) : outputImages.length > 0 ? (
                <>
                  <img
                    key={`${activeOutputIndex}-${outputImages[activeOutputIndex]?.slice(0, 32) ?? ""}`}
                    src={outputImages[activeOutputIndex]}
                    alt={`Generated ${activeOutputIndex + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {outputImages.length > 1 ? (
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-background/70 backdrop-blur-sm">
                      <div className="flex gap-2 overflow-x-auto">
                        {outputImages.map((src, idx) => (
                          <button
                            key={`${idx}-${src.slice(0, 32)}`}
                            type="button"
                            onClick={() => setActiveOutputIndex(idx)}
                            className={`shrink-0 rounded-md border ${
                              idx === activeOutputIndex ? "border-yellow-500" : "border-border/60"
                            }`}
                          >
                            <img
                              src={src}
                              alt={`Thumbnail ${idx + 1}`}
                              className="h-16 w-16 object-cover rounded-md"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </>
              ) : (
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium">Ready for instant generation</p>
                  <p className="text-xs text-muted-foreground">Upload an image and enter your prompt</p>
                </div>
              )}
            </div>
            <p className="text-xs text-center text-muted-foreground">
              Your ultra-fast AI creations appear here instantly
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
