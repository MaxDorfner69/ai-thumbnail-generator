"use client"

import { useState } from "react"
import Image from "next/image"

const examples = [
  {
    id: 1,
    prompt: "Epic gaming moment with neon lights",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&h=360&fit=crop",
  },
  {
    id: 2,
    prompt: "Tech review with futuristic background",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=640&h=360&fit=crop",
  },
  {
    id: 3,
    prompt: "Cooking tutorial with vibrant colors",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=640&h=360&fit=crop",
  },
  {
    id: 4,
    prompt: "Travel vlog adventure scene",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=640&h=360&fit=crop",
  },
  {
    id: 5,
    prompt: "Fitness transformation dramatic pose",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=640&h=360&fit=crop",
  },
  {
    id: 6,
    prompt: "Business tips professional setting",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=640&h=360&fit=crop",
  },
]

export function ExamplesSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Thumbnails That Get Clicks
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            See what our AI can create. Each thumbnail is unique and optimized for engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {examples.map((example) => (
            <div
              key={example.id}
              className="group relative aspect-video overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
              onMouseEnter={() => setHoveredId(example.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Image
                src={example.image}
                alt={example.prompt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent transition-opacity duration-300 ${
                  hoveredId === example.id ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
                  hoveredId === example.id
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                <p className="text-sm font-medium text-foreground">
                  {'"'}{example.prompt}{'"'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
