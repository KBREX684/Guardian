import type { VulnerabilityProfile } from "@/types/profile"
import type { PracticeSession } from "@/types/practice"
import type { WeatherData } from "@/types/weather"

const PROFILE_KEY = "guardian_profile"
const HISTORY_KEY = "guardian_practice_history"
const WEATHER_CACHE_KEY = "guardian_weather_cache"
const WEATHER_CACHE_LATEST_KEY = "guardian_weather_cache_latest"

async function getDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("guardian-db", 1)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains("store")) {
        db.createObjectStore("store")
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

function storeGet(key: string): Promise<unknown> {
  return getDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction("store", "readonly")
        const store = tx.objectStore("store")
        const req = store.get(key)
        req.onsuccess = () => resolve(req.result)
        req.onerror = () => reject(req.error)
      })
  )
}

function storeSet(key: string, value: unknown): Promise<void> {
  return getDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction("store", "readwrite")
        const store = tx.objectStore("store")
        const req = store.put(value, key)
        req.onsuccess = () => resolve()
        req.onerror = () => reject(req.error)
      })
  )
}

function storeDelete(key: string): Promise<void> {
  return getDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction("store", "readwrite")
        const store = tx.objectStore("store")
        const req = store.delete(key)
        req.onsuccess = () => resolve()
        req.onerror = () => reject(req.error)
      })
  )
}

export async function saveProfile(profile: VulnerabilityProfile): Promise<void> {
  await storeSet(PROFILE_KEY, profile)
}

export async function loadProfile(): Promise<VulnerabilityProfile | null> {
  const data = await storeGet(PROFILE_KEY)
  return (data as VulnerabilityProfile) ?? null
}

export async function clearProfile(): Promise<void> {
  await storeDelete(PROFILE_KEY)
}

export async function savePracticeHistory(sessions: PracticeSession[]): Promise<void> {
  await storeSet(HISTORY_KEY, sessions)
}

export async function loadPracticeHistory(): Promise<PracticeSession[]> {
  const data = await storeGet(HISTORY_KEY)
  return (data as PracticeSession[]) ?? []
}

export interface CachedWeather {
  data: WeatherData
  cachedAt: number
}

function weatherCacheKey(lat: number, lon: number): string {
  return `${WEATHER_CACHE_KEY}:${lat.toFixed(4)},${lon.toFixed(4)}`
}

export async function saveWeatherCache(weather: WeatherData): Promise<void> {
  const cached: CachedWeather = { data: weather, cachedAt: Date.now() }
  const key = weatherCacheKey(weather.location.lat, weather.location.lon)
  await storeSet(key, cached)
  await storeSet(WEATHER_CACHE_LATEST_KEY, key)
}

export async function loadWeatherCache(lat?: number, lon?: number): Promise<CachedWeather | null> {
  const key =
    lat !== undefined && lon !== undefined
      ? weatherCacheKey(lat, lon)
      : WEATHER_CACHE_KEY
  const data = await storeGet(key)
  return (data as CachedWeather) ?? null
}

export async function loadLatestWeatherCache(): Promise<CachedWeather | null> {
  const latestKey = await storeGet(WEATHER_CACHE_LATEST_KEY)
  if (typeof latestKey === "string") {
    const latest = await storeGet(latestKey)
    if (latest) return latest as CachedWeather
  }
  return loadWeatherCache()
}

export function isWeatherCacheStale(cached: CachedWeather): boolean {
  return Date.now() - cached.cachedAt > 15 * 60 * 1000
}
