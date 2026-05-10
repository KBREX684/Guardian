import type { VulnerabilityFactors, VulnerabilityFactorKey } from "@/types/profile"
import { factorLabels } from "@/engine/profile"

interface ProfileRadarProps {
  factors: VulnerabilityFactors
}

function toPolar(i: number, total: number, value: number, max: number, cx: number, cy: number, r: number) {
  const angle = (i / total) * 2 * Math.PI - Math.PI / 2
  const radius = (value / max) * r
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
    angle,
  }
}

export function ProfileRadar({ factors }: ProfileRadarProps) {
  const keys = Object.keys(factors) as VulnerabilityFactorKey[]
  const cx = 100
  const cy = 100
  const r = 70

  const gridLevels = [0.25, 0.5, 0.75, 1.0]

  const dataPoints = keys.map((key, i) =>
    toPolar(i, keys.length, factors[key], 10, cx, cy, r)
  )

  const pathD = dataPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + "Z"

  const labelPoints = keys.map((_, i) =>
    toPolar(i, keys.length, 1, 1, cx, cy, r + 20)
  )

  return (
    <div className="rounded-2xl border border-slate-800 bg-surface-card p-5">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">
        Vulnerability Profile
      </h3>
      <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[250px]">
        {/* Grid */}
        {gridLevels.map((level, li) => {
          const pts = keys.map((_, i) => {
            const p = toPolar(i, keys.length, 1, 1, cx, cy, r * level)
            return `${p.x},${p.y}`
          })
          return (
            <polygon
              key={li}
              points={pts.join(" ")}
              fill="none"
              stroke="#334155"
              strokeWidth="0.5"
            />
          )
        })}
        {/* Axes */}
        {keys.map((_, i) => {
          const p = toPolar(i, keys.length, 1, 1, cx, cy, r)
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke="#334155"
              strokeWidth="0.5"
            />
          )
        })}
        {/* Data */}
        <polygon points={dataPoints.map((p) => `${p.x},${p.y}`).join(" ")} fill="#3b82f640" stroke="#3b82f6" strokeWidth="1.5" />
        {dataPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="#3b82f6" />
        ))}
        {/* Labels */}
        {labelPoints.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-slate-500 text-[7px]"
          >
            {factorLabels[keys[i]]}
          </text>
        ))}
      </svg>
    </div>
  )
}
