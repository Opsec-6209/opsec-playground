import Editor, { useMonaco, type OnChange } from '@monaco-editor/react'
import { useEffect } from 'react'
import { useEditor } from '../../store/EditorContext'
import { useAppMode } from '../../store/AppContext'
import type { Tab } from '../../types'
import { HTML_SNIPPETS, CSS_SNIPPETS, JS_SNIPPETS, type Snippet } from './completions'
import styles from './MonacoEditor.module.css'

interface MonacoEditorProps {
  tab: Tab
}

const LANGUAGE_MAP: Record<Tab, string> = {
  html: 'html',
  css: 'css',
  js: 'javascript',
}

const SNIPPETS_BY_TAB: Record<Tab, Snippet[]> = {
  html: HTML_SNIPPETS,
  css: CSS_SNIPPETS,
  js: JS_SNIPPETS,
}

export const MonacoEditor = ({ tab }: MonacoEditorProps) => {
  const { state, setHtml, setCss, setJs } = useEditor()
  const { theme } = useAppMode()
  const monaco = useMonaco()

  useEffect(() => {
    if (!monaco) return

    const disposable = monaco.languages.registerCompletionItemProvider(LANGUAGE_MAP[tab], {
      triggerCharacters: ['<', ' ', ':', '-', '"', "'", '.'],
      provideCompletionItems: (model, position) => {
        const word = model.getWordUntilPosition(position)
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        }
        const snippets = SNIPPETS_BY_TAB[tab]
        const suggestions = snippets.map((s) => ({
          label: s.label,
          kind: monaco.languages.CompletionItemKind.Snippet,
          detail: s.detail,
          documentation: { value: s.documentation },
          insertText: s.insertText,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          range,
        }))
        return { suggestions }
      },
    })

    return () => disposable.dispose()
  }, [monaco, tab])

  const value = state[tab]
  const onChange: OnChange = (val) => {
    const next = val ?? ''
    if (tab === 'html') setHtml(next)
    else if (tab === 'css') setCss(next)
    else setJs(next)
  }

  return (
    <div className={styles.wrapper}>
      <Editor
        height="100%"
        language={LANGUAGE_MAP[tab]}
        value={value}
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
          padding: { top: 16, bottom: 16 },
          lineNumbers: 'on',
          renderLineHighlight: 'all',
          bracketPairColorization: { enabled: true },
          suggest: {
            showSnippets: true,
            showWords: true,
            snippetsPreventQuickSuggestions: false,
          },
          scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8,
          },
        }}
      />
    </div>
  )
}
