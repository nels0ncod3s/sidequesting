export const DEFAULT_FILTERS = {
  pill: 'All',
  feedMode: 'top10', // 'top10' | 'all'
  search: '',
  sortBy: 'featured', // 'featured' | 'upvotes'
}

const LOW_BUDGET_CEILING = 3000

function matchesPill(q, pill) {
  switch (pill) {
    case 'Low Budget (Under ₦3k)':
      return Number.isFinite(q.budgetMax) && q.budgetMax <= LOW_BUDGET_CEILING
    case 'Main Character':
      return q.category === 'Main Character' || q.region === 'Main Character' || q.chaos >= 4
    case 'Community Added':
      return Boolean(q.isCommunity)
    default:
      return true
  }
}

export function filterQuests(quests, { pill, feedMode, search, sortBy }) {
  let list = [...quests]

  if (feedMode === 'top10') {
    list = list.filter((q) => q.curatedTop10).slice(0, 10)
  }

  list = list.filter((q) => matchesPill(q, pill))

  const term = search.trim().toLowerCase()
  if (term) {
    list = list.filter(
      (q) =>
        q.title.toLowerCase().includes(term) ||
        q.city.toLowerCase().includes(term) ||
        q.category.toLowerCase().includes(term) ||
        q.description.toLowerCase().includes(term),
    )
  }

  if (sortBy === 'upvotes') list.sort((a, b) => b.upvotes - a.upvotes)

  return list
}
