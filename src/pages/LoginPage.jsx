// src/pages/LoginPage.jsx
import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { signUp, logIn } from '../services/authService'

export default function LoginPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = useCallback((e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }, [])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'signup') {
        if (!form.name.trim()) { setError('Please enter your name.'); setLoading(false); return }
        await signUp(form.email, form.password, form.name.trim())
      } else {
        await logIn(form.email, form.password)
      }
      navigate('/dashboard')
    } catch (err) {
      const msgs = {
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Password must be at least 6 characters.',
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password.',
        'auth/invalid-credential': 'Incorrect email or password.',
      }
      setError(msgs[err.code] || err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }, [mode, form, navigate])

  const toggleMode = () => {
    setMode((m) => (m === 'login' ? 'signup' : 'login'))
    setError('')
    setForm({ name: '', email: '', password: '' })
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-ink-900 p-12 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Logo */}
        <div>
          <h1 className="font-display text-3xl font-bold text-cream">
            Intern<span className="text-amber-warm">Track</span>
          </h1>
          <p className="text-ink-300 mt-2 text-sm font-mono">Your job hunt, organized</p>
        </div>

        {/* Tagline */}
        <div className="space-y-6">
          <blockquote className="font-display text-3xl italic font-light text-cream leading-relaxed">
            "Track every application. Ace every interview. Land every offer."
          </blockquote>

          <div className="space-y-4">
            {[
              { icon: '📌', text: 'Track all your internship applications in one place' },
              { icon: '📊', text: 'Dashboard insights on your job hunt progress' },
              { icon: '📝', text: 'Keep notes, links, and referrals organized for each role' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm text-ink-300">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-ink-500">Built for students who want a cleaner job search workflow.</p>
      </div>

      {/* Right panel — auth form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-up">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 text-center">
            <h1 className="font-display text-2xl font-bold text-ink-900">
              Intern<span className="text-amber-warm">Track</span>
            </h1>
          </div>

          <div className="card p-8">
            <h2 className="font-display text-2xl font-bold text-ink-900 mb-1">
              {mode === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-sm text-ink-400 mb-7">
              {mode === 'login'
                ? 'Sign in to continue tracking your applications.'
                : 'Start organizing your internship hunt today.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="label">Full Name</label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Alex Johnson"
                    value={form.name}
                    onChange={handleChange}
                    className="input"
                    autoComplete="name"
                    required
                  />
                </div>
              )}

              <div>
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@college.edu"
                  value={form.email}
                  onChange={handleChange}
                  className="input"
                  autoComplete="email"
                  required
                />
              </div>

              <div>
                <label className="label">Password</label>
                <input
                  name="password"
                  type="password"
                  placeholder={mode === 'signup' ? 'Min. 6 characters' : '••••••••'}
                  value={form.password}
                  onChange={handleChange}
                  className="input"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                  minLength={6}
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2.5 rounded-xl">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />
                    {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                  </>
                ) : (
                  mode === 'login' ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>

            <p className="text-center text-sm text-ink-400 mt-6">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={toggleMode}
                className="text-ink-900 font-semibold hover:underline underline-offset-2"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
