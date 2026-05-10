"use client"

import { useOnlineStatus } from "@/hooks/useOnlineStatus"

export function OfflineBanner() {
  const online = useOnlineStatus()

  if (online) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-risk-moderate animate-offline-line" aria-label="Offline mode" />
  )
}
