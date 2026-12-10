import { useApp } from '../context/appContext'
import CloseButton from './CloseButton'

export default function DetailModal() {
  const { ui, quests, store, closeDetail, toggleAccept, completeQuest, pinAsFeatured } = useApp()

  const quest = quests.find((q) => q.id === ui.detailId)
  if (!quest) return null

  const isAccepted = store.acceptedIds.includes(quest.id)
  const isCompleted = store.completedIds.includes(quest.id)

  const acceptLabel = isCompleted ? 'Completed ★' : isAccepted ? 'Remove from Log' : 'Accept Sidequest'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={quest.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pine/45 backdrop-blur-md"
    >
      <div className="relative w-full max-w-2xl rounded-[32px] aero-glass-strong overflow-hidden">
        <div className="px-6 sm:px-8 py-4 border-b border-pine/10 flex items-center justify-between bg-white/65">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
            <span className="px-2.5 py-1 rounded-full bg-pine text-white">QUEST #{quest.number}</span>
            <span className="px-2.5 py-1 rounded-full bg-[#E1F3FF] text-pine">📍 {quest.city.toUpperCase()}</span>
            <span className="px-2.5 py-1 rounded-full bg-[#E8F7DF] text-grass">{quest.category.toUpperCase()}</span>
          </div>
          <CloseButton onClick={closeDetail} />
        </div>

        <div className="p-6 sm:p-8 space-y-5 max-h-[82vh] overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-semibold text-pine/70 mb-2">
              <span>{quest.budget} BUDGET</span>
              <span>•</span>
              <span>CHAOS LVL {quest.chaos}/5</span>
              <span>•</span>
              <span className="text-grass font-bold">+{quest.xp} XP</span>
            </div>
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-pine leading-tight">{quest.title}</h3>
          </div>

          <p className="text-sm sm:text-base text-pine/85 leading-relaxed">{quest.description}</p>

          <div className="p-4 sm:p-5 rounded-2xl bg-white/80 border border-white space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-grass block">
              🇳🇬 STREET-SMART TIPS & VIBE NOTES
            </span>
            <p className="text-sm text-pine/85 leading-relaxed">
              {quest.tips || 'Carry small Naira notes and enjoy the adventure.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-pine/10">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleAccept(quest.id)}
                className="px-6 py-3 rounded-2xl bg-pine hover:bg-pine-soft text-white font-sans font-bold text-sm cursor-pointer active:scale-95"
              >
                {acceptLabel}
              </button>
              {!isCompleted && (
                <button
                  type="button"
                  onClick={() => completeQuest(quest.id)}
                  className="px-5 py-3 rounded-2xl bg-[#E8F7DF] hover:bg-meadow/40 text-pine border border-grass/40 font-mono text-xs font-bold uppercase cursor-pointer active:scale-95"
                >
                  Mark Completed ✓
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => pinAsFeatured(quest.id)}
              className="px-3.5 py-2.5 rounded-xl bg-white/80 hover:bg-white border border-pine/15 font-mono text-xs font-semibold text-pine cursor-pointer"
            >
              Pin as Hero Quest ★
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
