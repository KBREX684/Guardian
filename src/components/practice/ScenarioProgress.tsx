import React from "react"
import type { Scenario, PracticePhase } from "@/types/practice"

interface ScenarioProgressProps {
  scenario: Scenario
  phase: PracticePhase
  currentNodeId?: string
}

export function ScenarioProgress({ scenario, phase, currentNodeId }: ScenarioProgressProps) {
  const totalNodes = scenario.nodes.length
  const currentIndex = currentNodeId
    ? scenario.nodes.findIndex((n) => n.id === currentNodeId)
    : -1

  return (
    <div className="flex items-center gap-4">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-white">{scenario.title}</span>
          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
            {phase === "playing" ? "Decision" : phase === "consequence" ? "Feedback" : "Complete"}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {scenario.nodes.map((node, i) => {
            const isCompleted = i < currentIndex
            const isCurrent = i === currentIndex
            const isFuture = i > currentIndex

            return (
              <React.Fragment key={node.id}>
                {i > 0 && (
                  <div className="relative h-0.5 flex-1 rounded-full bg-slate-800 overflow-hidden">
                    {isCompleted && (
                      <div className="absolute inset-y-0 left-0 bg-brand animate-line-fill" style={{ width: "100%" }} />
                    )}
                  </div>
                )}
                <div
                  className={`relative flex h-2.5 w-2.5 items-center justify-center rounded-full transition-all duration-500 ${
                    isCompleted
                      ? "bg-brand shadow-[0_0_6px_rgba(59,130,246,0.5)]"
                      : isCurrent
                        ? "bg-brand animate-dot-pulse"
                        : "bg-slate-800 border border-slate-700"
                  }`}
                />
              </React.Fragment>
            )
          })}
        </div>
      </div>
      <span className="text-xs text-slate-500">{totalNodes} decisions</span>
    </div>
  )
}
