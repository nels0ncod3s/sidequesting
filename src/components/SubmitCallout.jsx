import { useApp } from '../context/appContext'

export default function SubmitCallout() {
  const { openSubmit, openRoulette } = useApp()

  return (
    <section className="mt-16 sm:mt-20 rounded-[36px] aero-glass-strong p-8 sm:p-12 lg:p-14 relative overflow-hidden">
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-grass block mb-2">
            // OPEN NAIJA ARCHIVE • +200 CONTRIBUTOR XP
          </span>
          <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-pine tracking-tight leading-tight mb-3">
            Know a hidden spot or street ritual that{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl text-grass">cures boredom?</span>
          </h3>
          <p className="text-pine/80 text-base leading-relaxed">
            Whether it’s a secret suya joint in Wuse, a ferry shortcut in Lagos, or a hilltop sunset in
            Jos—add your sidequest to the live archive and earn{' '}
            <span className="font-mono font-bold text-pine">+200 XP</span> immediately.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openSubmit}
            className="px-7 py-4 rounded-2xl bg-pine hover:bg-pine-soft text-white font-sans font-bold text-sm sm:text-base tracking-tight transition-all shadow-xl cursor-pointer active:scale-95"
          >
            + Add Your Sidequest
          </button>
          <button
            type="button"
            onClick={openRoulette}
            className="px-6 py-4 rounded-2xl bg-white/85 hover:bg-white text-pine border border-pine/15 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer active:scale-95"
          >
            🎲 I&apos;m Bored Right Now
          </button>
        </div>
      </div>
    </section>
  )
}
