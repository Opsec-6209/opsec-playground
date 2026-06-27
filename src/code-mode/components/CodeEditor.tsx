import Editor, { type OnChange } from '@monaco-editor/react'
import { useCode } from '../../store/CodeContext'
import { useAppMode } from '../../store/AppContext'
import { getLanguageById } from '../languages'
import styles from './CodeEditor.module.css'

export const CodeEditor = () => {
  const { state, updateFile } = useCode()
  const { theme } = useAppMode()
  const active = state.files.find((f) => f.name === state.activeFile)
  const lang = getLanguageById(state.language)

  const onChange: OnChange = (val) => {
    if (active) {
      updateFile(active.name, val ?? '')
    }
  }

  if (!active || !lang) {
    return (
      <div className={styles.empty}>
        <span>Wähle eine Sprache aus der Liste</span>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <Editor
        height="100%"
        language={lang.monacoLang}
        value={active.content}
        onChange={onChange}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        loading={<div className={styles.loading}>Editor lädt…</div>}
        options={{
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
          fontLigatures: true,
          minimap: { enabled: false },
          wordWrap: 'on',
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          tabSize: 2,
          automaticLayout: true,
          padding: { top: 12, bottom: 12 },
          lineNumbers: 'on',
          renderLineHighlight: 'all',
          bracketPairColorization: { enabled: true },
          scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8,
          },
        }}
      />
    </div>
  )
}
