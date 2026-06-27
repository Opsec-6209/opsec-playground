import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
  type ReactNode,
} from 'react'
import type { AppMode, Theme } from '../types'

const MODE_STORAGE_KEY = 'codeplay-mode-v3'
const THEME_STORAGE_KEY = 'codeplay-theme-v3'
const SOUND_STORAGE_KEY = 'codeplay-sound-v3'

const loadInitialMode = (): AppMode => {
  if (typeof window === 'undefined') return 'web'
  try {
    const stored = localStorage.getItem(MODE_STORAGE_KEY)
    if (stored === 'web' || stored === 'code') return stored
  } catch {}
  return 'web'
}

const loadInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light'
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {}
  return 'light'
}

const loadInitialSound = (): boolean => {
  if (typeof window === 'undefined') return true
  try {
    const stored = localStorage.getItem(SOUND_STORAGE_KEY)
    return stored === null ? true : stored === 'true'
  } catch {}
  return true
}

type AppAction =
  | { type: 'SET_MODE'; payload: AppMode }
  | { type: 'TOGGLE_MODE' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_SOUND' }

interface AppState {
  mode: AppMode
  theme: Theme
  soundEnabled: boolean
}

interface AppContextValue extends AppState {
  switchMode: (mode: AppMode) => void
  toggleMode: () => void
  toggleTheme: () => void
  toggleSound: () => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_MODE':
      return { ...state, mode: action.payload }
    case 'TOGGLE_MODE':
      return { ...state, mode: state.mode === 'web' ? 'code' : 'web' }
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }
    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled }
    default:
      return state
  }
}

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, undefined, () => ({
    mode: loadInitialMode(),
    theme: loadInitialTheme(),
    soundEnabled: loadInitialSound(),
  }))

  useEffect(() => {
    localStorage.setItem(MODE_STORAGE_KEY, state.mode)
    document.documentElement.dataset.mode = state.mode
  }, [state.mode])

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, state.theme)
    document.documentElement.classList.remove('theme-dark', 'theme-light')
    document.documentElement.classList.add(`theme-${state.theme}`)
  }, [state.theme])

  useEffect(() => {
    localStorage.setItem(SOUND_STORAGE_KEY, String(state.soundEnabled))
  }, [state.soundEnabled])

  const switchMode = useCallback((mode: AppMode) => dispatch({ type: 'SET_MODE', payload: mode }), [])
  const toggleMode = useCallback(() => dispatch({ type: 'TOGGLE_MODE' }), [])
  const toggleTheme = useCallback(() => dispatch({ type: 'TOGGLE_THEME' }), [])
  const toggleSound = useCallback(() => dispatch({ type: 'TOGGLE_SOUND' }), [])

  const value: AppContextValue = {
    ...state,
    switchMode,
    toggleMode,
    toggleTheme,
    toggleSound,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppMode = (): AppContextValue => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppMode muss innerhalb eines AppProvider verwendet werden')
  return ctx
}
