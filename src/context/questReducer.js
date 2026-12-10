export const STORAGE_KEY = 'sidequest_naija_v2'

export const initialQuestState = {
  communityQuests: [], // user-submitted quests, newest first
  featuredId: 'sq-daily',
  acceptedIds: [],
  completedIds: [],
  upvotedIds: [],
  checkedRules: {},
  bonusXp: 0,
}

const arr = (v) => (Array.isArray(v) ? v : [])

export function loadQuestState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialQuestState
    const p = JSON.parse(raw)
    if (!p || typeof p !== 'object') return initialQuestState
    return {
      communityQuests: arr(p.communityQuests),
      featuredId: typeof p.featuredId === 'string' ? p.featuredId : initialQuestState.featuredId,
      acceptedIds: arr(p.acceptedIds),
      completedIds: arr(p.completedIds),
      upvotedIds: arr(p.upvotedIds),
      checkedRules: p.checkedRules && typeof p.checkedRules === 'object' ? p.checkedRules : {},
      bonusXp: Number.isFinite(p.bonusXp) ? p.bonusXp : 0,
    }
  } catch {
    return initialQuestState
  }
}

export function saveQuestState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage full or unavailable (private mode) — the app still works, it just won't persist.
  }
}

const toggle = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

export function questReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_ACCEPT':
      if (state.completedIds.includes(action.id)) return state
      return { ...state, acceptedIds: toggle(state.acceptedIds, action.id) }

    case 'ACCEPT':
      if (state.acceptedIds.includes(action.id) || state.completedIds.includes(action.id)) {
        return state
      }
      return { ...state, acceptedIds: [...state.acceptedIds, action.id] }

    case 'COMPLETE':
      if (state.completedIds.includes(action.id)) return state
      return {
        ...state,
        acceptedIds: state.acceptedIds.filter((x) => x !== action.id),
        completedIds: [...state.completedIds, action.id],
      }

    case 'TOGGLE_UPVOTE':
      return { ...state, upvotedIds: toggle(state.upvotedIds, action.id) }

    case 'TOGGLE_RULE':
      return {
        ...state,
        checkedRules: { ...state.checkedRules, [action.key]: !state.checkedRules[action.key] },
      }

    case 'SET_FEATURED':
      return { ...state, featuredId: action.id }

    case 'SUBMIT':
      return {
        ...state,
        communityQuests: [action.quest, ...state.communityQuests],
        upvotedIds: [...state.upvotedIds, action.quest.id], // authors upvote their own quest
        bonusXp: state.bonusXp + 200,
      }

    default:
      return state
  }
}
