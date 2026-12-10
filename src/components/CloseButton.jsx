export default function CloseButton({ onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      className={`w-9 h-9 rounded-full bg-pine/10 hover:bg-pine/20 flex items-center justify-center text-pine font-bold cursor-pointer ${className}`}
    >
      ✕
    </button>
  )
}
