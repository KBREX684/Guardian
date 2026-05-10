import { describe, expect, it } from "vitest"
import { generateScenario } from "./generate"
import type { VulnerabilityProfile } from "@/types/profile"
import type { WeatherRisk } from "@/types/weather"

const profile: VulnerabilityProfile = {
  factors: {
    floodRisk: 9,
    elderlyDependency: 9,
    medicationDependency: 9,
    childDependency: 7,
    mobilityConstraint: 8,
    medicalAccess: 8,
    preparedness: 8,
    temperatureVulnerability: 8,
  },
  overallScore: 85,
  criticalTags: ["Flood High Risk", "Elderly Care Needed", "Medication Dependent"],
  createdAt: 1,
}

const weatherRisk: WeatherRisk = {
  disasterType: "typhoon",
  score: 8,
  triggers: [],
  rawData: {
    windSpeed: 160,
    precipitation: 50,
    feelsLike: 34,
    uvIndex: 3,
    humidity: 88,
  },
}

describe("generateScenario", () => {
  it("injects profile-specific context into the selected disaster scenario", () => {
    const scenario = generateScenario(profile, weatherRisk)

    expect(scenario?.id).toBe("typhoon")
    expect(scenario?.title).toContain("Flood High Risk")
    expect(scenario?.nodes.some((node) => node.context.includes("medication"))).toBe(true)
    expect(scenario?.nodes.some((node) => node.context.includes("elderly"))).toBe(true)
  })
})
