import { useApp } from '../context/appContext'

export default function Toast() {
  const { toast } = useApp()

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-60 pointer-events-none transition-all duration-300 ${
        toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="px-5 py-3 rounded-full bg-pine text-white font-mono text-xs font-semibold shadow-2xl flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-meadow" />
        <span>{toast.message}</span>
      </div>
    </div>
  )
}
