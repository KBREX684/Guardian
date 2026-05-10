export interface CurrentWeather {
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  precipitation: number
  uvIndex: number
  condition: WeatherCondition
}

export type WeatherCondition = "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "foggy"

export interface DailyForecast {
  date: string
  tempMax: number
  tempMin: number
  precipitationSum: number
  windSpeedMax: number
  uvIndexMax: number
  condition: WeatherCondition
}

export interface WeatherData {
  current: CurrentWeather
  daily: DailyForecast[]
  location: GeoLocation
  updatedAt: number
}

export interface GeoLocation {
  lat: number
  lon: number
  name: string
  country?: string
}

export type DisasterType =
  | "typhoon"
  | "flood"
  | "heatwave"
  | "thunderstorm"
  | "strongWind"
  | "none"

export interface WeatherRisk {
  disasterType: DisasterType
  score: number
  triggers: string[]
  rawData: {
    windSpeed: number
    precipitation: number
    feelsLike: number
    uvIndex: number
    humidity: number
  }
}
