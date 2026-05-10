"use client"

import type { VulnerabilityProfile } from "@/types/profile"
import { Badge } from "../ui/Badge"
import { useRouter } from "next/navigation"
import { Button } from "../ui/Button"

interface ProfileCompleteCardProps {
  profile: VulnerabilityProfile
}

export function ProfileCompleteCard({ profile }: ProfileCompleteCardProps) {
  const router = useRouter()

  return (
    <div className="animate-slide-up space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-surface-card p-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-risk-low/20">
          <svg className="h-8 w-8 text-risk-low" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-white">Profile Complete</h2>
        <p className="mt-1 text-sm text-slate-400">
          Your vulnerability score: {profile.overallScore}/100
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {profile.criticalTags.slice(0, 4).map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>
      </div>

      <Button
        size="lg"
        className="w-full"
        onClick={() => router.push("/dashboard")}
      >
        View Your Safety Dashboard
      </Button>
    </div>
  )
}
