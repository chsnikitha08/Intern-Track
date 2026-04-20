// src/components/LoadingScreen.jsx
export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-ink-200 border-t-ink-900 rounded-full animate-spin" />
        <p className="text-ink-400 text-sm font-medium tracking-wide">Loading…</p>
      </div>
    </div>
  )
}
