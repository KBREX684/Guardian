import type { DecisionNode } from "@/types/practice"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, XCircle, Lightbulb } from "lucide-react"
import React from "react"

interface ConsequenceModalProps {
  node: DecisionNode
  chosenOptionId: string
  onNext: () => void
}

function ConsequenceModalInner({ node, chosenOptionId, onNext }: ConsequenceModalProps) {
  const chosen = node.options.find((o) => o.id === chosenOptionId)

  if (!chosen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-4"
      >
        <div
          className={`rounded-2xl border p-5 ${
            chosen.isOptimal
              ? "border-risk-low/30 bg-risk-low/5"
              : "border-risk-high/30 bg-risk-high/5"
          }`}
        >
          <div className="flex items-center gap-3">
            {chosen.isOptimal ? (
              <CheckCircle className="h-6 w-6 text-risk-low" aria-label="Correct choice" />
            ) : (
              <XCircle className="h-6 w-6 text-risk-high" aria-label="Risky choice" />
            )}
            <div>
              <p
                className={`text-sm font-semibold ${chosen.isOptimal ? "text-risk-low" : "text-risk-high"}`}
              >
                {chosen.isOptimal ? "Good Decision" : "Risky Choice"}
              </p>
              <p className="mt-1 text-sm text-slate-300">
                {chosen.consequence.feedback}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-brand/20 bg-brand/5 p-5">
          <div className="flex items-start gap-3">
            <Lightbulb className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-light" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-brand-light mb-1">
                Did You Know?
              </p>
              <p className="text-sm text-slate-300">
                {chosen.consequence.newFact}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onNext}
          aria-label="Continue to next step"
          className="w-full rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
        >
          Continue
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

export const ConsequenceModal = React.memo(ConsequenceModalInner)
