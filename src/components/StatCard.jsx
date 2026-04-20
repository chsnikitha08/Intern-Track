// src/components/StatCard.jsx
export default function StatCard({ label, value, sub, accent, icon }) {
  return (
    <div className={`card p-5 flex flex-col gap-3 relative overflow-hidden`}>
      {accent && (
        <div className={`absolute top-0 left-0 w-full h-1 ${accent} rounded-t-2xl`} />
      )}
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold text-ink-400 uppercase tracking-widest">{label}</p>
        {icon && (
          <span className="text-ink-200">{icon}</span>
        )}
      </div>
      <p className="text-3xl font-display font-bold text-ink-900">{value ?? '—'}</p>
      {sub && <p className="text-xs text-ink-400">{sub}</p>}
    </div>
  )
}
