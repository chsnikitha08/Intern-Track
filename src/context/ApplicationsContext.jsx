// src/context/ApplicationsContext.jsx
import { createContext, useContext, useCallback, useReducer } from 'react'
import {
  addApplication,
  updateApplication,
  deleteApplication,
  getUserApplications,
} from '../services/applicationService'
import { useAuth } from './AuthContext'

const ApplicationsContext = createContext(null)

const initialState = {
  applications: [],
  loading: false,
  error: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_APPLICATIONS':
      return { ...state, applications: action.payload, loading: false, error: null }
    case 'ADD_APPLICATION':
      return { ...state, applications: [action.payload, ...state.applications] }
    case 'UPDATE_APPLICATION':
      return {
        ...state,
        applications: state.applications.map((a) =>
          a.id === action.payload.id ? action.payload : a
        ),
      }
    case 'DELETE_APPLICATION':
      return {
        ...state,
        applications: state.applications.filter((a) => a.id !== action.payload),
      }
    default:
      return state
  }
}

export function ApplicationsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { user } = useAuth()

  const fetchApplications = useCallback(async () => {
    if (!user) return
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const apps = await getUserApplications(user.uid)
      dispatch({ type: 'SET_APPLICATIONS', payload: apps })
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message })
    }
  }, [user])

  const createApplication = useCallback(
    async (data) => {
      const id = await addApplication(user.uid, data)
      dispatch({
        type: 'ADD_APPLICATION',
        payload: { id, ...data, createdAt: new Date(), updatedAt: new Date() },
      })
      return id
    },
    [user]
  )

  const editApplication = useCallback(async (id, data) => {
    await updateApplication(id, data)
    dispatch({ type: 'UPDATE_APPLICATION', payload: { id, ...data, updatedAt: new Date() } })
  }, [])

  const removeApplication = useCallback(async (id) => {
    await deleteApplication(id)
    dispatch({ type: 'DELETE_APPLICATION', payload: id })
  }, [])

  return (
    <ApplicationsContext.Provider
      value={{
        ...state,
        fetchApplications,
        createApplication,
        editApplication,
        removeApplication,
      }}
    >
      {children}
    </ApplicationsContext.Provider>
  )
}

export function useApplications() {
  const ctx = useContext(ApplicationsContext)
  if (!ctx) throw new Error('useApplications must be used within ApplicationsProvider')
  return ctx
}
