"use client"

import { useProfile } from "@/hooks/useProfile"
import { useRiskCalculation } from "@/hooks/useRiskCalculation"
import { useWeather } from "@/hooks/useWeather"
import { SafetyCard } from "@/components/safety/SafetyCard"
import { CardSkeleton } from "@/components/ui/Skeleton"
import { Button } from "@/components/ui/Button"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function SafetyCardPage() {
  const { profile, isHydrated, hydrate } = useProfile()
  const { personalRisk } = useRiskCalculation()
  const { weatherData, loadLatestCached } = useWeather()
  const router = useRouter()
  const [cacheChecked, setCacheChecked] = useState(false)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  useEffect(() => {
    if (isHydrated && !profile) {
      router.push("/build-profile")
    }
  }, [isHydrated, profile, router])

  useEffect(() => {
    if (!isHydrated || !profile || weatherData || personalRisk || cacheChecked) return

    loadLatestCached().finally(() => setCacheChecked(true))
  }, [isHydrated, profile, weatherData, personalRisk, cacheChecked, loadLatestCached])

  if (!isHydrated) {
    return (
      <main className="min-h-dvh flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Loading...</div>
      </main>
    )
  }

  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-lg px-4 py-8">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <h1 className="mb-6 text-2xl font-bold text-white">Safety Card</h1>

        {profile && personalRisk ? (
          <SafetyCard profile={profile} risk={personalRisk} />
        ) : profile && cacheChecked && !weatherData ? (
          <div className="rounded-2xl border border-slate-800 bg-surface-card p-6">
            <h2 className="text-lg font-semibold text-white">Weather Needed</h2>
            <p className="mt-2 text-sm text-slate-400">
              Generate a weather risk first so Guardian can build a current safety card.
            </p>
            <Link href="/dashboard" className="mt-5 block">
              <Button className="w-full">Open Dashboard</Button>
            </Link>
          </div>
        ) : (
          <CardSkeleton />
        )}
      </div>
    </main>
  )
}
