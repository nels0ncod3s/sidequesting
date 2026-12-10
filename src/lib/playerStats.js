// Rank ladder: Certified JJC -> Street Explorer -> Lagos/Abuja Regular
//              -> Certified Main Character
export function computePlayerStats(quests, { completedIds, acceptedIds, bonusXp }) {
  const byId = new Map(quests.map((q) => [q.id, q]))
  const completedQuests = completedIds.map((id) => byId.get(id)).filter(Boolean)
  const activeQuests = acceptedIds.map((id) => byId.get(id)).filter(Boolean)

  const totalXp = completedQuests.reduce((sum, q) => sum + (q.xp || 250), 0) + (bonusXp || 0)

  let rank = 'Certified JJC'
  let nextTarget = 300
  let nextRank = 'Street Explorer'

  if (totalXp >= 1600) {
    rank = 'Certified Main Character'
    nextTarget = 3000
    nextRank = 'Naija Legend'
  } else if (totalXp >= 800) {
    rank = 'Lagos/Abuja Regular'
    nextTarget = 1600
    nextRank = 'Certified Main Character'
  } else if (totalXp >= 300) {
    rank = 'Street Explorer'
    nextTarget = 800
    nextRank = 'Lagos/Abuja Regular'
  }

  const pct = Math.min(100, Math.max(8, Math.round((totalXp / nextTarget) * 100)))
  const hint =
    totalXp >= 1600
      ? 'Peak Main Character status unlocked!'
      : `${nextTarget - totalXp} XP until ${nextRank}`

  return { totalXp, rank, pct, hint, activeQuests, completedQuests }
}
