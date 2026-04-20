// src/pages/DashboardPage.jsx
import { useAuth } from '../context/AuthContext'
import { useApplicationsData } from '../hooks/useApplicationsData'
import { useDashboardStats } from '../hooks/useDashboardStats'
import { useMemo } from 'react'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { Link } from 'react-router-dom'

function formatDate(val) {
  if (!val) return ''
  const d = val?.toDate ? val.toDate() : new Date(val)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { applications, loading } = useApplicationsData()
  const stats = useDashboardStats(applications)

  const firstName = useMemo(
    () => user?.displayName?.split(' ')[0] || 'there',
    [user]
  )

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  if (loading) {
    return (
      <div className="page-container">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-ink-100 rounded-xl w-64" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 bg-ink-100 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm text-ink-400 font-medium mb-1">{greeting},</p>
          <h1 className="section-title text-3xl">{firstName} 👋</h1>
          <p className="text-sm text-ink-400 mt-1">
            {stats.total === 0
              ? 'Start tracking your first application below.'
              : `You've tracked ${stats.total} application${stats.total > 1 ? 's' : ''} so far.`}
          </p>
        </div>
        <Link to="/applications/new" className="btn-primary flex items-center gap-2 shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Application
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
        <StatCard
          label="Total"
          value={stats.total}
          accent="bg-ink-900"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
        />
        <StatCard
          label="Interviewing"
          value={stats.interviewing}
          accent="bg-amber-warm"
          sub={stats.total ? `${Math.round((stats.interviewing / stats.total) * 100)}% of total` : undefined}
        />
        <StatCard
          label="Offers"
          value={stats.offered}
          accent="bg-sage"
          sub={stats.offered > 0 ? '🎉 Congrats!' : 'Keep going!'}
        />
        <StatCard
          label="Rejected"
          value={stats.rejected}
          accent="bg-coral"
          sub={stats.total ? `${Math.round((stats.rejected / stats.total) * 100)}% rejection rate` : undefined}
        />
      </div>

      {/* Bottom row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent activity */}
        <div className="lg:col-span-2 card p-6">
          <h2 className="font-display text-lg font-bold text-ink-900 mb-4">Recent Activity</h2>
          {stats.recentActivity.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-3xl mb-3">📭</p>
              <p className="text-sm text-ink-400">No applications yet.</p>
              <Link to="/applications/new" className="text-sm text-ink-900 font-semibold hover:underline underline-offset-2 mt-2 inline-block">
                Add your first one →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.recentActivity.map((app) => (
                <div key={app.id} className="flex items-center gap-4 py-2 border-b border-ink-50 last:border-0">
                  <div className="w-9 h-9 rounded-xl bg-ink-50 flex items-center justify-center text-sm font-bold text-ink-400 shrink-0 uppercase">
                    {app.company?.[0] ?? '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-900 truncate">{app.role}</p>
                    <p className="text-xs text-ink-400 truncate">{app.company}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <StatusBadge status={app.status} />
                    <span className="text-[10px] text-ink-300 font-mono">{formatDate(app.updatedAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {applications.length > 5 && (
            <Link to="/applications" className="mt-4 inline-block text-sm text-ink-500 hover:text-ink-900 font-medium transition-colors">
              View all {applications.length} applications →
            </Link>
          )}
        </div>

        {/* Quick links */}
        <div className="space-y-4">
          <div className="card p-6">
            <h2 className="font-display text-lg font-bold text-ink-900 mb-2">Keep the momentum going</h2>
            <p className="text-sm text-ink-400 leading-relaxed">
              Stay consistent with your applications, update statuses after every response, and keep your notes in one place.
            </p>
          </div>

          <div className="card p-5 space-y-3">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-widest">Quick Actions</p>
            <Link to="/applications/new" className="flex items-center gap-3 text-sm text-ink-700 hover:text-ink-900 group">
              <span className="w-7 h-7 rounded-lg bg-ink-50 flex items-center justify-center group-hover:bg-ink-100 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </span>
              New Application
            </Link>
            <Link to="/applications" className="flex items-center gap-3 text-sm text-ink-700 hover:text-ink-900 group">
              <span className="w-7 h-7 rounded-lg bg-ink-50 flex items-center justify-center group-hover:bg-ink-100 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </span>
              View All Applications
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
