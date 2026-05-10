import type { Scenario, DecisionNode } from "@/types/practice"
import type { VulnerabilityProfile } from "@/types/profile"
import type { WeatherRisk } from "@/types/weather"
import { scenarioRegistry } from "@/engine/scenario/registry"

export function generateScenario(
  profile: VulnerabilityProfile,
  weatherRisk: WeatherRisk
): Scenario | null {
  const disasterType = weatherRisk.disasterType

  let baseScenario: Scenario | null = null

  if (disasterType !== "none" && scenarioRegistry[disasterType]) {
    baseScenario = scenarioRegistry[disasterType]
  } else {
    const candidates = recommendScenarios(profile)
    if (candidates.length > 0) {
      baseScenario = candidates[0]
    }
  }

  if (!baseScenario) return null

  return personalizeScenario(baseScenario, profile)
}

function personalizeScenario(scenario: Scenario, profile: VulnerabilityProfile): Scenario {
  const f = profile.factors
  const tagText = profile.criticalTags.slice(0, 3).join(", ")

  const personalizedNodes = scenario.nodes.map((node) => {
    let context = node.context
    let scenarioText = node.scenario

    if (f.elderlyDependency >= 7) {
      context = context.replace(/your (\w+)/g, (_, w) => `your elderly ${w}`)
      if (!context.includes("elderly")) {
        context += " As someone caring for an elderly family member, evacuation complexity is higher."
      }
    }

    if (f.medicationDependency >= 7) {
      if (!context.toLowerCase().includes("medication")) {
        context += " Remember: medication supply disruption is a critical risk for you."
      }
    }

    if (f.childDependency >= 6) {
      if (!context.toLowerCase().includes("child") && !context.toLowerCase().includes("baby")) {
        context += " With a young child at home, factor in extra supplies and slower movement."
      }
    }

    if (f.floodRisk >= 7) {
      if (!context.toLowerCase().includes("flood") && !context.toLowerCase().includes("ground")) {
        context += " Your ground-floor living situation increases flood vulnerability significantly."
      }
    }

    if (f.mobilityConstraint >= 7) {
      if (!context.toLowerCase().includes("mobility")) {
        context += " Limited mobility means you should act earlier than others."
      }
    }

    const personalizedNode: DecisionNode = {
      ...node,
      context,
      scenario: scenarioText,
    }

    return personalizedNode
  })

  return {
    ...scenario,
    nodes: personalizedNodes,
    title: `${scenario.title} — ${tagText || "Personalized"}`,
  }
}

export function recommendScenarios(profile: VulnerabilityProfile): Scenario[] {
  const all = Object.values(scenarioRegistry)
  const ranked: { scenario: Scenario; score: number }[] = []

  for (const scenario of all) {
    let score = 0
    const f = profile.factors

    if (scenario.id === "typhoon") {
      if (f.floodRisk >= 5) score += 3
      if (f.elderlyDependency >= 5) score += 2
      if (f.medicationDependency >= 5) score += 2
    }

    if (scenario.id === "heatwave") {
      if (f.temperatureVulnerability >= 5) score += 3
      if (f.elderlyDependency >= 5) score += 2
      if (f.childDependency >= 5) score += 3
    }

    if (scenario.id === "flood") {
      if (f.floodRisk >= 5) score += 4
      if (f.mobilityConstraint >= 5) score += 2
      if (f.elderlyDependency >= 5) score += 2
    }

    if (score > 0) ranked.push({ scenario, score })
  }

  ranked.sort((a, b) => b.score - a.score)
  return ranked.map((r) => r.scenario)
}
