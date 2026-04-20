// src/pages/ApplicationsPage.jsx
import { useState, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useApplicationsData } from '../hooks/useApplicationsData'
import StatusBadge from '../components/StatusBadge'
import ConfirmModal from '../components/ConfirmModal'

const STATUSES = ['All', 'Applied', 'Interviewing', 'Offer Received', 'Rejected', 'Withdrawn']

function formatDate(val) {
  if (!val) return '—'
  const d = val?.toDate ? val.toDate() : new Date(val)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })
}

export default function ApplicationsPage() {
  const { applications, loading, removeApplication } = useApplicationsData()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    let list = applications
    if (filter !== 'All') list = list.filter((a) => a.status === filter)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (a) =>
          a.company?.toLowerCase().includes(q) ||
          a.role?.toLowerCase().includes(q) ||
          a.location?.toLowerCase().includes(q)
      )
    }
    return list
  }, [applications, filter, search])

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await removeApplication(deleteTarget)
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }, [deleteTarget, removeApplication])

  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="section-title">Applications</h1>
          <p className="text-sm text-ink-400 mt-0.5">
            {applications.length} total · {filtered.length} shown
          </p>
        </div>
        <Link to="/applications/new" className="btn-primary flex items-center gap-2 shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add New
        </Link>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search company, role, location…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 shrink-0">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-150
                ${filter === s
                  ? 'bg-ink-900 text-cream'
                  : 'bg-white border border-ink-200 text-ink-500 hover:border-ink-400'
                }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table / Cards */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-16 bg-ink-50 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card py-16 text-center">
          <p className="text-4xl mb-3">{search || filter !== 'All' ? '🔍' : '📭'}</p>
          <p className="text-ink-500 font-medium">
            {search || filter !== 'All' ? 'No matching applications.' : 'No applications yet.'}
          </p>
          {!search && filter === 'All' && (
            <Link to="/applications/new" className="mt-3 inline-block btn-primary text-sm">
              Track your first application
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-100 bg-ink-50/50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-ink-400 uppercase tracking-wider">Company</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-ink-400 uppercase tracking-wider">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-ink-400 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-ink-400 uppercase tracking-wider">Applied</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-ink-400 uppercase tracking-wider">Referral</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-50">
                {filtered.map((app) => (
                  <tr key={app.id} className="hover:bg-ink-50/50 transition-colors group">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-ink-100 flex items-center justify-center text-xs font-bold text-ink-500 uppercase shrink-0">
                          {app.company?.[0] ?? '?'}
                        </div>
                        <div>
                          <p className="font-medium text-ink-900">{app.company}</p>
                          {app.location && <p className="text-xs text-ink-400">{app.location}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-ink-700">{app.role}</td>
                    <td className="px-4 py-3.5"><StatusBadge status={app.status} /></td>
                    <td className="px-4 py-3.5 text-ink-400 font-mono text-xs">{formatDate(app.appliedDate)}</td>
                    <td className="px-4 py-3.5">
                      {app.referral
                        ? <span className="text-xs bg-sage-muted text-sage-dark px-2 py-0.5 rounded-full font-medium">Yes</span>
                        : <span className="text-xs text-ink-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          to={`/applications/edit/${app.id}`}
                          className="p-1.5 rounded-lg hover:bg-ink-100 text-ink-400 hover:text-ink-700 transition-colors"
                          title="Edit"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        <button
                          onClick={() => setDeleteTarget(app.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-ink-400 hover:text-coral transition-colors"
                          title="Delete"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((app) => (
              <div key={app.id} className="card p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="font-semibold text-ink-900">{app.company}</p>
                    <p className="text-sm text-ink-500">{app.role}</p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-ink-400">{formatDate(app.appliedDate)}</span>
                  <div className="flex gap-2">
                    <Link to={`/applications/edit/${app.id}`} className="btn-secondary text-xs py-1.5 px-3">Edit</Link>
                    <button onClick={() => setDeleteTarget(app.id)} className="btn-danger text-xs py-1.5 px-3">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Application"
        message="This will permanently remove this application. Are you sure?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
