import type { VulnerabilityProfile } from "@/types/profile"

interface DemoPersona {
  name: string
  description: string
  profile: VulnerabilityProfile
}

export const demoPersonas: DemoPersona[] = [
  {
    name: "Li Wei, 72",
    description: "Lives alone on ground floor, uses walker, takes blood pressure medication",
    profile: {
      factors: {
        floodRisk: 9,
        elderlyDependency: 9,
        medicationDependency: 9,
        childDependency: 0,
        mobilityConstraint: 8,
        medicalAccess: 8,
        preparedness: 7,
        temperatureVulnerability: 8,
      },
      overallScore: 72,
      criticalTags: ["Flood High Risk", "Elderly Care Needed", "Medication Dependent", "Limited Mobility"],
      createdAt: Date.now(),
    },
  },
  {
    name: "Sarah, 32",
    description: "Lives on 3rd floor with husband and 6-month-old baby, has AC",
    profile: {
      factors: {
        floodRisk: 2,
        elderlyDependency: 0,
        medicationDependency: 0,
        childDependency: 7,
        mobilityConstraint: 2,
        medicalAccess: 3,
        preparedness: 4,
        temperatureVulnerability: 2,
      },
      overallScore: 20,
      criticalTags: ["Child at Home"],
      createdAt: Date.now(),
    },
  },
  {
    name: "David, 45",
    description: "Lives on 2nd floor, diabetic (insulin-dependent), no car",
    profile: {
      factors: {
        floodRisk: 5,
        elderlyDependency: 0,
        medicationDependency: 9,
        childDependency: 0,
        mobilityConstraint: 4,
        medicalAccess: 4,
        preparedness: 5,
        temperatureVulnerability: 7,
      },
      overallScore: 44,
      criticalTags: ["Medication Dependent", "Temperature Sensitive"],
      createdAt: Date.now(),
    },
  },
]
