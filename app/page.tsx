import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ExamplesSection } from "@/components/examples-section"
import { FeaturesSection } from "@/components/features-section"
import { PricingSection } from "@/components/pricing-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <section id="examples">
        <ExamplesSection />
      </section>
      <section id="features">
        <FeaturesSection />
      </section>
      <section id="pricing">
        <PricingSection />
      </section>
      <Footer />
    </main>
  )
}
