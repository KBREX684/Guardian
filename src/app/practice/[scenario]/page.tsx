"use client"

import { use } from "react"
import { ScenarioPlayer } from "@/components/practice/ScenarioPlayer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function PracticeScenarioPage({
  params,
}: {
  params: Promise<{ scenario: string }>
}) {
  const { scenario } = use(params)

  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <Link
          href="/practice"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Practice Lobby
        </Link>

        <ScenarioPlayer scenarioId={scenario} />
      </div>
    </main>
  )
}
