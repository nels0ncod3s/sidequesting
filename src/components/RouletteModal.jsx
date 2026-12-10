import { useCallback, useEffect, useRef, useState } from 'react'
import { useApp } from '../context/appContext'
import CloseButton from './CloseButton'

const TICK_MS = 65
const TICKS = 15

const describe = (q, locked = false) => ({
  badge: `📍 ${q.city.toUpperCase()}${locked ? ' // LOCKED IN' : ''}`,
  title: q.title,
  meta: `${q.category.toUpperCase()} • ${q.budget} • +${q.xp} XP`,
})

const pick = (list) => list[Math.floor(Math.random() * list.length)]

// The dialog is mounted only while open, so the spin starts on open and
// the timer is always cleaned up on close.
function RouletteDialog() {
  const { quests, store, closeRoulette, acceptRolled } = useApp()
  const [view, setView] = useState({
    badge: '📍 READY TO SPIN',
    title: 'Let fate pick your next Nigerian detour.',
    meta: '10+ CURATED MISSIONS LOADED',
  })
  const [rolledId, setRolledId] = useState(null)
  const timer = useRef(null)

  const latest = useRef({ quests, completedIds: store.completedIds })
  useEffect(() => {
    latest.current = { quests, completedIds: store.completedIds }
  })

  const spin = useCallback(() => {
    if (timer.current) return // already spinning
    setRolledId(null)
    let ticks = 0
    timer.current = setInterval(() => {
      const { quests: all, completedIds } = latest.current
      setView(describe(pick(all)))
      ticks += 1
      if (ticks >= TICKS) {
        clearInterval(timer.current)
        timer.current = null
        // Prefer quests the player hasn't completed yet
        const pool = all.filter((q) => !completedIds.includes(q.id))
        const winner = pick(pool.length ? pool : all)
        setRolledId(winner.id)
        setView(describe(winner, true))
      }
    }, TICK_MS)
  }, [])

  useEffect(() => {
    spin()
    return () => {
      clearInterval(timer.current)
      timer.current = null
    }
  }, [spin])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sidequest Roulette"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pine/50 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg rounded-[36px] aero-glass-strong p-6 sm:p-10 text-center">
        <CloseButton onClick={closeRoulette} className="absolute top-5 right-5" />

        <span className="font-mono text-xs font-bold uppercase tracking-widest text-grass block mb-1">
          // NAIJA FATE GENERATOR
        </span>
        <h3 className="font-serif italic text-4xl sm:text-5xl text-pine mb-5">Sidequest Roulette</h3>

        <div className="p-6 rounded-3xl bg-white/85 border border-white shadow-inner mb-6 min-h-[175px] flex flex-col items-center justify-center">
          <span className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-[#E1F3FF] text-pine mb-3">
            {view.badge}
          </span>
          <div className="font-sans font-extrabold text-xl sm:text-2xl text-pine mb-2 leading-snug">
            {view.title}
          </div>
          <p className="font-mono text-xs text-pine/65">{view.meta}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={spin}
            className="px-6 py-3.5 rounded-2xl bg-pine hover:bg-pine-soft text-white font-sans font-bold text-sm cursor-pointer active:scale-95"
          >
            🎲 Spin Again
          </button>
          {rolledId && (
            <button
              type="button"
              onClick={() => acceptRolled(rolledId)}
              className="px-6 py-3.5 rounded-2xl bg-meadow hover:bg-grass hover:text-white text-pine font-sans font-bold text-sm transition-colors cursor-pointer active:scale-95"
            >
              Accept This Quest →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function RouletteModal() {
  const { ui } = useApp()
  return ui.rouletteOpen ? <RouletteDialog /> : null
}
