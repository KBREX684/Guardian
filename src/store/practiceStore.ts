import { create } from "zustand"
import type {
  Scenario,
  DecisionNode,
  PracticeSession,
  PracticePhase,
  PracticeChoice,
} from "@/types/practice"
import { traverseTree } from "@/engine/practice"
import { calculatePerformance } from "@/engine/practice"
import { savePracticeHistory, loadPracticeHistory } from "@/lib/db"

function countOptimalChoices(session: PracticeSession, scenario: Scenario): number {
  return session.choices.filter((c) => {
    const node = scenario.nodes.find((n) => n.id === c.nodeId)
    const option = node?.options.find((o) => o.id === c.optionId)
    return option?.isOptimal
  }).length
}

interface PracticeStore {
  currentSession: PracticeSession | null
  currentNode: DecisionNode | null
  scenario: Scenario | null
  phase: PracticePhase
  history: PracticeSession[]

  startSession: (scenario: Scenario) => void
  makeChoice: (optionId: string) => void
  acknowledgeConsequence: () => void
  endSession: () => Promise<void>
  getSessionPerformance: () => number
  hydrateHistory: () => Promise<void>
  goToDebrief: () => void
}

let sessionCounter = 0

export const usePracticeStore = create<PracticeStore>((set, get) => ({
  currentSession: null,
  currentNode: null,
  scenario: null,
  phase: "idle",
  history: [],

  startSession: (scenario: Scenario) => {
    const startNode = scenario.nodes.find((n) => n.id === scenario.startNodeId)
    if (!startNode) return

    const session: PracticeSession = {
      id: `session_${Date.now()}_${++sessionCounter}`,
      scenarioId: scenario.id,
      startedAt: Date.now(),
      choices: [],
      completed: false,
    }

    set({
      currentSession: session,
      currentNode: startNode,
      scenario,
      phase: "playing",
    })
  },

  makeChoice: (optionId: string) => {
    const { currentSession, currentNode, scenario } = get()
    if (!currentSession || !currentNode || !scenario) return

    const choice: PracticeChoice = {
      nodeId: currentNode.id,
      optionId,
      timestamp: Date.now(),
    }

    set({
      currentSession: {
        ...currentSession,
        choices: [...currentSession.choices, choice],
      },
      phase: "consequence",
    })
  },

  acknowledgeConsequence: () => {
    const { currentSession, currentNode, scenario } = get()
    if (!currentSession || !currentNode || !scenario) return

    const lastChoice = currentSession.choices[currentSession.choices.length - 1]
    if (!lastChoice) return

    const result = traverseTree(scenario, currentNode.id, lastChoice.optionId)

    if (result.isComplete) {
      set({ phase: "debrief" })
    } else if (result.nextNode) {
      set({ currentNode: result.nextNode, phase: "playing" })
    }
  },

  endSession: async () => {
    const { currentSession, history, scenario } = get()
    if (!currentSession || !scenario) return

    const optimalCount = countOptimalChoices(currentSession, scenario)

    const completed: PracticeSession = {
      ...currentSession,
      completed: true,
      completedAt: Date.now(),
      performanceScore: calculatePerformance(optimalCount, currentSession.choices.length),
    }

    const newHistory = [...history, completed]
    await savePracticeHistory(newHistory)
    set({ history: newHistory, currentSession: null, currentNode: null, scenario: null, phase: "idle" })
  },

  getSessionPerformance: () => {
    const { currentSession, scenario } = get()
    if (!currentSession || !scenario) return 0
    const optimalCount = countOptimalChoices(currentSession, scenario)
    return calculatePerformance(optimalCount, currentSession.choices.length)
  },

  hydrateHistory: async () => {
    const history = await loadPracticeHistory()
    set({ history })
  },

  goToDebrief: () => set({ phase: "debrief" }),
}))
