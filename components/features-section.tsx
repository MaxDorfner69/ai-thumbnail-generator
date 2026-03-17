import { Zap, Target, Palette, Clock, Layers, Sparkles } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Generate stunning thumbnails in under 10 seconds. No design skills required.",
  },
  {
    icon: Target,
    title: "Optimized for CTR",
    description:
      "AI trained on viral thumbnails to maximize your click-through rate.",
  },
  {
    icon: Palette,
    title: "Style Variety",
    description:
      "Choose from dozens of styles: gaming, tech, vlogs, tutorials, and more.",
  },
  {
    icon: Clock,
    title: "Save Hours",
    description:
      "Stop spending hours in Photoshop. Create thumbnails while you edit your video.",
  },
  {
    icon: Layers,
    title: "Multiple Variations",
    description:
      "Generate 4 unique variations per prompt. Pick your favorite or regenerate.",
  },
  {
    icon: Sparkles,
    title: "Smart Enhancements",
    description:
      "Automatic text placement, face detection, and composition optimization.",
  },
]

export function FeaturesSection() {
  return (
    <section className="px-6 py-24 bg-card/30">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Everything You Need
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Powerful features to create thumbnails that stand out in the crowd.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:bg-card/80"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
