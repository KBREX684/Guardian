import { create } from "zustand"
import type { WeatherData } from "@/types/weather"
import { fetchWeather, geocode } from "@/lib/weather"
import {
  saveWeatherCache,
  loadWeatherCache,
  loadLatestWeatherCache,
  isWeatherCacheStale,
} from "@/lib/db"

interface WeatherStore {
  weatherData: WeatherData | null
  isLoading: boolean
  error: string | null
  isFromCache: boolean

  fetch: (lat: number, lon: number) => Promise<void>
  fetchCity: (cityName: string) => Promise<void>
  tryCachedFirst: (lat: number, lon: number) => Promise<void>
  loadLatestCached: () => Promise<boolean>
  loadDemo: (data: WeatherData) => void
  clear: () => void
}

export const useWeatherStore = create<WeatherStore>((set, get) => ({
  weatherData: null,
  isLoading: false,
  error: null,
  isFromCache: false,

  fetch: async (lat: number, lon: number) => {
    set({ isLoading: true, error: null })
    try {
      const data = await fetchWeather(lat, lon)
      await saveWeatherCache(data)
      set({ weatherData: data, isLoading: false, isFromCache: false })
    } catch (err) {
      const cached = await loadWeatherCache(lat, lon)
      if (cached) {
        set({
          weatherData: cached.data,
          isLoading: false,
          isFromCache: true,
          error: `${(err as Error).message}. Showing cached data.`,
        })
      } else {
        set({ error: (err as Error).message, isLoading: false })
      }
    }
  },

  fetchCity: async (cityName: string) => {
    set({ isLoading: true, error: null })
    try {
      const location = await geocode(cityName)
      const data = await fetchWeather(location.lat, location.lon, location)
      await saveWeatherCache(data)
      set({ weatherData: data, isLoading: false, isFromCache: false })
    } catch (err) {
      set({ error: (err as Error).message, isLoading: false })
    }
  },

  tryCachedFirst: async (lat: number, lon: number) => {
    set({ isLoading: true, error: null })
    const cached = await loadWeatherCache(lat, lon)
    if (cached && !isWeatherCacheStale(cached)) {
      set({ weatherData: cached.data, isFromCache: true, isLoading: false })
      return
    }
    await get().fetch(lat, lon)
  },

  loadLatestCached: async () => {
    const cached = await loadLatestWeatherCache()
    if (!cached) return false
    set({ weatherData: cached.data, isFromCache: true, isLoading: false, error: null })
    return true
  },

  loadDemo: (data: WeatherData) => {
    set({ weatherData: data, isLoading: false, isFromCache: false, error: null })
  },

  clear: () => set({ weatherData: null, error: null, isLoading: false }),
}))
