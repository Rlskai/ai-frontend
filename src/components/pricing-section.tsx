"use client"

import { useState } from "react"
import { PricingToggle } from "@/components/pricing-toggle"
import { PricingCard, type PricingTier } from "@/components/pricing-card"

const tiers: PricingTier[] = [
  {
    name: "Free",
    description: "For individuals exploring the platform and getting started with core features.",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "Up to 3 projects",
      "1 GB storage",
      "Basic analytics dashboard",
      "Community support",
      "API access (100 req/day)",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    description: "For growing teams that need more power, advanced tools, and priority support.",
    monthlyPrice: 29,
    annualPrice: 23,
    features: [
      "Unlimited projects",
      "50 GB storage",
      "Advanced analytics & reports",
      "Priority email support",
      "API access (10,000 req/day)",
      "Custom integrations",
      "Team collaboration tools",
    ],
    cta: "Upgrade to Pro",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    description: "For large organizations requiring dedicated support, security, and compliance.",
    monthlyPrice: null,
    annualPrice: null,
    priceLabel: "Custom",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated account manager",
      "SSO & SAML authentication",
      "99.99% uptime SLA",
      "Custom contracts & invoicing",
      "On-premise deployment option",
    ],
    cta: "Contact Sales",
  },
]

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Plans & Pricing
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">
            Start free and scale as you grow. Upgrade anytime for more features,
            storage, and dedicated support.
          </p>
          <div className="mt-8">
            <PricingToggle isAnnual={isAnnual} onToggle={setIsAnnual} />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <PricingCard key={tier.name} tier={tier} isAnnual={isAnnual} />
          ))}
        </div>
      </div>
    </section>
  )
}
