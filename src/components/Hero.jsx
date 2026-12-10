import meadowHero from '../assets/meadow-hero.jpg'
import { useApp } from '../context/appContext'
import FeaturedQuest from './FeaturedQuest'

export default function Hero() {
  const { stats, store, openRoulette, openDrawer, openSubmit } = useApp()

  return (
    <div className="relative z-10 px-3 sm:px-5 pt-3 sm:pt-4">
      <section
        aria-label="Sidequest of the Day Hero"
        className="hero-rounded-frame relative max-w-[1380px] mx-auto overflow-hidden bg-linear-to-b from-[#55B0EA] via-[#A9DEFF] to-[#74C638]"
      >
        {/* Static meadow backdrop (gradient above is the fallback while it loads) */}
        <img
          src={meadowHero}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        <div className="relative z-10 flex flex-col justify-between min-h-[760px] lg:min-h-[820px] px-5 sm:px-10 lg:px-14 pt-6 sm:pt-8 pb-8 sm:pb-12">
          {/* Top bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 pb-4">
            <a href="#directory-section" className="flex items-center gap-2.5 group focus:outline-none">
              <span className="w-8 h-8 rounded-full bg-pine text-sky-light flex items-center justify-center font-serif italic text-lg shadow-sm group-hover:scale-105 transition-transform">
                sq
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] sm:text-xs font-bold tracking-wider text-pine uppercase">
                  LAGOS • ABUJA • PH • IBADAN
                </span>
                <span className="font-mono text-[10px] text-pine/70 tracking-widest uppercase">
                  SIDEQUEST // NAIJA
                </span>
              </div>
            </a>

            <div className="hidden xl:flex items-center gap-2 px-4 py-1.5 rounded-full aero-glass font-mono text-[11px] font-semibold tracking-widest text-pine uppercase">
              <span className="w-2 h-2 rounded-full bg-grass" />
              <span>EDITION 026 // CURE YOUR ROUTINE</span>
            </div>

            <nav className="flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={openRoulette}
                className="px-3.5 py-2 rounded-full aero-glass hover:bg-white/90 text-pine font-mono text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <span>🎲</span>
                <span className="hidden sm:inline">Spin Roulette</span>
              </button>

              <button
                type="button"
                onClick={openDrawer}
                className="px-3.5 py-2 rounded-full aero-glass hover:bg-white/90 text-pine font-mono text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <span className="w-2 h-2 rounded-full bg-grass" />
                <span className="font-bold">{stats.totalXp} XP</span>
                <span className="text-pine/30 hidden md:inline">|</span>
                <span className="hidden md:inline text-pine/80">{stats.rank}</span>
                <span className="px-1.5 py-0.5 rounded-full bg-pine text-white text-[10px] font-bold">
                  {store.acceptedIds.length}
                </span>
              </button>

              <button
                type="button"
                onClick={openSubmit}
                className="px-4 sm:px-5 py-2 rounded-full bg-pine hover:bg-pine-soft text-white font-sans font-bold text-xs sm:text-sm tracking-tight transition-all shadow-md cursor-pointer active:scale-95"
              >
                + Submit Quest
              </button>
            </nav>
          </header>

          {/* Title */}
          <div className="my-auto py-6 sm:py-8 text-center max-w-3xl mx-auto">
            <p className="font-sans font-bold text-sm sm:text-base tracking-tight text-pine/85 mb-1">
              escape the routine
            </p>
            <h1 className="font-serif italic text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.94] tracking-tight text-pine drop-shadow-[0_2px_18px_rgba(255,255,255,0.75)]">
              Sidequest of the Day
            </h1>
            <p className="mt-3 font-sans font-semibold text-xs sm:text-sm tracking-wide text-pine/80">
              Curated Real-Life Detours Across Nigeria
            </p>
          </div>

          <FeaturedQuest />
        </div>
      </section>
    </div>
  )
}
