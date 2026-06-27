import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import type {
  ConsoleLog,
  EditorAction,
  EditorState,
  PreviewStats,
  Tab,
} from '../types'
import { DEFAULT_STATE, STORAGE_KEY, LEGACY_KEYS } from '../constants/defaults'

const editorReducer = (state: EditorState, action: EditorAction): EditorState => {
  switch (action.type) {
    case 'SET_HTML':
      return { ...state, html: action.payload }
    case 'SET_CSS':
      return { ...state, css: action.payload }
    case 'SET_JS':
      return { ...state, js: action.payload }
    case 'SET_TAB':
      return { ...state, activeTab: action.payload }
    case 'LOAD_STATE':
      return action.payload
    case 'RESET':
      return { ...DEFAULT_STATE, theme: state.theme }
    default:
      return state
  }
}

const initialPreviewStats: PreviewStats = {
  renderTimeMs: 0,
  hasErrors: false,
  lastSaved: null,
  hasEdited: false,
}

const loadInitialState = (): EditorState => {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    LEGACY_KEYS.forEach((k) => localStorage.removeItem(k))
  } catch {}
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored) as EditorState
      return {
        ...DEFAULT_STATE,
        ...parsed,
        html: parsed.html ?? DEFAULT_STATE.html,
        css: parsed.css ?? DEFAULT_STATE.css,
        js: parsed.js ?? DEFAULT_STATE.js,
        activeTab: (parsed.activeTab as Tab) ?? DEFAULT_STATE.activeTab,
        theme: parsed.theme ?? DEFAULT_STATE.theme,
      }
    }
  } catch (err) {
    console.warn('Fehler beim Laden des States:', err)
  }
  return DEFAULT_STATE
}

interface EditorContextValue {
  state: EditorState
  previewStats: PreviewStats
  consoleLogs: ConsoleLog[]
  setHtml: (v: string) => void
  setCss: (v: string) => void
  setJs: (v: string) => void
  setActiveTab: (tab: Tab) => void
  reset: () => void
  addLog: (log: Omit<ConsoleLog, 'id' | 'time'>) => void
  clearLogs: () => void
  setRenderTime: (ms: number) => void
  setHasError: (hasError: boolean) => void
  markSaved: () => void
  markEdited: () => void
  resetPreview: () => void
}

const EditorContext = createContext<EditorContextValue | undefined>(undefined)

let logIdCounter = 0
const nextLogId = () => ++logIdCounter

type LogsAction =
  | { type: 'add'; payload: ConsoleLog }
  | { type: 'clear' }

const logsReducer = (logs: ConsoleLog[], action: LogsAction): ConsoleLog[] => {
  if (action.type === 'add') return [...logs, action.payload].slice(-200)
  if (action.type === 'clear') return []
  return logs
}

type StatsAction =
  | { type: 'renderTime'; payload: number }
  | { type: 'error'; payload: boolean }
  | { type: 'saved' }
  | { type: 'edited' }
  | { type: 'reset' }

const statsReducer = (stats: PreviewStats, action: StatsAction): PreviewStats => {
  switch (action.type) {
    case 'renderTime':
      return { ...stats, renderTimeMs: action.payload }
    case 'error':
      return { ...stats, hasErrors: action.payload }
    case 'saved':
      return { ...stats, lastSaved: Date.now() }
    case 'edited':
      return { ...stats, hasEdited: true }
    case 'reset':
      return initialPreviewStats
    default:
      return stats
  }
}

export const EditorProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(editorReducer, undefined, loadInitialState)
  const [consoleLogs, dispatchLogs] = useReducer(logsReducer, [])
  const [previewStats, dispatchStats] = useReducer(statsReducer, initialPreviewStats)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        const toSave = {
          html: state.html,
          css: state.css,
          js: state.js,
          activeTab: state.activeTab,
          theme: state.theme,
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
        dispatchStats({ type: 'saved' })
      } catch (err) {
        console.warn('Fehler beim Speichern:', err)
      }
    }, 800)
    return () => clearTimeout(timeoutId)
  }, [state])

  const addLog = useCallback(
    (log: Omit<ConsoleLog, 'id' | 'time'>) => {
      const newLog: ConsoleLog = { ...log, id: nextLogId(), time: Date.now() }
      dispatchLogs({ type: 'add', payload: newLog })
      if (log.method === 'error') {
        dispatchStats({ type: 'error', payload: true })
      }
    },
    []
  )

  const clearLogs = useCallback(() => dispatchLogs({ type: 'clear' }), [])
  const setRenderTime = useCallback(
    (ms: number) => dispatchStats({ type: 'renderTime', payload: ms }),
    []
  )
  const setHasError = useCallback(
    (b: boolean) => dispatchStats({ type: 'error', payload: b }),
    []
  )
  const markSaved = useCallback(() => dispatchStats({ type: 'saved' }), [])
  const markEdited = useCallback(() => dispatchStats({ type: 'edited' }), [])
  const resetPreview = useCallback(() => {
    dispatchStats({ type: 'reset' })
    dispatchLogs({ type: 'clear' })
  }, [])

  const value: EditorContextValue = {
    state,
    previewStats,
    consoleLogs,
    setHtml: (v) => {
      dispatch({ type: 'SET_HTML', payload: v })
      markEdited()
    },
    setCss: (v) => {
      dispatch({ type: 'SET_CSS', payload: v })
      markEdited()
    },
    setJs: (v) => {
      dispatch({ type: 'SET_JS', payload: v })
      markEdited()
    },
    setActiveTab: (tab) => dispatch({ type: 'SET_TAB', payload: tab }),
    reset: () => {
      dispatch({ type: 'RESET' })
      resetPreview()
    },
    addLog,
    clearLogs,
    setRenderTime,
    setHasError,
    markSaved,
    markEdited,
    resetPreview,
  }

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>
}

export const useEditor = (): EditorContextValue => {
  const ctx = useContext(EditorContext)
  if (!ctx) {
    throw new Error('useEditor muss innerhalb eines EditorProvider verwendet werden')
  }
  return ctx
}
