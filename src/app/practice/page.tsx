"use client"

import { useProfile } from "@/hooks/useProfile"
import { usePractice } from "@/hooks/usePractice"
import { listScenarios } from "@/engine/practice"
import { ScenarioGrid } from "@/components/practice/ScenarioGrid"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, History } from "lucide-react"

export default function PracticePage() {
  const { profile, isHydrated, hydrate } = useProfile()
  const { history } = usePractice()
  const router = useRouter()
  const scenarios = listScenarios()

  useEffect(() => {
    hydrate()
  }, [hydrate])

  useEffect(() => {
    if (isHydrated && !profile) {
      router.push("/build-profile")
    }
  }, [isHydrated, profile, router])

  if (!isHydrated) {
    return (
      <main className="min-h-dvh flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Loading...</div>
      </main>
    )
  }

  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <h1 className="mb-2 text-2xl font-bold text-white">Practice Mode</h1>
        <p className="mb-8 text-sm text-slate-400">
          Interactive disaster simulations. Make decisions, see consequences,
          and build real intuition — safely.
        </p>

        <ScenarioGrid
          scenarios={scenarios}
          onSelect={(s) => router.push(`/practice/${s.id}`)}
        />

        {history.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <History className="h-4 w-4 text-slate-500" />
              <h2 className="text-sm font-medium uppercase tracking-wider text-slate-500">
                Recent Sessions
              </h2>
            </div>
            <div className="space-y-2">
              {history.slice(-3).reverse().map((session) => {
                const scenario = scenarios.find((s) => s.id === session.scenarioId)
                return (
                  <div
                    key={session.id}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-surface-card px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {scenario?.title ?? session.scenarioId}
                      </p>
                      <p className="text-xs text-slate-500">
                        {new Date(session.startedAt).toLocaleDateString()}
                      </p>
                    </div>
                    {session.performanceScore !== undefined && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          session.performanceScore >= 80
                            ? "bg-risk-low/20 text-risk-low"
                            : session.performanceScore >= 50
                              ? "bg-risk-moderate/20 text-risk-moderate"
                              : "bg-risk-high/20 text-risk-high"
                        }`}
                      >
                        {session.performanceScore}%
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
