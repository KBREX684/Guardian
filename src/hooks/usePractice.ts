import { useEffect, useCallback, useMemo } from "react"
import { usePracticeStore } from "@/store/practiceStore"
import type { Scenario } from "@/types/practice"

export function usePractice() {
  const {
    currentSession,
    currentNode,
    scenario,
    phase,
    history,
    startSession,
    makeChoice,
    acknowledgeConsequence,
    endSession,
    getSessionPerformance,
    hydrateHistory,
    goToDebrief,
  } = usePracticeStore()

  useEffect(() => {
    hydrateHistory()
  }, [hydrateHistory])

  const start = useCallback(
    (s: Scenario) => {
      startSession(s)
    },
    [startSession]
  )

  const choose = useCallback(
    (optionId: string) => {
      makeChoice(optionId)
    },
    [makeChoice]
  )

  const next = useCallback(() => {
    acknowledgeConsequence()
  }, [acknowledgeConsequence])

  const finish = useCallback(async () => {
    await endSession()
  }, [endSession])

  const debrief = useCallback(() => {
    goToDebrief()
  }, [goToDebrief])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const performance = useMemo(() => getSessionPerformance(), [getSessionPerformance, currentSession?.choices?.length])

  return {
    currentSession,
    currentNode,
    scenario,
    phase,
    history,
    performance,
    start,
    choose,
    next,
    finish,
    debrief,
  }
}
