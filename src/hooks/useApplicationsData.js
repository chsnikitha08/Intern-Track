// src/hooks/useApplicationsData.js
import { useEffect } from 'react'
import { useApplications } from '../context/ApplicationsContext'

export function useApplicationsData() {
  const ctx = useApplications()

  useEffect(() => {
    ctx.fetchApplications()
  }, [ctx.fetchApplications])

  return ctx
}
