"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Upload, Zap, Users, Sparkles, ImageIcon, Layers } from "lucide-react"
import { ImageUploader } from "@/components/image-uploader"
import { AuthControls } from "@/components/auth-controls"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🍌</span>
            <h1 className="text-2xl font-bold text-balance">Nano Banana</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#editor" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Editor
            </a>
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#showcase" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Showcase
            </a>
            <a href="#reviews" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Reviews
            </a>
            <a href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </a>
          </nav>
          <AuthControls />
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-sm mb-4">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-pretty">The AI model that outperforms the competition</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
            Transform any image with <span className="text-yellow-500">simple text prompts</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
            Nano Banana's advanced AI delivers consistent character editing and scene preservation. Experience the
            future of AI image editing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="text-base">
              <Zap className="w-5 h-5 mr-2" />
              Start Editing
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              View Examples
            </Button>
          </div>
        </div>
      </section>

      {/* Image Editor Section */}
      <section id="editor" className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-balance">Try The AI Editor</h3>
            <p className="text-lg text-muted-foreground text-balance">
              Experience the power of natural language image editing. Transform any photo with simple text commands.
            </p>
          </div>
          <ImageUploader />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center space-y-4 mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-balance">Core Features</h3>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Why Choose Nano Banana? The most advanced AI image editor revolutionizing photo editing with natural
            language understanding.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-yellow-500/50 transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="container mx-auto px-4 py-20">
        <div className="text-center space-y-4 mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-balance">Lightning-Fast AI Creations</h3>
          <p className="text-lg text-muted-foreground text-balance">See what Nano Banana generates in milliseconds</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden group hover:border-yellow-500/50 transition-colors">
              <div className="aspect-video bg-gradient-to-br from-muted to-accent relative overflow-hidden">
                <img
                  src={`/.jpg?height=400&width=600&query=${item.query}`}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-background/90 backdrop-blur text-sm font-medium flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  {item.speed}
                </div>
              </div>
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Experience Nano Banana yourself
          </Button>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="container mx-auto px-4 py-20">
        <div className="text-center space-y-4 mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-balance">What creators are saying</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <Card key={index} className="border-border/50">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">{review.content}</p>
                <div className="pt-4 border-t border-border/50">
                  <p className="font-semibold">{review.author}</p>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-balance">Frequently Asked Questions</h3>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border/50 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold text-balance">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍌</span>
              <span className="font-semibold">Nano Banana</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 Nano Banana. Transform images with AI.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

const features = [
  {
    icon: <Sparkles className="w-6 h-6 text-yellow-500" />,
    title: "Natural Language Editing",
    description:
      "Edit images using simple text prompts. Nano Banana AI understands complex instructions like GPT for images.",
  },
  {
    icon: <Users className="w-6 h-6 text-yellow-500" />,
    title: "Character Consistency",
    description:
      "Maintain perfect character details across edits. This model excels at preserving faces and identities.",
  },
  {
    icon: <Layers className="w-6 h-6 text-yellow-500" />,
    title: "Scene Preservation",
    description: "Seamlessly blend edits with original backgrounds. Superior scene fusion for natural results.",
  },
  {
    icon: <Zap className="w-6 h-6 text-yellow-500" />,
    title: "One-Shot Editing",
    description:
      "Perfect results in a single attempt. Nano Banana solves one-shot image editing challenges effortlessly.",
  },
  {
    icon: <ImageIcon className="w-6 h-6 text-yellow-500" />,
    title: "Multi-Image Context",
    description: "Process multiple images simultaneously. Support for advanced multi-image editing workflows.",
  },
  {
    icon: <Upload className="w-6 h-6 text-yellow-500" />,
    title: "AI UGC Creation",
    description: "Create consistent AI influencers and UGC content. Perfect for social media and marketing campaigns.",
  },
]

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
    speed: "0.8s",
    query: "snowy mountain landscape",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
    speed: "0.5s",
    query: "beautiful garden flowers",
  },
  {
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
    speed: "0.7s",
    query: "tropical beach sunset",
  },
  {
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
    speed: "0.9s",
    query: "northern lights aurora",
  },
]

const reviews = [
  {
    author: "Sarah Chen",
    role: "Digital Creator",
    content:
      "This editor completely changed my workflow. The character consistency is incredible - miles ahead of the competition!",
  },
  {
    author: "Marcus Johnson",
    role: "UGC Specialist",
    content:
      "Creating consistent AI influencers has never been easier. It maintains perfect face details across edits!",
  },
  {
    author: "Emma Rodriguez",
    role: "Professional Editor",
    content: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!",
  },
]

const faqs = [
  {
    question: "What is Nano Banana?",
    answer:
      "It's a revolutionary AI image editing model that transforms photos using natural language prompts. This is currently the most powerful image editing model available, with exceptional consistency for character editing and scene preservation.",
  },
  {
    question: "How does it work?",
    answer:
      'Simply upload an image and describe your desired edits in natural language. The AI understands complex instructions like "place the subject in a snowy mountain" or "enhance the lighting". It processes your text prompt and generates perfectly edited images.',
  },
  {
    question: "What makes it better than other tools?",
    answer:
      "This model excels in character consistency, scene blending, and one-shot editing. Users report superior performance in preserving facial features and seamlessly integrating edits with backgrounds. It also supports multi-image context, making it ideal for creating consistent AI content.",
  },
  {
    question: "Can I use it for commercial projects?",
    answer:
      "Yes! It's perfect for creating AI UGC content, social media campaigns, and marketing materials. Many users leverage it for creating consistent AI influencers and product photography. The high-quality outputs are suitable for professional use.",
  },
  {
    question: "What types of edits can it handle?",
    answer:
      "The editor handles complex edits including face completion, background changes, object placement, style transfers, and character modifications. It excels at understanding contextual instructions while maintaining photorealistic quality.",
  },
]
