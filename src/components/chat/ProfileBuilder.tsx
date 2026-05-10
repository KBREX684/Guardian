"use client"

import { useProfile } from "@/hooks/useProfile"
import { profileQuestions } from "@/engine/profile"
import { ChatBubble } from "./ChatBubble"
import { ChatInput } from "./ChatInput"
import { ProgressBar } from "../ui/ProgressBar"
import { useEffect, useCallback, useState } from "react"

export function ProfileBuilder() {
  const {
    isBuilding,
    currentQuestionIndex,
    addAnswer,
    startBuild,
    completeProfile,
  } = useProfile()
  const [started, setStarted] = useState(false)

  useEffect(() => {
    startBuild()
    setStarted(true)
  }, [startBuild])

  const question = profileQuestions[currentQuestionIndex]

  const handleSelect = useCallback(
    (value: string) => {
      if (!question) return
      const option = question.options.find((o) => o.value === value)
      if (!option) return

      addAnswer({
        questionId: question.id,
        factorKey: question.factorKey,
        value: option.value,
        score: option.score,
      })

      if (currentQuestionIndex + 1 >= profileQuestions.length) {
        completeProfile()
      }
    },
    [question, currentQuestionIndex, addAnswer, completeProfile]
  )

  if (!started) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-slate-500">Loading...</div>
      </div>
    )
  }

  if (!isBuilding || !question) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-lg text-slate-400">Building your profile...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg space-y-6 animate-fade-in">
      <ProgressBar
        current={currentQuestionIndex + 1}
        total={profileQuestions.length}
      />

      <div className="space-y-4">
        <ChatBubble message={question.text} type="system" />
        <ChatInput options={question.options} onSelect={handleSelect} />
      </div>
    </div>
  )
}
