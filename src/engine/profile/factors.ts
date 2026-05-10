import type { VulnerabilityFactorKey, VulnerabilityFactors } from "@/types/profile"

export const factorWeights: Record<VulnerabilityFactorKey, number> = {
  floodRisk: 0.17,
  elderlyDependency: 0.17,
  medicationDependency: 0.15,
  childDependency: 0.12,
  mobilityConstraint: 0.10,
  medicalAccess: 0.10,
  preparedness: 0.09,
  temperatureVulnerability: 0.10,
}

export const factorLabels: Record<VulnerabilityFactorKey, string> = {
  floodRisk: "Flood Risk",
  elderlyDependency: "Elderly Care",
  medicationDependency: "Medication Need",
  childDependency: "Child Care",
  mobilityConstraint: "Mobility",
  medicalAccess: "Medical Access",
  preparedness: "Preparedness",
  temperatureVulnerability: "Temperature Vulnerability",
}

export function calcWeightedAverage(factors: VulnerabilityFactors): number {
  let total = 0
  for (const key of Object.keys(factors) as VulnerabilityFactorKey[]) {
    total += factors[key] * factorWeights[key]
  }
  return Math.round(total * 10)
}

export function generateCriticalTags(factors: VulnerabilityFactors): string[] {
  const tags: string[] = []

  if (factors.floodRisk >= 8) tags.push("Flood High Risk")
  if (factors.elderlyDependency >= 7) tags.push("Elderly Care Needed")
  if (factors.medicationDependency >= 8) tags.push("Medication Dependent")
  if (factors.childDependency >= 6) tags.push("Child at Home")
  if (factors.mobilityConstraint >= 7) tags.push("Limited Mobility")
  if (factors.medicalAccess >= 7) tags.push("Poor Medical Access")
  if (factors.preparedness >= 8) tags.push("Under-prepared")
  if (factors.temperatureVulnerability >= 8) tags.push("Temperature Sensitive")

  return tags
}
