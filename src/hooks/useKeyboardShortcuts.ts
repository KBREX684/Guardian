"use client"

import { useEffect, useState, useCallback } from "react"

export function useKeyboardShortcuts(
  options: { key: string; handler: () => void; enabled?: boolean }[]
) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      for (const opt of options) {
        if (opt.enabled !== false && (key === opt.key.toLowerCase() || key === opt.key)) {
          e.preventDefault()
          opt.handler()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [options])
}
