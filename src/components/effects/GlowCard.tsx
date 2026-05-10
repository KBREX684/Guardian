import type { RiskLevel } from "@/types/risk"
import { cn } from "@/lib/utils"

interface GlowCardProps {
  children: React.ReactNode
  riskLevel?: RiskLevel | null
  className?: string
  strong?: boolean
}

const glowClasses: Record<RiskLevel, string> = {
  LOW: "glow-low animate-glow-pulse",
  MODERATE: "glow-moderate animate-glow-pulse",
  HIGH: "glow-high animate-glow-pulse",
  EXTREME: "glow-extreme animate-glow-pulse",
}

export function GlowCard({ children, riskLevel, className, strong = false }: GlowCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl",
        strong ? "glass-card-strong" : "glass-card",
        riskLevel ? glowClasses[riskLevel] : "",
        className
      )}
    >
      {children}
    </div>
  )
}
