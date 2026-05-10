import { useCallback } from "react"
import { useProfileStore } from "@/store/profileStore"
import type { Answer } from "@/types/profile"

export function useProfile() {
  const {
    profile,
    isBuilding,
    answers,
    currentQuestionIndex,
    isHydrated,
    addAnswer,
    setCurrentQuestion,
    finishProfile,
    hydrate,
    reset,
  } = useProfileStore()

  const startBuild = useCallback(() => {
    reset()
  }, [reset])

  const completeProfile = useCallback(async () => {
    await finishProfile()
  }, [finishProfile])

  return {
    profile,
    isBuilding,
    answers,
    currentQuestionIndex,
    isHydrated,
    addAnswer,
    setCurrentQuestion,
    startBuild,
    completeProfile,
    hydrate,
    reset,
  }
}
