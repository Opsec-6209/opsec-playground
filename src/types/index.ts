export type Tab = 'html' | 'css' | 'js'
export type Theme = 'dark' | 'light'
export type AppMode = 'web' | 'code'

export type ConsoleMethod = 'log' | 'warn' | 'error' | 'info'

export interface ConsoleLog {
  id: number
  method: ConsoleMethod
  parts: string[]
  time: number
}

export interface EditorState {
  html: string
  css: string
  js: string
  activeTab: Tab
  theme: Theme
}

export interface PreviewStats {
  renderTimeMs: number
  hasErrors: boolean
  lastSaved: number | null
  hasEdited: boolean
}

export type EditorAction =
  | { type: 'SET_HTML'; payload: string }
  | { type: 'SET_CSS'; payload: string }
  | { type: 'SET_JS'; payload: string }
  | { type: 'SET_TAB'; payload: Tab }
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_THEME'; payload: Theme }
  | { type: 'LOAD_STATE'; payload: EditorState }
  | { type: 'RESET' }

export type PreviewAction =
  | { type: 'LOG'; payload: ConsoleLog }
  | { type: 'CLEAR_LOGS' }
  | { type: 'SET_RENDER_TIME'; payload: number }
  | { type: 'SET_ERROR'; payload: boolean }
  | { type: 'MARK_SAVED' }
  | { type: 'MARK_EDITED' }
  | { type: 'RESET_PREVIEW' }

export type LanguageId = string
export type ExecutionTier = 1 | 2 | 3 | 4
export type LanguageCategory =
  | 'popular'
  | 'web'
  | 'systems'
  | 'jvm'
  | 'clr'
  | 'scripting'
  | 'functional'
  | 'mobile'
  | 'assembly'
  | 'data'
  | 'esoteric'
  | 'legacy'
  | 'other'

export interface Language {
  id: LanguageId
  name: string
  monacoLang: string
  category: LanguageCategory
  tier: ExecutionTier
  icon: string
  defaultFile: string
  description: string
  fileExtensions: string[]
}

export interface CodeFile {
  name: string
  language: LanguageId
  content: string
}

export interface RunResult {
  id: number
  language: LanguageId
  stdout: string
  stderr: string
  exitCode: number
  durationMs: number
  tier: ExecutionTier
  timestamp: number
  code: string
}
