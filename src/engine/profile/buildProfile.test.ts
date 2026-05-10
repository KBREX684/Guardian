import { describe, expect, it } from "vitest"
import { buildProfile } from "./buildProfile"
import type { Answer, VulnerabilityFactorKey } from "@/types/profile"

function answer(factorKey: VulnerabilityFactorKey, score: number): Answer {
  return {
    questionId: factorKey,
    factorKey,
    value: String(score),
    score,
  }
}

describe("buildProfile", () => {
  it("normalizes vulnerability score to a 0-100 scale", () => {
    const profile = buildProfile([
      answer("floodRisk", 10),
      answer("elderlyDependency", 10),
      answer("medicationDependency", 10),
      answer("childDependency", 10),
      answer("mobilityConstraint", 10),
      answer("medicalAccess", 10),
      answer("preparedness", 10),
      answer("temperatureVulnerability", 10),
    ])

    expect(profile.overallScore).toBe(100)
  })
})
