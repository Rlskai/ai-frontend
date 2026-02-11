import { PricingSection } from "@/components/pricing-section"
import { PricingFaq } from "@/components/pricing-faq"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <PricingSection />
      <PricingFaq />
    </main>
  )
}
