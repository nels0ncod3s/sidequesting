import { useApp } from '../context/appContext'

const FALLBACK_RULES = [
  'Step outside your usual route and commit to the mission.',
  'Capture one mental snapshot without rushing.',
  'Mark completed in your Quest Log to claim XP.',
]

const ACCEPT_BASE =
  'px-6 py-3.5 rounded-2xl text-white font-sans font-bold text-sm tracking-tight flex items-center gap-2'

export default function FeaturedQuest() {
  const { featured: quest, store, toggleAccept, completeQuest, toggleUpvote, toggleRule, cycleFeatured } =
    useApp()

  const isAccepted = store.acceptedIds.includes(quest.id)
  const isCompleted = store.completedIds.includes(quest.id)
  const rules = quest.rules?.length ? quest.rules : FALLBACK_RULES

  let acceptLabel = 'Accept Sidequest'
  let acceptClass = `${ACCEPT_BASE} bg-pine hover:bg-pine-soft transition-all shadow-lg cursor-pointer active:scale-95`
  if (isCompleted) {
    acceptLabel = 'Completed ★'
    acceptClass = `${ACCEPT_BASE} bg-grass shadow-md cursor-default`
  } else if (isAccepted) {
    acceptLabel = 'In Active Quest Log ✓'
    acceptClass = `${ACCEPT_BASE} bg-pine-soft shadow-md cursor-pointer active:scale-95`
  }

  return (
    <div className="aero-glass-strong rounded-[28px] sm:rounded-[34px] p-5 sm:p-8 lg:p-9 max-w-5xl w-full mx-auto">
      {/* Meta strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-pine/10">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
          <span className="px-3 py-1 rounded-full bg-pine text-white">01 // DAILY FEATURED</span>
          <span className="px-3 py-1 rounded-full bg-[#E1F3FF] text-pine border border-cerulean/40">
            📍 {quest.city.toUpperCase()}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#E8F7DF] text-grass border border-grass/30">
            {quest.category.toUpperCase()}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/90 text-pine border border-pine/15">
            {quest.budget} BUDGET
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs font-bold text-pine">
          <span>CHAOS LVL {quest.chaos}/5</span>
          <span className="px-3 py-1 rounded-full bg-meadow/30 text-pine border border-meadow/60">
            +{quest.xp} XP
          </span>
          <button
            type="button"
            onClick={cycleFeatured}
            title="Preview another featured Nigerian quest"
            className="px-2.5 py-1 rounded-full bg-white/80 hover:bg-white text-pine/80 hover:text-pine border border-pine/15 transition-colors cursor-pointer"
          >
            ↻ Shuffle
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Narrative + actions */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl text-pine tracking-tight leading-tight">
            {quest.title}
          </h2>
          <p className="text-sm sm:text-base text-pine/85 leading-relaxed">{quest.description}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button type="button" onClick={() => toggleAccept(quest.id)} className={acceptClass}>
              <span>{acceptLabel}</span>
              <span>→</span>
            </button>

            <button
              type="button"
              onClick={() => completeQuest(quest.id)}
              className="px-5 py-3.5 rounded-2xl bg-[#E8F7DF] hover:bg-meadow/40 text-pine border border-grass/40 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer active:scale-95"
            >
              {isCompleted ? 'XP Claimed ✓' : 'Mark Completed ✓'}
            </button>

            <button
              type="button"
              onClick={() => toggleUpvote(quest.id)}
              className="px-4 py-3.5 rounded-2xl bg-white/85 hover:bg-white text-pine border border-pine/15 font-mono text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              <span className="text-grass">▲</span>
              <span>{quest.upvotes}</span>
            </button>
          </div>
        </div>

        {/* Checklist */}
        <div className="lg:col-span-5 rounded-2xl bg-white/75 border border-white p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-pine/70">
            <span>MISSION CHECKLIST</span>
            <span>{quest.author || '@eko_dawn'}</span>
          </div>
          <div className="space-y-2">
            {rules.map((rule, idx) => {
              const key = `${quest.id}-${idx}`
              const checked = !!store.checkedRules[key]
              return (
                <button
                  key={key}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleRule(key)}
                  className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 hover:bg-white border border-pine/10 cursor-pointer transition-colors select-none"
                >
                  <span
                    className={`w-4 h-4 shrink-0 rounded-md mt-0.5 flex items-center justify-center text-[10px] font-bold border ${
                      checked
                        ? 'bg-grass border-grass text-white'
                        : 'border-pine/30 bg-white text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  <span
                    className={`text-xs sm:text-[13px] leading-snug ${
                      checked ? 'line-through text-pine/50' : 'text-pine/90 font-medium'
                    }`}
                  >
                    {rule}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
