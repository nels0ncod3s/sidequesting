import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { AppContext } from './appContext'
import { loadQuestState, questReducer, saveQuestState } from './questReducer'
import { BUDGET_OPTIONS, CURATED_QUESTS, DAILY_FEATURED_QUEST } from '../data/quests'
import { DEFAULT_FILTERS } from '../lib/questFilters'
import { computePlayerStats } from '../lib/playerStats'

const TOAST_MS = 2800

export default function AppProvider({ children }) {
  const [store, dispatch] = useReducer(questReducer, undefined, loadQuestState)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [ui, setUi] = useState({
    submitOpen: false,
    detailId: null,
    rouletteOpen: false,
    drawerOpen: false,
  })
  const [toast, setToast] = useState({ message: '', visible: false })
  const toastTimer = useRef(null)

  // Persist only what the user changed; the curated data stays in code.
  useEffect(() => saveQuestState(store), [store])
  useEffect(() => () => clearTimeout(toastTimer.current), [])

  // Full quest list: daily pick, then community submissions (newest first), then curated.
  // Upvote counts are the base number plus this user's own vote.
  const quests = useMemo(
    () =>
      [DAILY_FEATURED_QUEST, ...store.communityQuests, ...CURATED_QUESTS].map((q) => ({
        ...q,
        upvotes: q.upvotes + (store.upvotedIds.includes(q.id) ? 1 : 0),
      })),
    [store.communityQuests, store.upvotedIds],
  )

  const featured = quests.find((q) => q.id === store.featuredId) || quests[0]
  const stats = useMemo(() => computePlayerStats(quests, store), [quests, store])

  // ---- toast -------------------------------------------------------------
  const showToast = useCallback((message) => {
    setToast({ message, visible: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), TOAST_MS)
  }, [])

  // ---- UI openers / closers ---------------------------------------------
  const openSubmit = () => setUi((u) => ({ ...u, submitOpen: true }))
  const closeSubmit = () => setUi((u) => ({ ...u, submitOpen: false }))
  const openDetail = (id) => setUi((u) => ({ ...u, detailId: id }))
  const closeDetail = () => setUi((u) => ({ ...u, detailId: null }))
  const openRoulette = () => setUi((u) => ({ ...u, rouletteOpen: true }))
  const closeRoulette = () => setUi((u) => ({ ...u, rouletteOpen: false }))
  const openDrawer = () => setUi((u) => ({ ...u, drawerOpen: true }))
  const closeDrawer = () => setUi((u) => ({ ...u, drawerOpen: false }))

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setUi({ submitOpen: false, detailId: null, rouletteOpen: false, drawerOpen: false })
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // ---- quest actions -----------------------------------------------------
  const toggleAccept = (id) => {
    if (store.completedIds.includes(id)) {
      showToast('You already completed this sidequest!')
      return
    }
    const wasAccepted = store.acceptedIds.includes(id)
    dispatch({ type: 'TOGGLE_ACCEPT', id })
    showToast(wasAccepted ? 'Removed from Active Quest Log.' : 'Added to your Active Quest Log!')
  }

  const completeQuest = (id) => {
    const quest = quests.find((q) => q.id === id)
    if (!quest || store.completedIds.includes(id)) return
    dispatch({ type: 'COMPLETE', id })
    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#84CC16', '#4B8F29', '#63B8EE', '#FFFFFF'],
      disableForReducedMotion: true,
    })
    showToast(`Quest Completed! +${quest.xp} XP earned`)
  }

  const toggleUpvote = (id) => {
    const wasUpvoted = store.upvotedIds.includes(id)
    dispatch({ type: 'TOGGLE_UPVOTE', id })
    if (!wasUpvoted) showToast('Upvoted ▲')
  }

  const toggleRule = (key) => dispatch({ type: 'TOGGLE_RULE', key })

  const cycleFeatured = () => {
    const idx = quests.findIndex((q) => q.id === featured.id)
    const next = quests[(idx + 1) % quests.length]
    dispatch({ type: 'SET_FEATURED', id: next.id })
    showToast(`Featured Quest: ${next.title}`)
  }

  const pinAsFeatured = (id) => {
    dispatch({ type: 'SET_FEATURED', id })
    closeDetail()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    showToast('Pinned as Sidequest of the Day ★')
  }

  const acceptRolled = (id) => {
    dispatch({ type: 'ACCEPT', id })
    closeRoulette()
    openDetail(id)
    showToast('Roulette quest accepted!')
  }

  const submitQuest = ({ title, city, category, budget, chaos, description, author }) => {
    let handle = author.trim() || '@naija_explorer'
    if (!handle.startsWith('@')) handle = `@${handle}`
    const budgetOption = BUDGET_OPTIONS.find((o) => o.value === budget)

    const quest = {
      id: `sq-comm-${Date.now()}`,
      number: String(quests.length).padStart(2, '0'),
      title: title.trim(),
      city,
      region: city,
      category,
      budget,
      budgetMax: budgetOption ? budgetOption.max : 1000000,
      chaos,
      xp: 200 + chaos * 50,
      author: handle,
      upvotes: 0, // the author's own upvote is added via upvotedIds
      curatedTop10: false,
      isCommunity: true,
      description: description.trim(),
      tips: 'Community-contributed Nigerian sidequest. Go with good energy and respect local customs.',
      rules: [
        `Follow the step-by-step route shared by ${handle}.`,
        'Stay safe, carry small notes, and enjoy the detour.',
      ],
    }

    dispatch({ type: 'SUBMIT', quest })
    // Show the new quest straight away: clear pill + search, switch to the full archive.
    setFilters((f) => ({ ...DEFAULT_FILTERS, sortBy: f.sortBy, feedMode: 'all' }))
    closeSubmit()
    showToast('Published to Nigeria Archive! +200 Contributor XP')
  }

  // ---- directory filters -------------------------------------------------
  const selectPill = (pill) =>
    setFilters((f) => ({ ...f, pill, feedMode: pill === 'Community Added' ? 'all' : f.feedMode }))
  const setFeedMode = (feedMode) => setFilters((f) => ({ ...f, feedMode }))
  const setSearch = (search) => setFilters((f) => ({ ...f, search }))
  const setSortBy = (sortBy) => setFilters((f) => ({ ...f, sortBy }))
  const resetFilters = () => setFilters(DEFAULT_FILTERS)

  const value = {
    store,
    quests,
    featured,
    stats,
    filters,
    ui,
    toast,
    // ui
    openSubmit,
    closeSubmit,
    openDetail,
    closeDetail,
    openRoulette,
    closeRoulette,
    openDrawer,
    closeDrawer,
    // quest actions
    toggleAccept,
    completeQuest,
    toggleUpvote,
    toggleRule,
    cycleFeatured,
    pinAsFeatured,
    acceptRolled,
    submitQuest,
    // filters
    selectPill,
    setFeedMode,
    setSearch,
    setSortBy,
    resetFilters,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
