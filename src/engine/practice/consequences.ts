import type { PracticeSession, Consequence } from "@/types/practice"

export function evaluateConsequence(
  session: PracticeSession,
  scenario: { nodes: { id: string; options: { id: string; isOptimal: boolean }[] }[] }
): Consequence {
  let totalDelta = 0
  let optimalCount = 0
  let totalChoices = 0

  for (const choice of session.choices) {
    const node = scenario.nodes.find((n) => n.id === choice.nodeId)
    if (!node) continue
    const option = node.options.find((o) => o.id === choice.optionId)
    if (!option) continue
    totalChoices++
    if (option.isOptimal) optimalCount++
  }

  const performanceScore = totalChoices > 0 ? Math.round((optimalCount / totalChoices) * 100) : 0

  const feedback = buildDebriefFeedback(performanceScore, optimalCount, totalChoices)

  return {
    feedback,
    riskDelta: totalDelta,
    newFact: `You made ${optimalCount} out of ${totalChoices} optimal decisions.`,
  }
}

export function calculatePerformance(optimalChoices: number, totalChoices: number): number {
  if (totalChoices === 0) return 0
  return Math.round((optimalChoices / totalChoices) * 100)
}

function buildDebriefFeedback(score: number, optimal: number, total: number): string {
  if (score >= 80) return `Excellent! You made ${optimal}/${total} optimal decisions. You're well-prepared for real emergencies.`
  if (score >= 50) return `Good effort — ${optimal}/${total} optimal. Review the missed decisions to strengthen your preparedness.`
  return `You made ${optimal}/${total} optimal decisions. Practice again — each run builds real disaster intuition.`
}
