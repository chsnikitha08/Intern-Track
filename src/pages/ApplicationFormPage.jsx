// src/pages/ApplicationFormPage.jsx
import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApplications } from '../context/ApplicationsContext'

const STATUSES = ['Applied', 'Interviewing', 'Offer Received', 'Rejected', 'Withdrawn']

const EMPTY_FORM = {
  company: '',
  role: '',
  location: '',
  status: 'Applied',
  appliedDate: new Date().toISOString().split('T')[0],
  referral: false,
  referralName: '',
  jobUrl: '',
  notes: '',
}

export default function ApplicationFormPage() {
  const { id } = useParams()
  const isEditing = Boolean(id)
  const navigate = useNavigate()
  const { applications, createApplication, editApplication, loading } = useApplications()

  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Populate form when editing
  useEffect(() => {
    if (isEditing && applications.length > 0) {
      const app = applications.find((a) => a.id === id)
      if (app) {
        let appliedDate = ''
        if (app.appliedDate) {
          const d = app.appliedDate?.toDate ? app.appliedDate.toDate() : new Date(app.appliedDate)
          appliedDate = d.toISOString().split('T')[0]
        }
        setForm({
          company: app.company || '',
          role: app.role || '',
          location: app.location || '',
          status: app.status || 'Applied',
          appliedDate,
          referral: app.referral || false,
          referralName: app.referralName || '',
          jobUrl: app.jobUrl || '',
          notes: app.notes || '',
        })
      }
    }
  }, [isEditing, id, applications])

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setError('')
  }, [])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company and role are required.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const data = {
        ...form,
        appliedDate: form.appliedDate || null,
      }
      if (isEditing) {
        await editApplication(id, data)
      } else {
        await createApplication(data)
      }
      navigate('/applications')
    } catch (err) {
      setError(err.message || 'Failed to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }, [form, isEditing, id, createApplication, editApplication, navigate])

  return (
    <div className="page-container max-w-2xl animate-fade-in">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-ink-400 hover:text-ink-900 transition-colors mb-6 group"
      >
        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <h1 className="section-title mb-1">
        {isEditing ? 'Edit Application' : 'New Application'}
      </h1>
      <p className="text-sm text-ink-400 mb-7">
        {isEditing ? 'Update the details below.' : 'Track a new internship application.'}
      </p>

      <form onSubmit={handleSubmit} className="card p-7 space-y-5">
        {/* Company + Role */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Company *</label>
            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Google, Stripe, Figma…"
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">Role *</label>
            <input
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="SWE Intern, PM Intern…"
              className="input"
              required
            />
          </div>
        </div>

        {/* Location + Status */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Bengaluru / Remote"
              className="input"
            />
          </div>
          <div>
            <label className="label">Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="input">
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Applied Date + Job URL */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Date Applied</label>
            <input
              name="appliedDate"
              type="date"
              value={form.appliedDate}
              onChange={handleChange}
              className="input"
            />
          </div>
          <div>
            <label className="label">Job Posting URL</label>
            <input
              name="jobUrl"
              type="url"
              value={form.jobUrl}
              onChange={handleChange}
              placeholder="https://…"
              className="input"
            />
          </div>
        </div>

        {/* Referral */}
        <div>
          <label className="flex items-center gap-3 cursor-pointer w-fit">
            <div className="relative">
              <input
                type="checkbox"
                name="referral"
                checked={form.referral}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-ink-200 rounded-full peer-checked:bg-ink-900 transition-colors" />
              <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4 shadow-sm" />
            </div>
            <span className="text-sm font-medium text-ink-700">Got a referral?</span>
          </label>
          {form.referral && (
            <div className="mt-3 animate-fade-up">
              <label className="label">Referral Contact</label>
              <input
                name="referralName"
                value={form.referralName}
                onChange={handleChange}
                placeholder="Name / LinkedIn"
                className="input"
              />
            </div>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="label">Notes</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Interview rounds, contacts, next steps…"
            rows={3}
            className="input resize-none"
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2.5 rounded-xl">
            {error}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
            {saving ? (
              <>
                <span className="w-4 h-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />
                Saving…
              </>
            ) : (
              isEditing ? 'Save Changes' : 'Add Application'
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
