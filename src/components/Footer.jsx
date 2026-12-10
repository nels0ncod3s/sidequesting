import { useApp } from '../context/appContext'

// mode: which feed the directory should switch to before applying the pill
const BROWSE_LINKS = [
  { label: 'Top 10 curated', pill: 'All 10', mode: 'top10' },
  { label: 'Lagos', pill: 'Lagos', mode: 'all' },
  { label: 'Abuja', pill: 'Abuja', mode: 'all' },
  { label: 'South-South / East', pill: 'South-South / East', mode: 'all' },
  { label: 'Under ₦3k', pill: 'Low Budget (Under ₦3k)', mode: 'all' },
  { label: 'Community added', pill: 'Community Added', mode: 'all' },
]

const YEAR = new Date().getFullYear()

const COLUMN_TITLE = 'font-mono text-[11px] font-bold uppercase tracking-widest text-meadow mb-4'
const LINK =
  'text-sm text-sky-light/70 hover:text-meadow focus-visible:text-meadow transition-colors cursor-pointer text-left'

export default function Footer() {
  const { quests, store, stats, openRoulette, openDrawer, openSubmit, selectPill, setFeedMode } = useApp()

  const communityCount = quests.filter((q) => q.isCommunity).length

  const browse = ({ pill, mode }) => {
    setFeedMode(mode)
    selectPill(pill)
    document.getElementById('directory-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative z-10 px-3 sm:px-5 pb-3 sm:pb-4">
      <div className="relative max-w-[1380px] mx-auto overflow-hidden rounded-[36px] md:rounded-[44px] bg-pine text-sky-light">
        {/* soft meadow + sky glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_88%_0%,rgba(132,204,22,0.22),transparent_50%),radial-gradient(circle_at_0%_100%,rgba(99,184,238,0.14),transparent_45%)]"
        />

        <div className="relative px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
            {/* Brand + numbers */}
            <div className="col-span-2 lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-full bg-sky-light text-pine flex items-center justify-center font-serif italic text-xl">
                  sq
                </span>
                <span className="font-mono text-xs font-bold tracking-widest uppercase">SIDEQUEST // NAIJA</span>
              </div>
              <p className="font-serif italic text-3xl sm:text-4xl leading-[1.05] tracking-tight max-w-sm">
                Small missions for when the usual route gets old.
              </p>

              <dl className="mt-8 grid grid-cols-3 gap-4 max-w-sm">
                {[
                  [quests.length, 'In the archive'],
                  [communityCount, 'From the community'],
                  [stats.completedQuests.length, 'Done by you'],
                ].map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse justify-end gap-1">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-sky-light/55">
                      {label}
                    </dt>
                    <dd className="font-serif italic text-4xl leading-none text-meadow">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Browse */}
            <nav aria-label="Browse sidequests" className="lg:col-span-2 lg:col-start-6">
              <h3 className={COLUMN_TITLE}>Browse</h3>
              <ul className="flex flex-col gap-3">
                {BROWSE_LINKS.map((l) => (
                  <li key={l.label} className="flex">
                    <button type="button" onClick={() => browse(l)} className={LINK}>
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Play */}
            <nav aria-label="Play" className="lg:col-span-2">
              <h3 className={COLUMN_TITLE}>Play</h3>
              <ul className="flex flex-col gap-3">
                <li className="flex">
                  <button type="button" onClick={openRoulette} className={LINK}>
                    Spin the roulette
                  </button>
                </li>
                <li className="flex">
                  <button type="button" onClick={openDrawer} className={LINK}>
                    My quest log
                  </button>
                </li>
                <li className="flex">
                  <button type="button" onClick={openSubmit} className={LINK}>
                    Submit a quest
                  </button>
                </li>
              </ul>
            </nav>

            {/* Progress */}
            <div className="col-span-2 lg:col-span-3 lg:col-start-10">
              <div className="rounded-3xl bg-white/[0.06] border border-white/10 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-light/55 block">
                      YOUR RANK
                    </span>
                    <span className="font-serif italic text-3xl leading-tight">{stats.rank}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-light/55 block">
                      XP
                    </span>
                    <span className="font-mono font-bold text-xl text-meadow">{stats.totalXp}</span>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mt-4">
                  <div
                    className="h-full bg-linear-to-r from-grass to-meadow transition-all duration-500"
                    style={{ width: `${stats.pct}%` }}
                  />
                </div>
                <p className="font-mono text-[11px] text-sky-light/65 mt-2.5">{stats.hint}</p>

                <button
                  type="button"
                  onClick={openDrawer}
                  className="mt-5 w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-meadow hover:bg-sky-light text-pine font-sans font-bold text-sm transition-colors cursor-pointer active:scale-95"
                >
                  <span>Open quest log</span>
                  <span className="px-2 py-0.5 rounded-full bg-pine text-white font-mono text-[11px]">
                    {store.acceptedIds.length} active
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-sky-light/55">
            <span>© {YEAR} Sidequest // Naija — touch grass across Nigeria</span>
            <button type="button" onClick={backToTop} className="hover:text-meadow transition-colors cursor-pointer">
              Back to top ↑
            </button>
          </div>
        </div>

        {/* Oversized wordmark, cropped by the frame */}
        <div
          aria-hidden="true"
          className="relative select-none text-center font-serif italic whitespace-nowrap leading-[0.8] tracking-tight text-[clamp(4rem,22vw,19rem)] text-meadow/[0.14] pt-8 -mb-[0.1em]"
        >
          Sidequest
        </div>
      </div>
    </footer>
  )
}
