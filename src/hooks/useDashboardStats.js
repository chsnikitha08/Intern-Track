// src/hooks/useDashboardStats.js
import { useMemo } from 'react'

export function useDashboardStats(applications) {
  return useMemo(() => {
    const total = applications.length
    const byStatus = applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1
      return acc
    }, {})

    const recentActivity = [...applications]
      .sort((a, b) => {
        const aTime = a.updatedAt?.toMillis?.() ?? new Date(a.updatedAt).getTime()
        const bTime = b.updatedAt?.toMillis?.() ?? new Date(b.updatedAt).getTime()
        return bTime - aTime
      })
      .slice(0, 5)

    return {
      total,
      applied: byStatus['Applied'] || 0,
      interviewing: byStatus['Interviewing'] || 0,
      offered: byStatus['Offer Received'] || 0,
      rejected: byStatus['Rejected'] || 0,
      withdrawn: byStatus['Withdrawn'] || 0,
      recentActivity,
    }
  }, [applications])
}
