import type { PersonalRisk } from "@/types/risk"
import type { VulnerabilityProfile } from "@/types/profile"
import { RiskGauge } from "./RiskGauge"
import { ActionList } from "./ActionList"
import { Users } from "lucide-react"

interface PersonaData {
  name: string
  description: string
  profile: VulnerabilityProfile
  risk: PersonalRisk
}

interface ContrastViewProps {
  personas: PersonaData[]
}

export function ContrastView({ personas }: ContrastViewProps) {
  if (personas.length === 0) return null

  return (
    <div className="rounded-2xl border border-slate-800 bg-surface-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-5 w-5 text-brand-light" />
        <h3 className="text-sm font-medium uppercase tracking-wider text-slate-500">
          Same Weather, Different Risks
        </h3>
      </div>
      <p className="mb-4 text-xs text-slate-400">
        Three people in the same location face different levels of danger based on their personal situation.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {personas.map((persona, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 animate-slide-up"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <h4 className="text-sm font-semibold text-white">{persona.name}</h4>
            <p className="mt-0.5 text-xs text-slate-500">{persona.description}</p>

            <div className="mt-3 flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                  persona.risk.level === "EXTREME"
                    ? "bg-risk-extreme/20 text-risk-extreme"
                    : persona.risk.level === "HIGH"
                      ? "bg-risk-high/20 text-risk-high"
                      : persona.risk.level === "MODERATE"
                        ? "bg-risk-moderate/20 text-risk-moderate"
                        : "bg-risk-low/20 text-risk-low"
                }`}
              >
                {persona.risk.level}
              </span>
              <span className="text-xs text-slate-500">
                Score {persona.risk.dangerScore.toFixed(1)}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap gap-1">
              {persona.profile.criticalTags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex rounded-md bg-slate-800 px-1.5 py-0.5 text-xs text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-3 space-y-1">
              {persona.risk.actions.slice(0, 2).map((action) => (
                <p key={action.id} className="text-xs text-slate-300">
                  {action.priority === "CRITICAL" && "⚡ "}
                  {action.text}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
