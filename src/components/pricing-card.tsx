"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface PricingTier {
  name: string
  description: string
  monthlyPrice: number | null
  annualPrice: number | null
  priceLabel?: string
  features: string[]
  cta: string
  highlighted?: boolean
  badge?: string
}

interface PricingCardProps {
  tier: PricingTier
  isAnnual: boolean
}

export function PricingCard({ tier, isAnnual }: PricingCardProps) {
  const price = isAnnual ? tier.annualPrice : tier.monthlyPrice
  const isHighlighted = tier.highlighted

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border p-8 transition-all",
        isHighlighted
          ? "border-primary bg-card shadow-[0_0_40px_-12px_var(--color-primary)]"
          : "border-border bg-card"
      )}
    >
      {tier.badge && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs">
          {tier.badge}
        </Badge>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
          {tier.description}
        </p>
      </div>

      <div className="mb-8">
        {price !== null ? (
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold tracking-tight text-foreground">
              ${price}
            </span>
            <span className="text-sm text-muted-foreground">/month</span>
          </div>
        ) : (
          <div className="flex items-baseline">
            <span className="text-4xl font-bold tracking-tight text-foreground">
              {tier.priceLabel}
            </span>
          </div>
        )}
        {isAnnual && price !== null && (
          <p className="mt-1 text-xs text-muted-foreground">
            Billed annually (${price * 12}/year)
          </p>
        )}
      </div>

      <ul className="mb-8 flex flex-1 flex-col gap-3.5" role="list">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                isHighlighted ? "text-primary" : "text-muted-foreground"
              )}
            />
            <span className="text-sm text-muted-foreground leading-relaxed">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Button
        className={cn(
          "w-full rounded-xl font-medium",
          isHighlighted
            ? ""
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        )}
        variant={isHighlighted ? "default" : "secondary"}
        size="lg"
      >
        {tier.cta}
      </Button>
    </div>
  )
}
