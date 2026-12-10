export const DEFAULT_FILTERS = {
  pill: 'All 10',
  feedMode: 'top10', // 'top10' | 'all'
  search: '',
  sortBy: 'featured', // 'featured' | 'xp' | 'upvotes'
}

const LOW_BUDGET_CEILING = 3000

function matchesPill(q, pill) {
  const city = q.city.toLowerCase()
  switch (pill) {
    case 'Lagos':
      return (
        city.includes('lagos') ||
        city.includes('lekki') ||
        city.includes('surulere') ||
        q.region === 'Lagos'
      )
    case 'Abuja':
      return city.includes('abuja') || q.region === 'Abuja'
    case 'South-South / East':
      return (
        q.region === 'South-South / East' ||
        city.includes('port harcourt') ||
        city.includes('enugu') ||
        city.includes('asaba')
      )
    case 'Low Budget (Under ₦3k)':
      return Number.isFinite(q.budgetMax) && q.budgetMax <= LOW_BUDGET_CEILING
    case 'Main Character':
      return q.category === 'Main Character' || q.region === 'Main Character' || q.xp >= 450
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

  if (sortBy === 'xp') list.sort((a, b) => b.xp - a.xp)
  else if (sortBy === 'upvotes') list.sort((a, b) => b.upvotes - a.upvotes)

  return list
}
