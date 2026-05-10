"use client"

import { useWeatherStore } from "@/store/weatherStore"
import { useProfileStore } from "@/store/profileStore"
import { DEMO_WEATHER, DEMO_WEATHER_HEATWAVE, DEMO_WEATHER_CALM } from "@/data/mockWeather"
import type { WeatherData } from "@/types/weather"
import { Cloud, Thermometer, Sun, Zap } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "./ui/Button"

export function DemoQuickStart() {
  const loadDemo = useWeatherStore((s) => s.loadDemo)
  const resetProfile = useProfileStore((s) => s.reset)
  const router = useRouter()

  const startDemo = (weather: WeatherData) => {
    resetProfile()
    loadDemo(weather)
    router.push("/build-profile")
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-surface-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="h-5 w-5 text-risk-moderate" aria-hidden="true" />
        <h3 className="text-sm font-medium uppercase tracking-wider text-slate-500">
          Demo Quick Start
        </h3>
      </div>
      <p className="mb-4 text-sm text-slate-400">
        Skip the weather API — jump straight into a demo scenario with realistic data.
      </p>
      <div className="flex flex-col gap-2">
        <Button
          variant="secondary"
          onClick={() => startDemo(DEMO_WEATHER)}
          className="justify-start"
          aria-label="Launch typhoon demo scenario in Taipei"
        >
          <Cloud className="mr-2 h-4 w-4 text-risk-extreme" aria-hidden="true" />
          Typhoon Scenario — Taipei
        </Button>
        <Button
          variant="secondary"
          onClick={() => startDemo(DEMO_WEATHER_HEATWAVE)}
          className="justify-start"
          aria-label="Launch heatwave demo scenario in Shenzhen"
        >
          <Thermometer className="mr-2 h-4 w-4 text-risk-extreme" aria-hidden="true" />
          Heatwave Scenario — Shenzhen
        </Button>
        <Button
          variant="secondary"
          onClick={() => startDemo(DEMO_WEATHER_CALM)}
          className="justify-start"
          aria-label="Launch calm weather demo in Singapore"
        >
          <Sun className="mr-2 h-4 w-4 text-risk-low" aria-hidden="true" />
          Calm Weather — Singapore
        </Button>
      </div>
    </div>
  )
}
