import type { RiskLevel } from "@/types/risk"
import { Shield, AlertTriangle, AlertOctagon, CheckCircle } from "lucide-react"

export interface RiskVisual {
  label: string
  colorClass: string
  bgClass: string
  borderClass: string
  icon: React.ElementType
  iconLabel: string
}

export const riskVisuals: Record<RiskLevel, RiskVisual> = {
  LOW: {
    label: "Low Risk",
    colorClass: "text-risk-low",
    bgClass: "bg-risk-low/20",
    borderClass: "border-risk-low/30",
    icon: CheckCircle,
    iconLabel: "Low risk indicator",
  },
  MODERATE: {
    label: "Moderate",
    colorClass: "text-risk-moderate",
    bgClass: "bg-risk-moderate/20",
    borderClass: "border-risk-moderate/30",
    icon: AlertTriangle,
    iconLabel: "Moderate risk warning",
  },
  HIGH: {
    label: "High Risk",
    colorClass: "text-risk-high",
    bgClass: "bg-risk-high/20",
    borderClass: "border-risk-high/30",
    icon: AlertOctagon,
    iconLabel: "High risk warning",
  },
  EXTREME: {
    label: "Extreme",
    colorClass: "text-risk-extreme",
    bgClass: "bg-risk-extreme/20",
    borderClass: "border-risk-extreme/30",
    icon: AlertOctagon,
    iconLabel: "Extreme risk danger",
  },
}
