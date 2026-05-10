import { beforeEach, describe, expect, it, vi } from "vitest"
import type { WeatherData } from "@/types/weather"

const stores = new Map<string, unknown>()

function makeRequest() {
  return {
    result: undefined as unknown,
    error: null,
    onsuccess: null as null | (() => void),
    onerror: null as null | (() => void),
    onupgradeneeded: null as null | (() => void),
  }
}

function installIndexedDbMock() {
  const db = {
    objectStoreNames: {
      contains: () => true,
    },
    createObjectStore: vi.fn(),
    transaction: () => ({
      objectStore: () => ({
        get: (key: string) => {
          const req = makeRequest()
          queueMicrotask(() => {
            req.result = stores.get(key)
            req.onsuccess?.()
          })
          return req
        },
        put: (value: unknown, key: string) => {
          const req = makeRequest()
          queueMicrotask(() => {
            stores.set(key, value)
            req.onsuccess?.()
          })
          return req
        },
        delete: (key: string) => {
          const req = makeRequest()
          queueMicrotask(() => {
            stores.delete(key)
            req.onsuccess?.()
          })
          return req
        },
      }),
    }),
  }

  vi.stubGlobal("indexedDB", {
    open: () => {
      const req = makeRequest()
      queueMicrotask(() => {
        req.result = db
        req.onsuccess?.()
      })
      return req
    },
  })
}

function weather(name: string, lat: number, lon: number): WeatherData {
  return {
    current: {
      temperature: 20,
      feelsLike: 20,
      humidity: 50,
      windSpeed: 10,
      precipitation: 0,
      uvIndex: 4,
      condition: "sunny",
    },
    daily: [],
    location: { name, lat, lon },
    updatedAt: 1,
  }
}

describe("weather cache", () => {
  beforeEach(() => {
    vi.resetModules()
    stores.clear()
    installIndexedDbMock()
  })

  it("stores weather by location and tracks the latest cached location", async () => {
    const db = await import("./db")

    await db.saveWeatherCache(weather("Taipei", 25.03, 121.56))
    await db.saveWeatherCache(weather("Singapore", 1.35, 103.82))

    await expect(db.loadWeatherCache(25.03, 121.56)).resolves.toMatchObject({
      data: { location: { name: "Taipei" } },
    })
    await expect(db.loadLatestWeatherCache()).resolves.toMatchObject({
      data: { location: { name: "Singapore" } },
    })
  })
})
