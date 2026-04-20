// src/App.jsx
import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ApplicationsProvider } from './context/ApplicationsContext'
import LoadingScreen from './components/LoadingScreen'
import { firebaseConfigError } from './services/firebase'

// Lazy-loaded pages for performance
const LoginPage = lazy(() => import('./pages/LoginPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const ApplicationsPage = lazy(() => import('./pages/ApplicationsPage'))
const ApplicationFormPage = lazy(() => import('./pages/ApplicationFormPage'))
const Layout = lazy(() => import('./components/Layout'))

function ConfigErrorScreen() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white border border-red-200 rounded-3xl shadow-sm p-8">
        <p className="text-xs font-semibold text-red-600 uppercase tracking-[0.2em] mb-3">
          Setup Required
        </p>
        <h1 className="font-display text-3xl font-bold text-ink-900 mb-3">
          Firebase config is missing
        </h1>
        <p className="text-sm text-ink-500 leading-relaxed mb-4">
          The app cannot start until your local <code>.env</code> file contains the Firebase values.
        </p>
        <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 text-sm text-red-700 font-mono break-words">
          {firebaseConfigError}
        </div>
        <div className="mt-5 text-sm text-ink-600 space-y-2">
          <p>Create a <code>.env</code> file in the project root with:</p>
          <pre className="bg-ink-50 border border-ink-100 rounded-2xl p-4 overflow-x-auto text-xs text-ink-700">
{`VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...`}
          </pre>
          <p>Then restart the Vite dev server.</p>
        </div>
      </div>
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace />
  return children
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (user) return <Navigate to="/dashboard" replace />
  return children
}

function AppRoutes() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <ApplicationsProvider>
                <Layout />
              </ApplicationsProvider>
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="applications" element={<ApplicationsPage />} />
          <Route path="applications/new" element={<ApplicationFormPage />} />
          <Route path="applications/edit/:id" element={<ApplicationFormPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  if (firebaseConfigError) {
    return <ConfigErrorScreen />
  }

  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
