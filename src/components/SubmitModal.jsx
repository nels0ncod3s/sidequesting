import { useState } from 'react'
import { useApp } from '../context/appContext'
import { BUDGET_OPTIONS, CATEGORY_OPTIONS, CITY_OPTIONS } from '../data/quests'
import CloseButton from './CloseButton'

const INITIAL_FORM = {
  title: '',
  city: 'Lagos',
  category: 'Social',
  budget: '₦2,000 - ₦5,000',
  chaos: 2,
  description: '',
  author: '',
}

const LABEL = 'block font-mono text-xs font-bold uppercase tracking-wider text-pine/75 mb-1.5'
const FIELD =
  'w-full px-4 py-3 rounded-2xl bg-white/90 border border-pine/15 focus:border-grass text-pine placeholder:text-pine/40 focus:outline-none text-sm'

export default function SubmitModal() {
  const { ui, closeSubmit, submitQuest } = useApp()
  // State lives here (not in the overlay) so a half-written quest survives closing the modal.
  const [form, setForm] = useState(INITIAL_FORM)

  if (!ui.submitOpen) return null

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    submitQuest(form)
    setForm(INITIAL_FORM)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add a Nigerian Sidequest"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pine/45 backdrop-blur-md"
    >
      <div className="relative w-full max-w-xl rounded-[32px] aero-glass-strong overflow-hidden">
        <div className="px-6 sm:px-8 py-5 border-b border-pine/10 flex items-center justify-between bg-white/60">
          <div>
            <span className="font-mono text-[10px] font-bold text-grass uppercase tracking-widest block">
              NEW ENTRY // +200 CONTRIBUTOR XP
            </span>
            <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-pine">Add a Nigerian Sidequest</h3>
          </div>
          <CloseButton onClick={closeSubmit} />
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 max-h-[82vh] overflow-y-auto">
          <div>
            <label htmlFor="sq-title" className={LABEL}>
              Quest Title *
            </label>
            <input
              id="sq-title"
              type="text"
              required
              autoFocus
              maxLength={70}
              value={form.title}
              onChange={set('title')}
              placeholder="e.g., Sunset Kayak & Coconut Run at Jabi Lake"
              className={FIELD}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sq-city" className={LABEL}>
                City / State *
              </label>
              <select id="sq-city" value={form.city} onChange={set('city')} className={FIELD}>
                {CITY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sq-category" className={LABEL}>
                Category *
              </label>
              <select id="sq-category" value={form.category} onChange={set('category')} className={FIELD}>
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sq-budget" className={LABEL}>
                Estimated Naira Budget *
              </label>
              <select id="sq-budget" value={form.budget} onChange={set('budget')} className={FIELD}>
                {BUDGET_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className={LABEL}>Chaos / Difficulty (1–5)</span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Chaos level">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={form.chaos === lvl}
                    onClick={() => setForm((f) => ({ ...f, chaos: lvl }))}
                    className={`flex-1 py-2.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
                      form.chaos === lvl
                        ? 'border-pine bg-pine text-white'
                        : 'border-pine/15 bg-white text-pine/70'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="sq-desc" className={LABEL}>
              Quest Description & Step-by-Step Rules *
            </label>
            <textarea
              id="sq-desc"
              required
              rows={3}
              maxLength={300}
              value={form.description}
              onChange={set('description')}
              placeholder="Describe the exact spot, how to get there, and the fun rules to follow..."
              className={`${FIELD} resize-none`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <label htmlFor="sq-author" className={LABEL}>
                Your Handle / Alias
              </label>
              <input
                id="sq-author"
                type="text"
                maxLength={25}
                value={form.author}
                onChange={set('author')}
                placeholder="@lekki_nomad"
                className={`${FIELD} py-2.5`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-2xl bg-pine hover:bg-pine-soft text-white font-sans font-bold text-sm tracking-tight transition-all shadow-lg cursor-pointer active:scale-95"
            >
              Publish Sidequest →
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
