import { useApp } from '../context/appContext'

export default function QuestCard({ quest, displayNum }) {
  const { store, toggleAccept, completeQuest, toggleUpvote, openDetail } = useApp()

  const isAccepted = store.acceptedIds.includes(quest.id)
  const isCompleted = store.completedIds.includes(quest.id)
  const isUpvoted = store.upvotedIds.includes(quest.id)

  return (
    <article className="quest-card group relative rounded-[30px] aero-glass p-6 sm:p-7 flex flex-col justify-between gap-5">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="font-serif italic text-3xl text-grass leading-none">{displayNum}</span>
            <span className="px-2.5 py-1 rounded-full bg-[#E1F3FF] text-pine font-mono text-[11px] font-bold">
              📍 {quest.city}
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold">
            <span className="px-2.5 py-1 rounded-full bg-[#E8F7DF] text-grass border border-grass/25">
              +{quest.xp} XP
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-pine/75 mb-3">
          <span className="font-bold text-pine">{quest.category}</span>
          <span>•</span>
          <span>{quest.budget}</span>
          {quest.isCommunity && (
            <span className="px-2 py-0.5 rounded-full bg-meadow/30 text-pine font-bold">Community</span>
          )}
        </div>

        <h3 className="font-sans font-extrabold text-xl text-pine group-hover:text-grass transition-colors leading-snug mb-2.5">
          <button type="button" onClick={() => openDetail(quest.id)} className="text-left cursor-pointer">
            {quest.title}
          </button>
        </h3>

        <p className="text-sm text-pine/80 leading-relaxed line-clamp-3">{quest.description}</p>
      </div>

      <div className="pt-4 border-t border-pine/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleUpvote(quest.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-xs transition-all cursor-pointer active:scale-95 ${
              isUpvoted
                ? 'border-grass bg-[#E8F7DF] text-grass font-bold'
                : 'border-pine/15 bg-white/75 text-pine/80 hover:bg-white'
            }`}
          >
            <span>▲</span>
            <span>{quest.upvotes}</span>
          </button>

          <button
            type="button"
            onClick={() => openDetail(quest.id)}
            className="px-3 py-1.5 rounded-full bg-white/75 hover:bg-white border border-pine/15 font-mono text-[11px] font-semibold text-pine/80 transition-colors cursor-pointer"
          >
            Tips
          </button>
        </div>

        <div>
          {isCompleted ? (
            <span className="px-3.5 py-2 rounded-xl bg-[#E8F7DF] text-grass font-mono text-xs font-bold">
              Completed ★
            </span>
          ) : isAccepted ? (
            <button
              type="button"
              onClick={() => completeQuest(quest.id)}
              className="px-3.5 py-2 rounded-xl bg-meadow hover:bg-grass hover:text-white text-pine font-mono text-xs font-bold transition-colors cursor-pointer active:scale-95"
            >
              Complete ✓
            </button>
          ) : (
            <button
              type="button"
              onClick={() => toggleAccept(quest.id)}
              className="px-4 py-2 rounded-xl bg-pine hover:bg-pine-soft text-white font-sans font-bold text-xs transition-all cursor-pointer active:scale-95"
            >
              + Accept
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
