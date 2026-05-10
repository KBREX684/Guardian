import type { WeatherData } from "@/types/weather"
import { Cloud, Thermometer, Wind, Droplets, Sun } from "lucide-react"
import React from "react"

interface WeatherCardProps {
  weather: WeatherData
  isFromCache?: boolean
}

function WeatherCardInner({ weather, isFromCache }: WeatherCardProps) {
  const { current, location } = weather

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-medium text-white">{location.name}</h3>
          {isFromCache && (
            <span className="text-xs text-slate-500">Cached data</span>
          )}
        </div>
        <Cloud className="h-5 w-5 text-slate-400" aria-hidden="true" />
      </div>

      <div className="flex items-end gap-2 mb-4">
        <span className="text-4xl font-bold text-white">
          {Math.round(current.temperature)}°
        </span>
        <span className="text-sm text-slate-400 mb-1">
          Feels like {Math.round(current.feelsLike)}°
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Thermometer, color: "text-risk-high", label: `${current.humidity}% humidity` },
          { icon: Wind, color: "text-brand-light", label: `${current.windSpeed} km/h` },
          { icon: Droplets, color: "text-brand", label: `${current.precipitation} mm/h` },
          { icon: Sun, color: "text-risk-moderate", label: `UV ${current.uvIndex}` },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 rounded-xl bg-slate-800/40 px-3 py-2 transition-colors hover:bg-slate-800/60">
            <item.icon className={`h-4 w-4 ${item.color}`} aria-hidden="true" />
            <span className="text-xs text-slate-300">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export const WeatherCard = React.memo(WeatherCardInner)
