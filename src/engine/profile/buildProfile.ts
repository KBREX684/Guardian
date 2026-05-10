import type { Answer, VulnerabilityProfile, VulnerabilityFactorKey } from "@/types/profile"
import { calcWeightedAverage, generateCriticalTags } from "./factors"

export function buildProfile(answers: Answer[]): VulnerabilityProfile {
  const factorMap: Partial<Record<VulnerabilityFactorKey, number>> = {}

  for (const answer of answers) {
    factorMap[answer.factorKey] = answer.score
  }

  const factors = {
    floodRisk: factorMap.floodRisk ?? 0,
    elderlyDependency: factorMap.elderlyDependency ?? 0,
    medicationDependency: factorMap.medicationDependency ?? 0,
    childDependency: factorMap.childDependency ?? 0,
    mobilityConstraint: factorMap.mobilityConstraint ?? 0,
    medicalAccess: factorMap.medicalAccess ?? 0,
    preparedness: factorMap.preparedness ?? 0,
    temperatureVulnerability: factorMap.temperatureVulnerability ?? 0,
  }

  const overallScore = calcWeightedAverage(factors)
  const criticalTags = generateCriticalTags(factors)

  return {
    factors,
    overallScore,
    criticalTags,
    createdAt: Date.now(),
  }
}
