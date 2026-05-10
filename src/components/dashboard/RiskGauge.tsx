import type { RiskLevel } from "@/types/risk"
import { AnimatedNumber } from "@/components/effects/AnimatedNumber"
import { GlowCard } from "@/components/effects/GlowCard"

const config: Record<RiskLevel, { color: string; bg: string; label: string; glowClass: string }> = {
  LOW: { color: "#22c55e", bg: "#22c55e20", label: "Low Risk", glowClass: "shadow-glow-green" },
  MODERATE: { color: "#eab308", bg: "#eab30820", label: "Moderate", glowClass: "shadow-glow-yellow" },
  HIGH: { color: "#f97316", bg: "#f9731620", label: "High Risk", glowClass: "shadow-glow-orange" },
  EXTREME: { color: "#ef4444", bg: "#ef444420", label: "Extreme", glowClass: "shadow-glow-red" },
}

interface RiskGaugeProps {
  score: number
  level: RiskLevel
  summary: string
}

export function RiskGauge({ score, level, summary }: RiskGaugeProps) {
  const { color, bg, label, glowClass } = config[level]

  const angle = (score / 10) * 180
  const rad = ((180 - angle) * Math.PI) / 180
  const cx = 100
  const cy = 90
  const r = 72
  const x = cx + r * Math.cos(rad)
  const y = cy - r * Math.sin(rad)

  const isHigh = level === "HIGH" || level === "EXTREME"

  return (
    <GlowCard riskLevel={level} className={`p-6 text-center transition-shadow duration-500 ${isHigh ? glowClass : ""}`}>
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">
        Your Risk Level
      </h3>

      <div className="relative mx-auto w-48">
        <svg viewBox="0 0 200 110" className="w-full">
          <defs>
            <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="35%" stopColor="#eab308" />
              <stop offset="65%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M 28 90 A 72 72 0 0 1 172 90"
            fill="none"
            stroke="#1e293b"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {score > 0 && (
            <path
              d={`M 28 90 A 72 72 0 0 1 ${x} ${y}`}
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              filter={isHigh ? "url(#glow)" : undefined}
              className="transition-all duration-1000 ease-out"
            />
          )}
          <text x="100" y="68" textAnchor="middle" className="fill-white text-3xl font-bold">
            <AnimatedNumber value={score} decimals={1} />
          </text>
          <text x="100" y="83" textAnchor="middle" className="fill-slate-400 text-xs">
            / 10
          </text>
        </svg>
      </div>

      <div
        className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium animate-number-pop"
        style={{ backgroundColor: bg, color }}
      >
        {label}
      </div>

      <p className="mt-3 text-sm text-slate-400">{summary}</p>
    </GlowCard>
  )
}
