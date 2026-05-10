export type VulnerabilityFactorKey =
  | "floodRisk"
  | "elderlyDependency"
  | "medicationDependency"
  | "childDependency"
  | "mobilityConstraint"
  | "medicalAccess"
  | "preparedness"
  | "temperatureVulnerability"

export type VulnerabilityFactors = Record<VulnerabilityFactorKey, number>

export interface VulnerabilityProfile {
  factors: VulnerabilityFactors
  overallScore: number
  criticalTags: string[]
  createdAt: number
}

export interface ProfileQuestion {
  id: string
  text: string
  factorKey: VulnerabilityFactorKey
  options: ProfileOption[]
}

export interface ProfileOption {
  value: string
  label: string
  score: number
}

export interface Answer {
  questionId: string
  factorKey: VulnerabilityFactorKey
  value: string
  score: number
}
