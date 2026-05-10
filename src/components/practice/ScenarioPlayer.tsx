"use client"

import { usePractice } from "@/hooks/usePractice"
import { useProfile } from "@/hooks/useProfile"
import { getScenario } from "@/engine/practice"
import { generateScenario } from "@/engine/scenario"
import type { DisasterType, WeatherRisk } from "@/types/weather"
import { DecisionCard } from "./DecisionCard"
import { ConsequenceModal } from "./ConsequenceModal"
import { ScenarioProgress } from "./ScenarioProgress"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

interface ScenarioPlayerProps {
  scenarioId: string
}

function toWeatherRisk(disasterType: string): WeatherRisk {
  const knownTypes: DisasterType[] = ["typhoon", "flood", "heatwave", "thunderstorm", "strongWind", "none"]
  const type = knownTypes.includes(disasterType as DisasterType)
    ? (disasterType as DisasterType)
    : "none"

  return {
    disasterType: type,
    score: type === "none" ? 0 : 8,
    triggers: [],
    rawData: {
      windSpeed: type === "typhoon" || type === "strongWind" ? 140 : 10,
      precipitation: type === "flood" ? 80 : 0,
      feelsLike: type === "heatwave" ? 43 : 28,
      uvIndex: type === "heatwave" ? 10 : 4,
      humidity: type === "heatwave" ? 45 : 80,
    },
  }
}

export function ScenarioPlayer({ scenarioId }: ScenarioPlayerProps) {
  const { profile, isHydrated, hydrate } = useProfile()
  const {
    scenario,
    currentNode,
    currentSession,
    phase,
    start,
    choose,
    next,
    finish,
    performance,
  } = usePractice()

  const router = useRouter()

  useEffect(() => {
    hydrate().catch(() => {})
  }, [hydrate])

  useEffect(() => {
    if (!isHydrated) return
    if (!profile) {
      router.push("/build-profile")
      return
    }

    const baseScenario = getScenario(scenarioId)
    if (!baseScenario) {
      router.push("/practice")
      return
    }

    if (!scenario || scenario.id !== scenarioId) {
      const personalized =
        generateScenario(profile, toWeatherRisk(baseScenario.disasterType)) ?? baseScenario
      start(personalized)
    }
  }, [scenarioId, scenario, start, router, isHydrated, profile])

  if (!isHydrated || !scenario || !currentNode) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-slate-500">Loading scenario...</div>
      </div>
    )
  }

  const handleChoice = (optionId: string) => {
    choose(optionId)
  }

  const handleNext = () => {
    if (phase === "consequence") {
      next()
    }
  }

  const handleFinish = async () => {
    await finish()
    router.push("/practice")
  }

  const lastChoice = currentSession?.choices[currentSession.choices.length - 1]
  const chosenOptionId = lastChoice?.optionId ?? ""

  return (
    <div className="mx-auto max-w-2xl space-y-6 animate-fade-in">
      <ScenarioProgress scenario={scenario} phase={phase} currentNodeId={currentNode.id} />

      {phase === "playing" && (
        <DecisionCard node={currentNode} onChoose={handleChoice} />
      )}

      {phase === "consequence" && (
        <ConsequenceModal
          node={currentNode}
          chosenOptionId={chosenOptionId}
          onNext={handleNext}
        />
      )}

      {phase === "debrief" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-surface-card p-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand/20">
              <span className="text-2xl font-bold text-brand-light">
                {performance}%
              </span>
            </div>
            <h2 className="text-xl font-semibold text-white">Practice Complete</h2>
            <p className="mt-2 text-sm text-slate-400">
              {performance >= 80
                ? "Excellent! You're well-prepared for real emergencies."
                : performance >= 50
                  ? "Good effort — practice again to strengthen your skills."
                  : "Keep practicing — each run builds real intuition."}
            </p>
            <div className="mt-1 text-xs text-slate-500">
              Each correct decision builds muscle memory for real emergencies.
            </div>
          </div>
          <button
            onClick={handleFinish}
            className="w-full rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-600"
          >
            Back to Practice Lobby
          </button>
        </div>
      )}
    </div>
  )
}
