import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
  type ReactNode,
} from 'react'
import type { CodeFile, LanguageId, RunResult } from '../types'
import { getLanguageById } from '../code-mode/languages'
import { getExample } from '../code-mode/examples'

const STORAGE_KEY = 'codeplay-code-state-v3'
const LEGACY_CODE_KEYS = ['codeplay-code-state', 'codeplay-code-state-v1', 'codeplay-code-state-v2']
const MAX_HISTORY = 10

interface CodeState {
  language: LanguageId
  files: CodeFile[]
  activeFile: string
  stdin: string
  runHistory: RunResult[]
  isRunning: boolean
  lastResult: RunResult | null
}

type CodeAction =
  | { type: 'SET_LANGUAGE'; payload: LanguageId }
  | { type: 'SET_FILES'; payload: CodeFile[] }
  | { type: 'UPDATE_FILE'; payload: { name: string; content: string } }
  | { type: 'ADD_FILE'; payload: CodeFile }
  | { type: 'REMOVE_FILE'; payload: string }
  | { type: 'SET_ACTIVE_FILE'; payload: string }
  | { type: 'SET_STDIN'; payload: string }
  | { type: 'SET_RUNNING'; payload: boolean }
  | { type: 'ADD_RESULT'; payload: RunResult }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'LOAD_STATE'; payload: Partial<CodeState> }

const initialState: CodeState = {
  language: 'javascript',
  files: [],
  activeFile: 'main.js',
  stdin: '',
  runHistory: [],
  isRunning: false,
  lastResult: null,
}

const codeReducer = (state: CodeState, action: CodeAction): CodeState => {
  switch (action.type) {
    case 'SET_LANGUAGE': {
      const lang = getLanguageById(action.payload)
      if (!lang) return state
      return {
        ...state,
        language: action.payload,
        files: [{ name: lang.defaultFile, language: action.payload, content: getExample(action.payload) }],
        activeFile: lang.defaultFile,
      }
    }
    case 'SET_FILES':
      return { ...state, files: action.payload }
    case 'UPDATE_FILE':
      return {
        ...state,
        files: state.files.map((f) =>
          f.name === action.payload.name ? { ...f, content: action.payload.content } : f
        ),
      }
    case 'ADD_FILE':
      return { ...state, files: [...state.files, action.payload], activeFile: action.payload.name }
    case 'REMOVE_FILE': {
      const next = state.files.filter((f) => f.name !== action.payload)
      return {
        ...state,
        files: next,
        activeFile: state.activeFile === action.payload ? next[0]?.name ?? '' : state.activeFile,
      }
    }
    case 'SET_ACTIVE_FILE':
      return { ...state, activeFile: action.payload }
    case 'SET_STDIN':
      return { ...state, stdin: action.payload }
    case 'SET_RUNNING':
      return { ...state, isRunning: action.payload }
    case 'ADD_RESULT':
      return {
        ...state,
        runHistory: [action.payload, ...state.runHistory].slice(0, MAX_HISTORY),
        lastResult: action.payload,
      }
    case 'CLEAR_HISTORY':
      return { ...state, runHistory: [], lastResult: null }
    case 'LOAD_STATE':
      return { ...state, ...action.payload }
    default:
      return state
  }
}

const loadInitialState = (): CodeState => {
  if (typeof window === 'undefined') return initialState
  // Clean up old keys
  try {
    LEGACY_CODE_KEYS.forEach((k) => localStorage.removeItem(k))
  } catch {}
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<CodeState>
      if (parsed && parsed.files && Array.isArray(parsed.files) && parsed.files.length > 0) {
        return { ...initialState, ...parsed }
      }
    }
  } catch (err) {
    console.warn('Fehler beim Laden des Code-States:', err)
  }
  return {
    ...initialState,
    files: [
      {
        name: 'main.js',
        language: 'javascript',
        content: getExample('javascript'),
      },
    ],
    activeFile: 'main.js',
  }
}

interface CodeContextValue {
  state: CodeState
  setLanguage: (id: LanguageId) => void
  updateFile: (name: string, content: string) => void
  setActiveFile: (name: string) => void
  addFile: (file: CodeFile) => void
  removeFile: (name: string) => void
  setStdin: (s: string) => void
  setRunning: (b: boolean) => void
  addResult: (r: RunResult) => void
  clearHistory: () => void
  getActiveFile: () => CodeFile | undefined
}

const CodeContext = createContext<CodeContextValue | undefined>(undefined)

export const CodeProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(codeReducer, undefined, loadInitialState)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        const toSave = {
          language: state.language,
          files: state.files,
          activeFile: state.activeFile,
          stdin: state.stdin,
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
      } catch (err) {
        console.warn('Fehler beim Speichern des Code-States:', err)
      }
    }, 800)
    return () => clearTimeout(timeoutId)
  }, [state.language, state.files, state.activeFile, state.stdin])

  const setLanguage = useCallback((id: LanguageId) => dispatch({ type: 'SET_LANGUAGE', payload: id }), [])
  const updateFile = useCallback(
    (name: string, content: string) => dispatch({ type: 'UPDATE_FILE', payload: { name, content } }),
    []
  )
  const setActiveFile = useCallback(
    (name: string) => dispatch({ type: 'SET_ACTIVE_FILE', payload: name }),
    []
  )
  const addFile = useCallback((file: CodeFile) => dispatch({ type: 'ADD_FILE', payload: file }), [])
  const removeFile = useCallback((name: string) => dispatch({ type: 'REMOVE_FILE', payload: name }), [])
  const setStdin = useCallback((s: string) => dispatch({ type: 'SET_STDIN', payload: s }), [])
  const setRunning = useCallback((b: boolean) => dispatch({ type: 'SET_RUNNING', payload: b }), [])
  const addResult = useCallback((r: RunResult) => dispatch({ type: 'ADD_RESULT', payload: r }), [])
  const clearHistory = useCallback(() => dispatch({ type: 'CLEAR_HISTORY' }), [])
  const getActiveFile = useCallback(
    () => state.files.find((f) => f.name === state.activeFile),
    [state.files, state.activeFile]
  )

  const value: CodeContextValue = {
    state,
    setLanguage,
    updateFile,
    setActiveFile,
    addFile,
    removeFile,
    setStdin,
    setRunning,
    addResult,
    clearHistory,
    getActiveFile,
  }

  return <CodeContext.Provider value={value}>{children}</CodeContext.Provider>
}

export const useCode = (): CodeContextValue => {
  const ctx = useContext(CodeContext)
  if (!ctx) {
    throw new Error('useCode muss innerhalb eines CodeProvider verwendet werden')
  }
  return ctx
}
