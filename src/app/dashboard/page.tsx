"use client"

import { useWeather } from "@/hooks/useWeather"
import { useProfile } from "@/hooks/useProfile"
import { useRiskCalculation } from "@/hooks/useRiskCalculation"
import { useOnlineStatus } from "@/hooks/useOnlineStatus"
import { useRiskStore } from "@/store/riskStore"
import { RiskGauge } from "@/components/dashboard/RiskGauge"
import { WeatherCard } from "@/components/dashboard/WeatherCard"
import { ActionList } from "@/components/dashboard/ActionList"
import { ProfileRadar } from "@/components/dashboard/ProfileRadar"
import { ContrastView } from "@/components/dashboard/ContrastView"
import { Button } from "@/components/ui/Button"
import { CardSkeleton } from "@/components/ui/Skeleton"
import { demoPersonas } from "@/data/personas"
import { PRESET_LOCATIONS } from "@/lib/geo"
import { useEffect, useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Gamepad2, Wifi, WifiOff, Search } from "lucide-react"

export default function DashboardPage() {
  const { profile, isHydrated, hydrate } = useProfile()
  const {
    weatherData,
    isLoading,
    error,
    isFromCache,
    fetchWeather,
    fetchWeatherByCity,
    refreshIfStale,
  } =
    useWeather()
  const { personalRisk } = useRiskCalculation()
  const computeStatic = useRiskStore((s) => s.computeStatic)
  const online = useOnlineStatus()
  const router = useRouter()
  const [locationInput, setLocationInput] = useState("")
  const [showContrast, setShowContrast] = useState(false)
  const [showCitySearch, setShowCitySearch] = useState(false)

  useEffect(() => {
    hydrate().catch(() => {})
  }, [hydrate])

  useEffect(() => {
    if (isHydrated && !profile) {
      router.push("/build-profile")
    }
  }, [isHydrated, profile, router])

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const input = locationInput.trim()
    if (!input) return
    const parts = input.split(",")
    const lat = parseFloat(parts[0]?.trim())
    const lon = parseFloat(parts[1]?.trim())
    if (!isNaN(lat) && !isNaN(lon)) {
      refreshIfStale(lat, lon)
      return
    }
    fetchWeatherByCity(input)
  }

  const useDemoLocation = () => {
    fetchWeather(25.03, 121.56)
    setLocationInput("25.03, 121.56 (Taipei, Taiwan)")
  }

  const selectPresetCity = (lat: number, lon: number, name: string) => {
    refreshIfStale(lat, lon)
    setLocationInput(`${lat}, ${lon} (${name})`)
    setShowCitySearch(false)
  }

  const contrastPersonas = useMemo(() => {
    if (!weatherData) return []
    return demoPersonas.map((p) => ({
      ...p,
      risk: computeStatic(weatherData, p.profile),
    }))
  }, [weatherData, computeStatic])

  if (!isHydrated) {
    return (
      <main className="min-h-dvh flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Loading...</div>
      </main>
    )
  }

  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Dashboard
          </Link>
          <div className="flex items-center gap-3">
            {online ? (
              <span className="flex items-center gap-1 text-xs text-slate-500" aria-label="Online">
                <Wifi className="h-3 w-3" aria-hidden="true" /> Online
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-risk-moderate" aria-label="Offline">
                <WifiOff className="h-3 w-3" aria-hidden="true" /> Offline
              </span>
            )}
            <Link href="/practice">
              <Button variant="ghost" size="sm">
                <Gamepad2 className="mr-1 h-4 w-4" aria-hidden="true" />
                Practice
              </Button>
            </Link>
          </div>
        </div>

        {!weatherData && (
          <div className="mb-6 rounded-2xl border border-slate-800 bg-surface-card p-6">
            <h2 className="mb-1 text-lg font-semibold text-white">Enter Your Location</h2>
            <p className="mb-4 text-sm text-slate-400">
              Enter coordinates (lat, lon) or search for a city.
            </p>
            <form onSubmit={handleLocationSubmit} className="flex gap-3">
              <input
                type="text"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                placeholder="e.g. 25.03, 121.56 or type city name"
                aria-label="Location search"
                className="flex-1 rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-brand"
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Loading..." : "Check"}
              </Button>
            </form>
            <div className="mt-3 flex gap-2 flex-wrap">
              <button
                onClick={useDemoLocation}
                className="text-xs text-brand-light hover:underline"
              >
                Use demo (Taipei)
              </button>
              <button
                onClick={() => setShowCitySearch(!showCitySearch)}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
              >
                <Search className="h-3 w-3" aria-hidden="true" />
                Search city
              </button>
            </div>
            {showCitySearch && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PRESET_LOCATIONS.slice(0, 9).map((loc) => (
                  <button
                    key={loc.name}
                    onClick={() => selectPresetCity(loc.lat, loc.lon, loc.name)}
                    className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs text-slate-300 hover:border-brand hover:text-white transition-colors"
                    aria-label={`Select ${loc.name}`}
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-risk-extreme/30 bg-risk-extreme/5 p-4 text-sm text-risk-extreme" role="alert">
            {error}
          </div>
        )}

        {isLoading && (
          <div className="space-y-4">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        )}

        {weatherData && profile && personalRisk && (
          <div className="space-y-6 animate-fade-in">
            <RiskGauge
              score={personalRisk.dangerScore}
              level={personalRisk.level}
              summary={personalRisk.summary}
            />

            <WeatherCard weather={weatherData} isFromCache={isFromCache} />

            <ProfileRadar factors={profile.factors} />

            <ActionList actions={personalRisk.actions} />

            <div className="flex gap-3">
              <Link href="/safety-card" className="flex-1">
                <Button variant="secondary" className="w-full">
                  View Safety Card
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="flex-1"
                onClick={() => setShowContrast(!showContrast)}
              >
                {showContrast ? "Hide Comparison" : "Show Comparison"}
              </Button>
            </div>

            {showContrast && contrastPersonas.length > 0 && (
              <ContrastView personas={contrastPersonas} />
            )}
          </div>
        )}
      </div>
    </main>
  )
}
