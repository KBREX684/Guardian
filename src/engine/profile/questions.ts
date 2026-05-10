import type { ProfileQuestion } from "@/types/profile"

export const profileQuestions: ProfileQuestion[] = [
  {
    id: "q1_floor",
    text: "Which floor do you live on?",
    factorKey: "floodRisk",
    options: [
      { value: "ground", label: "Ground floor / Single story", score: 9 },
      { value: "low", label: "1st–3rd floor", score: 5 },
      { value: "high", label: "4th floor or above", score: 1 },
    ],
  },
  {
    id: "q2_elderly",
    text: "Do you live with or care for someone over 65?",
    factorKey: "elderlyDependency",
    options: [
      { value: "living_together", label: "Yes, living together", score: 9 },
      { value: "living_apart", label: "Yes, but living apart (I check on them)", score: 6 },
      { value: "no", label: "No", score: 0 },
    ],
  },
  {
    id: "q3_medication",
    text: "Does anyone in your household need daily medication?",
    factorKey: "medicationDependency",
    options: [
      { value: "yes", label: "Yes", score: 9 },
      { value: "no", label: "No", score: 0 },
    ],
  },
  {
    id: "q4_child",
    text: "Do you have children under 5 years old at home?",
    factorKey: "childDependency",
    options: [
      { value: "yes", label: "Yes", score: 7 },
      { value: "no", label: "No", score: 0 },
    ],
  },
  {
    id: "q5_mobility",
    text: "What is your primary way of getting around?",
    factorKey: "mobilityConstraint",
    options: [
      { value: "walking", label: "Walking / Wheelchair", score: 8 },
      { value: "scooter", label: "Bicycle / Scooter / Motorcycle", score: 6 },
      { value: "car", label: "Car", score: 2 },
      { value: "transit", label: "Public transit", score: 4 },
    ],
  },
  {
    id: "q6_hospital",
    text: "How far is the nearest hospital or clinic?",
    factorKey: "medicalAccess",
    options: [
      { value: "far", label: "More than 5 km away", score: 8 },
      { value: "medium", label: "1–5 km away", score: 4 },
      { value: "near", label: "Less than 1 km away", score: 1 },
    ],
  },
  {
    id: "q7_supplies",
    text: "Do you have emergency supplies at home?",
    factorKey: "preparedness",
    options: [
      { value: "none", label: "Not really prepared", score: 9 },
      { value: "some", label: "Have some basics", score: 5 },
      { value: "well", label: "Well prepared", score: 1 },
    ],
  },
  {
    id: "q8_cooling",
    text: "What cooling or heating do you have at home?",
    factorKey: "temperatureVulnerability",
    options: [
      { value: "none", label: "Neither AC nor proper heating", score: 10 },
      { value: "fan_only", label: "Fans only", score: 7 },
      { value: "has_ac", label: "Air conditioning / Heating available", score: 1 },
    ],
  },
]
