import type { Scenario } from "@/types/practice"
import { ScenarioCard } from "./ScenarioCard"

interface ScenarioGridProps {
  scenarios: Scenario[]
  onSelect: (scenario: Scenario) => void
}

export function ScenarioGrid({ scenarios, onSelect }: ScenarioGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {scenarios.map((scenario) => (
        <ScenarioCard key={scenario.id} scenario={scenario} onSelect={onSelect} />
      ))}
    </div>
  )
}
