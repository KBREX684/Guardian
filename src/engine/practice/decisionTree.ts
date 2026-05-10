import type { DecisionNode, DecisionOption } from "@/types/practice"

export function getNode(scenario: { nodes: DecisionNode[] }, nodeId: string): DecisionNode | undefined {
  return scenario.nodes.find((n) => n.id === nodeId)
}

export function getOption(node: DecisionNode, optionId: string): DecisionOption | undefined {
  return node.options.find((o) => o.id === optionId)
}

export function traverseTree(
  scenario: { nodes: DecisionNode[] },
  currentNodeId: string,
  chosenOptionId: string
): { nextNode: DecisionNode | null; option: DecisionOption | null; isComplete: boolean } {
  const node = getNode(scenario, currentNodeId)
  if (!node) return { nextNode: null, option: null, isComplete: true }

  const option = getOption(node, chosenOptionId)
  if (!option) return { nextNode: null, option: null, isComplete: true }

  if (option.nextNodeId === null) {
    return { nextNode: null, option, isComplete: true }
  }

  const nextNode = getNode(scenario, option.nextNodeId) ?? null
  return { nextNode, option, isComplete: false }
}
