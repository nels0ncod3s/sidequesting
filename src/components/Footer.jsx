import { useApp } from '../context/appContext'

export default function Footer() {
  const { openRoulette, openDrawer, openSubmit } = useApp()
  const link = 'hover:text-grass font-semibold transition-colors cursor-pointer'

  return (
    <footer className="relative z-10 border-t border-pine/10 bg-white/55 backdrop-blur-md py-8 px-4 sm:px-8">
      <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-pine/70">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-meadow" />
          <span className="font-bold text-pine">SIDEQUEST // NAIJA</span>
          <span>— TOUCH GRASS ACROSS NIGERIA</span>
        </div>
        <div className="flex items-center gap-5">
          <button type="button" onClick={openRoulette} className={link}>
            Roulette
          </button>
          <button type="button" onClick={openDrawer} className={link}>
            Quest Log
          </button>
          <button type="button" onClick={openSubmit} className={link}>
            Submit Quest
          </button>
        </div>
      </div>
    </footer>
  )
}
