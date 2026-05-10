import type { ActionItem } from "@/types/risk"
import { AlertTriangle, Shield, Heart, Phone, Home, ChevronRight } from "lucide-react"
import React from "react"

const iconMap: Record<string, React.ElementType> = {
  evacuation: AlertTriangle,
  supply: Shield,
  health: Heart,
  communication: Phone,
  shelter: Home,
}

const priorityStyles: Record<string, string> = {
  CRITICAL: "border-l-risk-extreme bg-risk-extreme/5 hover:bg-risk-extreme/10",
  HIGH: "border-l-risk-high bg-risk-high/5 hover:bg-risk-high/10",
  MEDIUM: "border-l-risk-moderate bg-risk-moderate/5 hover:bg-risk-moderate/10",
  LOW: "border-l-slate-600 bg-slate-800/30 hover:bg-slate-700/30",
}

const priorityGlow: Record<string, string> = {
  CRITICAL: "hover:shadow-[0_0_12px_rgba(239,68,68,0.15)]",
  HIGH: "hover:shadow-[0_0_12px_rgba(249,115,22,0.15)]",
  MEDIUM: "hover:shadow-[0_0_12px_rgba(234,179,8,0.15)]",
  LOW: "",
}

interface ActionListProps {
  actions: ActionItem[]
}

function ActionListInner({ actions }: ActionListProps) {
  if (actions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800/50 bg-slate-900/40 p-6 text-center text-sm text-slate-500 backdrop-blur-sm">
        No urgent actions needed — conditions are stable.
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-slate-800/50 bg-slate-900/40 p-5 backdrop-blur-sm">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">
        Recommended Actions
      </h3>
      <div className="space-y-2">
        {actions.map((action, i) => {
          const Icon = iconMap[action.category] ?? ChevronRight
          return (
            <div
              key={action.id}
              className={`group flex items-start gap-3 rounded-xl border-l-4 px-3 py-3 transition-all duration-300 ${priorityStyles[action.priority]} ${priorityGlow[action.priority]}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400 transition-colors group-hover:text-white" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm text-white">{action.text}</p>
                <p className="mt-0.5 text-xs text-slate-500">{action.rationale}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const ActionList = React.memo(ActionListInner)
