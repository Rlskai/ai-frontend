"use client"

import { cn } from "@/lib/utils"

interface PricingToggleProps {
  isAnnual: boolean
  onToggle: (annual: boolean) => void
}

export function PricingToggle({ isAnnual, onToggle }: PricingToggleProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        onClick={() => onToggle(false)}
        className={cn(
          "rounded-full px-5 py-2 text-sm font-medium transition-colors",
          !isAnnual
            ? "bg-secondary text-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Monthly
      </button>
      <button
        onClick={() => onToggle(true)}
        className={cn(
          "rounded-full px-5 py-2 text-sm font-medium transition-colors",
          isAnnual
            ? "bg-secondary text-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Annual
        <span className="ml-1.5 text-xs font-semibold text-primary">
          -20%
        </span>
      </button>
    </div>
  )
}
