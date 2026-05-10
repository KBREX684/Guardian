import type { Scenario } from "@/types/practice"
import { Wind, Thermometer, Droplets, Clock, ChevronRight } from "lucide-react"
import React from "react"

const icons: Record<string, React.ElementType> = {
  typhoon: Wind,
  heatwave: Thermometer,
  flood: Droplets,
}

const difficultyColor: Record<string, string> = {
  easy: "text-risk-low bg-risk-low/10",
  medium: "text-risk-moderate bg-risk-moderate/10",
  hard: "text-risk-extreme bg-risk-extreme/10",
}

interface ScenarioCardProps {
  scenario: Scenario
  onSelect: (scenario: Scenario) => void
}

function ScenarioCardInner({ scenario, onSelect }: ScenarioCardProps) {
  const Icon = icons[scenario.disasterType] ?? Wind

  return (
    <button
      onClick={() => onSelect(scenario)}
      className="group rounded-2xl border border-slate-800 bg-surface-card p-5 text-left transition-all hover:border-slate-600 hover:bg-slate-800/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/20">
          <Icon className="h-5 w-5 text-brand-light" aria-hidden="true" />
        </div>
        <div>
          <h4 className="font-semibold text-white">{scenario.title}</h4>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ${difficultyColor[scenario.difficulty]}`}>
              {scenario.difficulty}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {scenario.estimatedMinutes} min
            </span>
          </div>
        </div>
      </div>
      <p className="text-sm text-slate-400">{scenario.description}</p>
      <div className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-light opacity-0 transition-opacity group-hover:opacity-100">
        Start Practice <ChevronRight className="h-4 w-4" />
      </div>
    </button>
  )
}

export const ScenarioCard = React.memo(ScenarioCardInner)
