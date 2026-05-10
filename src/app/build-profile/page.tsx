"use client"

import { useProfile } from "@/hooks/useProfile"
import { ProfileBuilder } from "@/components/chat/ProfileBuilder"
import { ProfileCompleteCard } from "@/components/chat/ProfileCompleteCard"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function BuildProfilePage() {
  const { profile, isBuilding, isHydrated, hydrate } = useProfile()
  const router = useRouter()

  useEffect(() => {
    hydrate()
  }, [hydrate])

  useEffect(() => {
    if (isHydrated && profile && !isBuilding) {
      router.push("/dashboard")
    }
  }, [isHydrated, profile, isBuilding, router])

  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <h1 className="mb-2 text-2xl font-bold text-white">Build Your Profile</h1>
        <p className="mb-8 text-sm text-slate-400">
          Answer a few questions so Guardian can understand your unique situation.
        </p>

        {isHydrated && !profile && <ProfileBuilder />}
        {isHydrated && profile && !isBuilding && (
          <ProfileCompleteCard profile={profile} />
        )}
      </div>
    </main>
  )
}
