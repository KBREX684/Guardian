import type { DecisionNode } from "@/types/practice"
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts"
import React from "react"

interface DecisionCardProps {
  node: DecisionNode
  onChoose: (optionId: string) => void
}

function DecisionCardInner({ node, onChoose }: DecisionCardProps) {
  useKeyboardShortcuts(
    node.options.map((opt, i) => ({
      key: String(i + 1),
      handler: () => onChoose(opt.id),
    }))
  )

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="rounded-2xl border border-slate-800/50 bg-slate-900/60 p-4 backdrop-blur-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Scenario
        </p>
        <p className="mt-1 text-sm text-slate-300">{node.scenario}</p>
      </div>

      <div className="glass-card-strong p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-3">
          Context
        </p>
        <p className="text-sm text-slate-300 mb-4">{node.context}</p>

        <p className="text-base font-semibold text-white mb-4">{node.question}</p>

        <div className="space-y-2">
          {node.options.map((opt, i) => (
            <button
              key={opt.id}
              onClick={() => onChoose(opt.id)}
              aria-label={`Option ${opt.id.slice(-1).toUpperCase()}: ${opt.label}`}
              className="group relative w-full overflow-hidden rounded-xl border border-slate-700/50 bg-slate-800/50 px-4 py-3 text-left text-sm text-slate-200 transition-all duration-300 hover:border-brand/50 hover:bg-brand/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10 flex items-center">
                <kbd className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-600 bg-slate-700/50 text-xs font-bold text-slate-400 shadow-sm">
                  {i + 1}
                </kbd>
                {opt.label}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-600">
          Press 1-{node.options.length} to select
        </p>
      </div>
    </div>
  )
}

export const DecisionCard = React.memo(DecisionCardInner)
