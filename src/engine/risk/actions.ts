import type { ActionItem, ActionCategory } from "@/types/risk"
import type { VulnerabilityFactors } from "@/types/profile"
import type { DisasterType } from "@/types/weather"

let actionIdCounter = 0

function aid(): string {
  return `act_${++actionIdCounter}`
}

export function generateActions(
  disasterType: DisasterType,
  weatherScore: number,
  factors: VulnerabilityFactors,
  extraFlags?: { highPrecipitation?: boolean }
): ActionItem[] {
  const actions: ActionItem[] = []

  if (disasterType === "typhoon" && weatherScore >= 6) {
    if (factors.floodRisk >= 5 || extraFlags?.highPrecipitation) {
      actions.push(a("Move to higher ground if you are on the ground floor — typhoon brings flooding", "evacuation", "CRITICAL"))
      actions.push(a("Avoid walking or driving through flood water — 15cm can knock you down", "shelter", "CRITICAL"))
    }
    if (factors.floodRisk >= 5) {
      actions.push(a("Move valuables to upper floors and prepare an evacuation bag", "evacuation", "CRITICAL"))
    }
    if (factors.medicationDependency >= 5) {
      actions.push(a("Pack at least 7 days of all prescription medications", "supply", "CRITICAL"))
    }
    if (factors.elderlyDependency >= 5) {
      actions.push(a("Arrange for elderly family members to stay with relatives on higher ground", "shelter", "HIGH"))
    }
    if (factors.childDependency >= 5) {
      actions.push(a("Stock up on baby formula, diapers, and bottled water", "supply", "HIGH"))
    }
    actions.push(a("Secure loose outdoor items and close storm shutters", "shelter", "HIGH"))
    actions.push(a("Charge all devices and power banks to full capacity", "supply", "MEDIUM"))
  }

  if (disasterType === "flood" && weatherScore >= 5) {
    if (factors.floodRisk >= 5) {
      actions.push(a("Move to higher ground if you are on the ground floor", "evacuation", "CRITICAL"))
    }
    if (factors.mobilityConstraint >= 6) {
      actions.push(a("Request early evacuation assistance due to limited mobility", "evacuation", "CRITICAL"))
    }
    actions.push(a("Avoid walking or driving through flood water — 15cm can knock you down", "shelter", "CRITICAL"))
    actions.push(a("Disconnect electrical appliances on ground floor level", "shelter", "HIGH"))
  }

  if (disasterType === "heatwave" && weatherScore >= 5) {
    if (factors.temperatureVulnerability >= 7) {
      actions.push(a("Spend the hottest hours (12pm–4pm) in an air-conditioned public space", "health", "CRITICAL"))
    }
    if (factors.elderlyDependency >= 5) {
      actions.push(a("Check on elderly family members at least twice during peak heat", "health", "CRITICAL"))
    }
    if (factors.childDependency >= 5) {
      actions.push(a("Never leave children in parked vehicles — even for one minute", "health", "CRITICAL"))
    }
    actions.push(a("Drink water every 30 minutes even if not feeling thirsty", "health", "HIGH"))
    actions.push(a("Close curtains and blinds during daytime to block heat", "shelter", "MEDIUM"))
  }

  if (disasterType === "strongWind" && weatherScore >= 5) {
    if (factors.mobilityConstraint >= 5) {
      actions.push(a("Avoid going outside — strong wind is dangerous with limited mobility", "shelter", "CRITICAL"))
    }
    actions.push(a("Stay away from windows and exterior walls", "shelter", "HIGH"))
    actions.push(a("Park vehicles away from trees and power lines", "shelter", "MEDIUM"))
  }

  if (actions.length === 0) {
    actions.push(a("No urgent actions needed — monitor conditions and stay aware", "communication", "LOW"))
  }

  return actions.sort(byPriority)
}

function a(text: string, category: ActionCategory, priority: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"): ActionItem {
  return { id: aid(), priority, text, rationale: text, category }
}

function byPriority(a: ActionItem, b: ActionItem): number {
  const order = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 }
  return order[a.priority] - order[b.priority]
}
