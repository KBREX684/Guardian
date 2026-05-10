import { create } from "zustand"
import type { PersonalRisk } from "@/types/risk"
import type { WeatherData } from "@/types/weather"
import type { VulnerabilityProfile } from "@/types/profile"
import { calculatePersonalRisk } from "@/engine/risk"

interface RiskStore {
  personalRisk: PersonalRisk | null

  calculate: (weather: WeatherData, profile: VulnerabilityProfile) => void
  computeStatic: (weather: WeatherData, profile: VulnerabilityProfile) => PersonalRisk
  clear: () => void
}

export const useRiskStore = create<RiskStore>((set) => ({
  personalRisk: null,

  calculate: (weather: WeatherData, profile: VulnerabilityProfile) => {
    const personalRisk = calculatePersonalRisk(weather, profile)
    set({ personalRisk })
  },

  computeStatic: (weather: WeatherData, profile: VulnerabilityProfile) => {
    return calculatePersonalRisk(weather, profile)
  },

  clear: () => set({ personalRisk: null }),
}))
