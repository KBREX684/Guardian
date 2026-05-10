import type { WeatherData, GeoLocation, CurrentWeather, DailyForecast } from "@/types/weather"

const OPEN_METEO_FORECAST = "https://api.open-meteo.com/v1/forecast"
const OPEN_METEO_GEOCODING = "https://geocoding-api.open-meteo.com/v1/search"

interface OpenMeteoResponse {
  current: {
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    wind_speed_10m: number
    precipitation: number
    uv_index: number
    weather_code: number
  }
  daily: {
    time: string[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    precipitation_sum: number[]
    wind_speed_10m_max: number[]
    uv_index_max: number[]
    weather_code: number[]
  }
}

export async function fetchWeather(
  lat: number,
  lon: number,
  location?: GeoLocation
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "wind_speed_10m",
      "precipitation",
      "uv_index",
      "weather_code",
    ].join(","),
    daily: [
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_sum",
      "wind_speed_10m_max",
      "uv_index_max",
      "weather_code",
    ].join(","),
    timezone: "auto",
    forecast_days: "7",
  })

  const res = await fetch(`${OPEN_METEO_FORECAST}?${params}`)
  if (!res.ok) throw new Error(`Weather fetch failed: ${res.status}`)

  const data: OpenMeteoResponse = await res.json()

  return transformOpenMeteoResponse(data, location ?? { lat, lon, name: `${lat.toFixed(2)}, ${lon.toFixed(2)}` })
}

export async function geocode(cityName: string): Promise<GeoLocation> {
  const params = new URLSearchParams({
    name: cityName,
    count: "1",
    language: "en",
  })

  const res = await fetch(`${OPEN_METEO_GEOCODING}?${params}`)
  if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`)

  const data = await res.json()
  const result = data.results?.[0]

  if (!result) throw new Error(`City not found: ${cityName}`)

  return {
    lat: result.latitude,
    lon: result.longitude,
    name: result.name,
    country: result.country,
  }
}

function transformOpenMeteoResponse(
  data: OpenMeteoResponse,
  location: GeoLocation
): WeatherData {
  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    feelsLike: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    precipitation: data.current.precipitation,
    uvIndex: data.current.uv_index,
    condition: codeToCondition(data.current.weather_code),
  }

  const daily: DailyForecast[] = data.daily.time.map((date, i) => ({
    date,
    tempMax: data.daily.temperature_2m_max[i],
    tempMin: data.daily.temperature_2m_min[i],
    precipitationSum: data.daily.precipitation_sum[i],
    windSpeedMax: data.daily.wind_speed_10m_max[i],
    uvIndexMax: data.daily.uv_index_max[i],
    condition: codeToCondition(data.daily.weather_code[i]),
  }))

  return {
    current,
    daily,
    location,
    updatedAt: Date.now(),
  }
}

function codeToCondition(code: number): CurrentWeather["condition"] {
  if (code === 0) return "sunny"
  if (code <= 3) return "cloudy"
  if (code <= 39) return "cloudy"
  if (code <= 48) return "foggy"
  if (code <= 67) return "rainy"
  if (code <= 77) return "snowy"
  if (code <= 82) return "rainy"
  if (code <= 86) return "snowy"
  if (code >= 95) return "stormy"
  return "cloudy"
}
