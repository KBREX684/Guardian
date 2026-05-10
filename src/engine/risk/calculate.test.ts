import { describe, expect, it } from "vitest"
import { calculatePersonalRisk } from "./calculate"
import type { VulnerabilityProfile } from "@/types/profile"
import type { WeatherData } from "@/types/weather"

const typhoonWeather: WeatherData = {
  current: {
    temperature: 28,
    feelsLike: 34,
    humidity: 88,
    windSpeed: 160,
    precipitation: 60,
    uvIndex: 3,
    condition: "stormy",
  },
  daily: [],
  location: { lat: 25.03, lon: 121.56, name: "Taipei" },
  updatedAt: 1,
}

function profile(overallScore: number): VulnerabilityProfile {
  return {
    factors: {
      floodRisk: 10,
      elderlyDependency: 10,
      medicationDependency: 10,
      childDependency: 0,
      mobilityConstraint: 8,
      medicalAccess: 8,
      preparedness: 8,
      temperatureVulnerability: 8,
    },
    overallScore,
    criticalTags: ["Flood High Risk"],
    createdAt: 1,
  }
}

describe("calculatePersonalRisk", () => {
  it("raises danger for highly vulnerable users instead of lowering it", () => {
    const low = calculatePersonalRisk(typhoonWeather, profile(20))
    const high = calculatePersonalRisk(typhoonWeather, profile(100))

    expect(high.dangerScore).toBeGreaterThan(low.dangerScore)
    expect(high.level).toBe("EXTREME")
  })
})
