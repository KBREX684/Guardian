import type { WeatherRisk } from "./weather"

export type RiskLevel = "LOW" | "MODERATE" | "HIGH" | "EXTREME"

export type ActionCategory = "evacuation" | "supply" | "health" | "communication" | "shelter"

export type ActionPriority = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"

export interface ActionItem {
  id: string
  priority: ActionPriority
  text: string
  rationale: string
  category: ActionCategory
}

export interface PersonalRisk {
  weatherRisk: WeatherRisk
  vulnerabilityModifier: number
  dangerScore: number
  level: RiskLevel
  summary: string
  actions: ActionItem[]
}
