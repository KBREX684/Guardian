import { useEffect, useCallback } from "react"
import { useWeatherStore } from "@/store/weatherStore"
import { useProfileStore } from "@/store/profileStore"

export function useWeather() {
  const { weatherData, isLoading, error, isFromCache, fetch, fetchCity, tryCachedFirst, loadLatestCached, clear } =
    useWeatherStore()
  const { profile } = useProfileStore()

  const fetchWeather = useCallback(
    (lat: number, lon: number) => {
      if (profile) {
        fetch(lat, lon)
      }
    },
    [fetch, profile]
  )

  const fetchWeatherByCity = useCallback(
    (cityName: string) => {
      if (profile) {
        fetchCity(cityName)
      }
    },
    [fetchCity, profile]
  )

  const refreshIfStale = useCallback(
    async (lat: number, lon: number) => {
      await tryCachedFirst(lat, lon)
    },
    [tryCachedFirst]
  )

  return {
    weatherData,
    isLoading,
    error,
    isFromCache,
    fetchWeather,
    fetchWeatherByCity,
    refreshIfStale,
    loadLatestCached,
    clear,
  }
}
