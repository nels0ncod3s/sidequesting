import { useMemo } from 'react'
import { useApp } from '../context/appContext'
import { FILTER_PILLS } from '../data/quests'
import { filterQuests } from '../lib/questFilters'
import QuestCard from './QuestCard'

const TAB_BASE = 'px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer'
const TAB_ON = `${TAB_BASE} bg-pine text-white`
const TAB_OFF = `${TAB_BASE} text-pine/75 hover:text-pine`

export default function QuestDirectory() {
  const { quests, filters, selectPill, setFeedMode, setSearch, setSortBy, resetFilters, openSubmit } =
    useApp()

  const list = useMemo(() => filterQuests(quests, filters), [quests, filters])
  const count = list.length

  return (
    <>
      {/* Header + controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full aero-glass font-mono text-[11px] font-bold uppercase tracking-widest text-grass mb-3">
            <span>🌿 NAIJA ANTI-BOREDOM INDEX</span>
            <span>•</span>
            <span>
              {count} QUEST{count === 1 ? '' : 'S'}
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-pine tracking-tight leading-none">
            The 10{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-6xl text-grass">Nigerian</span>{' '}
            Sidequests
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <div className="inline-flex rounded-2xl aero-glass p-1">
            <button
              type="button"
              onClick={() => setFeedMode('top10')}
              className={filters.feedMode === 'top10' ? TAB_ON : TAB_OFF}
            >
              The Top 10 Curated
            </button>
            <button
              type="button"
              onClick={() => setFeedMode('all')}
              className={filters.feedMode === 'all' ? TAB_ON : TAB_OFF}
            >
              All Quests ({quests.length})
            </button>
          </div>

          <div className="relative flex-1 sm:flex-initial min-w-[200px]">
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search sidequests"
              placeholder="Search Lagos, Suya, Danfo..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl aero-glass text-sm text-pine placeholder:text-pine/45 focus:outline-none focus:ring-2 focus:ring-meadow"
            />
            <svg
              className="w-4 h-4 text-pine/50 absolute left-3 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </div>

          <select
            value={filters.sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort sidequests"
            className="px-3.5 py-2.5 rounded-2xl aero-glass font-mono text-xs font-semibold text-pine focus:outline-none focus:ring-2 focus:ring-meadow cursor-pointer"
          >
            <option value="featured">Sort: Featured 01–10</option>
            <option value="xp">Sort: Highest XP</option>
            <option value="upvotes">Sort: Most Upvoted ▲</option>
          </select>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
        {FILTER_PILLS.map((pill) => (
          <button
            key={pill}
            type="button"
            onClick={() => selectPill(pill)}
            className={`px-4 py-2 rounded-full font-mono text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              filters.pill === pill
                ? 'bg-pine text-white shadow-md'
                : 'aero-glass text-pine/80 hover:text-pine hover:bg-white/90'
            }`}
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Grid / empty state */}
      {count > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {list.map((quest, idx) => (
            <QuestCard
              key={quest.id}
              quest={quest}
              displayNum={
                quest.number && quest.number !== '00' ? quest.number : String(idx + 1).padStart(2, '0')
              }
            />
          ))}
        </div>
      ) : (
        <div className="py-16 px-6 text-center rounded-[32px] aero-glass mt-6">
          <p className="font-serif italic text-3xl text-pine mb-2">
            No Nigerian sidequests match that filter yet.
          </p>
          <p className="text-sm text-pine/70 mb-6">
            Reset your filters or add your own local detour to the archive.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-full bg-pine text-white font-mono text-xs font-bold uppercase cursor-pointer"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={openSubmit}
              className="px-5 py-2.5 rounded-full bg-meadow text-pine font-mono text-xs font-bold uppercase cursor-pointer"
            >
              + Add Quest
            </button>
          </div>
        </div>
      )}
    </>
  )
}
