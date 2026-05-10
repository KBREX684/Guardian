import type { WeatherData, WeatherRisk, DisasterType } from "@/types/weather"
import type { VulnerabilityProfile } from "@/types/profile"
import type { PersonalRisk, RiskLevel } from "@/types/risk"
import { generateActions } from "./actions"

export function calculatePersonalRisk(
  weather: WeatherData,
  profile: VulnerabilityProfile
): PersonalRisk {
  const weatherRisk = assessWeatherRisk(weather)

  const vulnerabilityModifier = (profile.overallScore - 50) / 100

  const rawDanger = weatherRisk.score * (1 + vulnerabilityModifier)
  const dangerScore = Math.min(10, Math.max(0, Math.round(rawDanger * 10) / 10))

  const level = classifyRisk(dangerScore)

  const summary = buildSummary(weatherRisk.disasterType, level, profile)

  const extraFlags = {
    highPrecipitation: weatherRisk.disasterType === "typhoon" && weatherRisk.rawData.precipitation >= 30,
  }

  const actions = generateActions(weatherRisk.disasterType, dangerScore, profile.factors, extraFlags)

  return {
    weatherRisk,
    vulnerabilityModifier,
    dangerScore,
    level,
    summary,
    actions,
  }
}

function assessWeatherRisk(weather: WeatherData): WeatherRisk {
  const triggers: string[] = []
  const raw = {
    windSpeed: weather.current.windSpeed,
    precipitation: weather.current.precipitation,
    feelsLike: weather.current.feelsLike,
    uvIndex: weather.current.uvIndex,
    humidity: weather.current.humidity,
  }

  let disasterType: DisasterType = "none"
  let score = 0

  if (raw.windSpeed >= 118) {
    disasterType = "typhoon"
    score = Math.min(10, raw.windSpeed / 20)
    triggers.push(`Wind speed ${raw.windSpeed} km/h exceeds typhoon threshold (118 km/h)`)
  } else if (raw.precipitation >= 50) {
    disasterType = "flood"
    score = Math.min(10, raw.precipitation / 8)
    triggers.push(`Heavy precipitation: ${raw.precipitation} mm/h`)
  } else if (raw.feelsLike >= 40) {
    disasterType = "heatwave"
    score = Math.min(10, (raw.feelsLike - 30) / 1.5)
    triggers.push(`Extreme heat: feels like ${raw.feelsLike}°C`)
  } else if (raw.windSpeed >= 60) {
    disasterType = "strongWind"
    score = Math.min(10, raw.windSpeed / 10)
    triggers.push(`Strong winds: ${raw.windSpeed} km/h`)
  } else if (raw.windSpeed >= 50 && raw.precipitation > 5) {
    disasterType = "thunderstorm"
    score = Math.min(10, (raw.windSpeed + raw.precipitation) / 6)
    triggers.push(`Thunderstorm conditions: wind ${raw.windSpeed} km/h, rain ${raw.precipitation} mm/h`)
  } else {
    score = (
      (raw.feelsLike > 35 ? 3 : 0) +
      (raw.windSpeed > 30 ? 2 : 0) +
      (raw.precipitation > 10 ? 2 : 0)
    )
    if (score > 0) triggers.push("Mild weather risks present — stay informed")
  }

  return { disasterType, score, triggers, rawData: raw }
}

function classifyRisk(score: number): RiskLevel {
  if (score >= 8) return "EXTREME"
  if (score >= 5) return "HIGH"
  if (score >= 2.5) return "MODERATE"
  return "LOW"
}

function buildSummary(
  disasterType: DisasterType,
  level: RiskLevel,
  profile: VulnerabilityProfile
): string {
  const tagText = profile.criticalTags.length > 0 ? ` Due to your profile (${profile.criticalTags.slice(0, 2).join(", ")}), risks are personalized.` : ""

  const summaries: Record<RiskLevel, string> = {
    EXTREME: `Extreme ${disasterType === "none" ? "weather" : disasterType} risk detected. Immediate action required.${tagText}`,
    HIGH: `High ${disasterType === "none" ? "weather" : disasterType} risk — prepare now.${tagText}`,
    MODERATE: `Moderate ${disasterType === "none" ? "weather" : disasterType} risk — stay alert.${tagText}`,
    LOW: `Low risk conditions. Check back for updates.${tagText}`,
  }

  return summaries[level]
}
