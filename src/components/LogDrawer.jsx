import { useApp } from '../context/appContext'
import CloseButton from './CloseButton'

export default function LogDrawer() {
  const { ui, stats, closeDrawer, completeQuest } = useApp()
  const open = ui.drawerOpen
  const { totalXp, rank, pct, hint, activeQuests, completedQuests } = stats

  return (
    <>
      {open && <div onClick={closeDrawer} className="fixed inset-0 z-50 bg-pine/40 backdrop-blur-xs" />}

      <aside
        aria-label="My Quest Log"
        inert={!open}
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md aero-glass-strong border-l border-white shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-pine/10 flex items-center justify-between bg-white/60">
          <div>
            <span className="font-mono text-[10px] font-bold text-grass uppercase tracking-widest block">
              PLAYER DOSSIER
            </span>
            <h3 className="font-sans font-extrabold text-2xl text-pine">My Quest Log</h3>
          </div>
          <CloseButton onClick={closeDrawer} />
        </div>

        {/* Rank & XP */}
        <div className="p-6 border-b border-pine/10 bg-white/45">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="font-mono text-[10px] font-bold text-pine/60 uppercase block">NAIJA RANK</span>
              <span className="font-serif italic text-3xl text-pine">{rank}</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-[10px] font-bold text-pine/60 uppercase block">TOTAL XP</span>
              <span className="font-mono font-bold text-xl text-grass">{totalXp} XP</span>
            </div>
          </div>

          <div className="w-full h-2.5 rounded-full bg-pine/10 overflow-hidden mt-3">
            <div
              className="h-full bg-linear-to-r from-grass to-meadow transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="font-mono text-[11px] text-pine/70 mt-2">{hint}</p>
        </div>

        {/* Lists */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-pine/70 mb-3 flex items-center justify-between">
              <span>Active Sidequests</span>
              <span className="px-2 py-0.5 rounded-full bg-pine text-white text-[10px]">
                {activeQuests.length}
              </span>
            </h4>
            <div className="space-y-2.5">
              {activeQuests.length === 0 ? (
                <div className="p-4 rounded-2xl bg-white/60 border border-dashed border-pine/20 text-center font-mono text-xs text-pine/60">
                  No active sidequests yet. Accept one from the meadow or spin the roulette.
                </div>
              ) : (
                activeQuests.map((q) => (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-2xl bg-white/85 border border-white flex items-center justify-between gap-3 shadow-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold text-grass block">
                        📍 {q.city} • +{q.xp} XP
                      </span>
                      <p className="font-sans font-bold text-sm text-pine truncate">{q.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => completeQuest(q.id)}
                      className="shrink-0 px-3 py-1.5 rounded-xl bg-meadow text-pine font-mono text-[11px] font-bold cursor-pointer"
                    >
                      Done ✓
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-pine/70 mb-3 flex items-center justify-between">
              <span>Completed Archive</span>
              <span className="px-2 py-0.5 rounded-full bg-grass/20 text-grass text-[10px]">
                {completedQuests.length}
              </span>
            </h4>
            <div className="space-y-2">
              {completedQuests.length === 0 ? (
                <p className="font-mono text-xs text-pine/55">Complete a quest to log your first Naija memory.</p>
              ) : (
                completedQuests.map((q) => (
                  <div
                    key={q.id}
                    className="p-3 rounded-xl bg-white/60 border border-white flex items-center justify-between gap-3"
                  >
                    <span className="text-xs font-semibold text-pine/75 line-through truncate">{q.title}</span>
                    <span className="font-mono text-[11px] font-bold text-grass shrink-0">+{q.xp} XP</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
