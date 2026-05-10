import type { DisasterType } from "@/types/weather"

export interface WeatherThreshold {
  disasterType: DisasterType
  condition: string
  threshold: number
  unit: string
}

export const WEATHER_THRESHOLDS: WeatherThreshold[] = [
  { disasterType: "typhoon", condition: "windSpeed", threshold: 118, unit: "km/h" },
  { disasterType: "flood", condition: "precipitation", threshold: 50, unit: "mm/h" },
  { disasterType: "flood", condition: "dailyPrecipitation", threshold: 100, unit: "mm/24h" },
  { disasterType: "heatwave", condition: "feelsLike", threshold: 40, unit: "°C" },
  { disasterType: "heatwave", condition: "multiDay35", threshold: 3, unit: "consecutive days >35°C" },
  { disasterType: "strongWind", condition: "windSpeed", threshold: 60, unit: "km/h" },
  { disasterType: "thunderstorm", condition: "windSpeed", threshold: 50, unit: "km/h (with rain)" },
]
