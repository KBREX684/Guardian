import type { RiskLevel } from "@/types/risk"
import React from "react"

const colors: Record<RiskLevel, string> = {
  LOW: "bg-risk-low/20 text-risk-low border-risk-low/30",
  MODERATE: "bg-risk-moderate/20 text-risk-moderate border-risk-moderate/30",
  HIGH: "bg-risk-high/20 text-risk-high border-risk-high/30",
  EXTREME: "bg-risk-extreme/20 text-risk-extreme border-risk-extreme/30",
}

interface BadgeProps {
  label: string
  level?: RiskLevel
  className?: string
}

function BadgeInner({ label, level, className }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${level ? colors[level] : "bg-slate-800 text-slate-300 border-slate-700"} ${className ?? ""}`}
    >
      {label}
    </span>
  )
}

export const Badge = React.memo(BadgeInner)
