import { create } from "zustand"
import type { VulnerabilityProfile, Answer } from "@/types/profile"
import { buildProfile } from "@/engine/profile"
import { saveProfile, loadProfile, clearProfile } from "@/lib/db"

interface ProfileStore {
  profile: VulnerabilityProfile | null
  isBuilding: boolean
  answers: Answer[]
  currentQuestionIndex: number
  isHydrated: boolean
  hydrationError: string | null

  addAnswer: (answer: Answer) => void
  goBack: () => void
  setCurrentQuestion: (index: number) => void
  finishProfile: () => Promise<void>
  hydrate: () => Promise<void>
  reset: () => void
}

export const useProfileStore = create<ProfileStore>((set, get) => ({
  profile: null,
  isBuilding: false,
  answers: [],
  currentQuestionIndex: 0,
  isHydrated: false,
  hydrationError: null,

  addAnswer: (answer: Answer) => {
    const current = get().answers
    const filtered = current.filter((a) => a.questionId !== answer.questionId)
    const answers = [...filtered, answer]
    set({ answers, currentQuestionIndex: get().currentQuestionIndex + 1 })
  },

  goBack: () => {
    const idx = get().currentQuestionIndex
    if (idx > 0) {
      set({ currentQuestionIndex: idx - 1 })
    }
  },

  setCurrentQuestion: (index: number) => {
    set({ currentQuestionIndex: index })
  },

  finishProfile: async () => {
    const { answers } = get()
    if (answers.length < 8) return
    const profile = buildProfile(answers)
    await saveProfile(profile)
    set({ profile, isBuilding: false })
  },

  hydrate: async () => {
    try {
      const saved = await loadProfile()
      set({ profile: saved, isHydrated: true })
    } catch {
      set({ isHydrated: true, hydrationError: "Could not load saved profile" })
    }
  },

  reset: async () => {
    await clearProfile().catch(() => {})
    set({
      profile: null,
      isBuilding: true,
      answers: [],
      currentQuestionIndex: 0,
    })
  },
}))
