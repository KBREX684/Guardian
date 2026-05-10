export interface Scenario {
  id: string
  disasterType: string
  title: string
  description: string
  coverImage?: string
  nodes: DecisionNode[]
  startNodeId: string
  estimatedMinutes: number
  difficulty: "easy" | "medium" | "hard"
}

export interface DecisionNode {
  id: string
  scenario: string
  context: string
  question: string
  options: DecisionOption[]
}

export interface DecisionOption {
  id: string
  label: string
  isOptimal: boolean
  consequence: Consequence
  nextNodeId: string | null
}

export interface Consequence {
  feedback: string
  riskDelta: number
  newFact: string
}

export interface PracticeSession {
  id: string
  scenarioId: string
  startedAt: number
  completedAt?: number
  choices: PracticeChoice[]
  completed: boolean
  performanceScore?: number
}

export interface PracticeChoice {
  nodeId: string
  optionId: string
  timestamp: number
}

export type PracticePhase = "idle" | "playing" | "consequence" | "debrief"
