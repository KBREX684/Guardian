import type { Scenario } from "@/types/practice"
import { typhoonScenario } from "@/engine/practice/scenarios/typhoon"
import { heatwaveScenario } from "@/engine/practice/scenarios/heatwave"
import { floodScenario } from "@/engine/practice/scenarios/flood"

export const scenarioRegistry: Record<string, Scenario> = {
  [typhoonScenario.id]: typhoonScenario,
  [heatwaveScenario.id]: heatwaveScenario,
  [floodScenario.id]: floodScenario,
}

export function getScenario(id: string): Scenario | undefined {
  return scenarioRegistry[id]
}

export function listScenarios(): Scenario[] {
  return Object.values(scenarioRegistry)
}
