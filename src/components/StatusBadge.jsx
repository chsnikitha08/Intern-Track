// src/components/StatusBadge.jsx
const STATUS_STYLES = {
  'Applied': 'bg-blue-50 text-blue-700 border border-blue-200',
  'Interviewing': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Offer Received': 'bg-sage-muted text-sage-dark border border-sage-light',
  'Rejected': 'bg-red-50 text-red-600 border border-red-200',
  'Withdrawn': 'bg-ink-100 text-ink-400 border border-ink-200',
}

const STATUS_DOTS = {
  'Applied': 'bg-blue-500',
  'Interviewing': 'bg-amber-500',
  'Offer Received': 'bg-sage',
  'Rejected': 'bg-red-500',
  'Withdrawn': 'bg-ink-300',
}

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || 'bg-ink-100 text-ink-500 border border-ink-200'
  const dot = STATUS_DOTS[status] || 'bg-ink-300'

  return (
    <span className={`status-badge ${style}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  )
}
