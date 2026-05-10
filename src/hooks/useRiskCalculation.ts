import { useEffect } from "react"
import { useRiskStore } from "@/store/riskStore"
import { useWeatherStore } from "@/store/weatherStore"
import { useProfileStore } from "@/store/profileStore"

export function useRiskCalculation() {
  const { personalRisk, calculate } = useRiskStore()
  const { weatherData } = useWeatherStore()
  const { profile } = useProfileStore()

  useEffect(() => {
    if (weatherData && profile) {
      calculate(weatherData, profile)
    }
  }, [weatherData, profile, calculate])

  return { personalRisk }
}
