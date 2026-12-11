// Resolves the player's accepted / completed ids into quest objects.
export function computeQuestLog(quests, { completedIds, acceptedIds }) {
  const byId = new Map(quests.map((q) => [q.id, q]))
  return {
    activeQuests: acceptedIds.map((id) => byId.get(id)).filter(Boolean),
    completedQuests: completedIds.map((id) => byId.get(id)).filter(Boolean),
  }
}
