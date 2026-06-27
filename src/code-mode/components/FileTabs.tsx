import { useState, useRef, useEffect } from 'react'
import { useCode } from '../../store/CodeContext'
import { useSound } from '../../hooks/useSound'
import { getLanguageById } from '../languages'
import styles from './FileTabs.module.css'

export const FileTabs = () => {
  const { state, setActiveFile, addFile, removeFile } = useCode()
  const play = useSound()
  const [showNewInput, setShowNewInput] = useState(false)
  const [newFileName, setNewFileName] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (showNewInput && inputRef.current) {
      inputRef.current.focus()
    }
  }, [showNewInput])

  const handleAdd = () => {
    if (!newFileName.trim()) {
      setShowNewInput(false)
      return
    }
    const name = newFileName.trim()
    if (state.files.some((f) => f.name === name)) {
      setActiveFile(name)
      setShowNewInput(false)
      setNewFileName('')
      return
    }
    const lang = getLanguageById(state.language)
    addFile({
      name,
      language: state.language,
      content: lang?.id ? `// ${name}\n` : '',
    })
    setShowNewInput(false)
    setNewFileName('')
    play('pop')
  }

  return (
    <div className={styles.tabs}>
      {state.files.map((f) => (
        <div
          key={f.name}
          className={`${styles.tab} ${state.activeFile === f.name ? styles.active : ''}`}
          onClick={() => setActiveFile(f.name)}
        >
          <span className={styles.icon}>📄</span>
          <span className={styles.name}>{f.name}</span>
          {state.files.length > 1 && (
            <button
              className={styles.close}
              onClick={(e) => {
                e.stopPropagation()
                removeFile(f.name)
              }}
              title="Schließen"
            >
              ×
            </button>
          )}
        </div>
      ))}
      {showNewInput ? (
        <div className={styles.newTab}>
          <span className={styles.icon}>+</span>
          <input
            ref={inputRef}
            className={styles.newInput}
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd()
              if (e.key === 'Escape') {
                setShowNewInput(false)
                setNewFileName('')
              }
            }}
            onBlur={handleAdd}
            placeholder="datei.ext"
          />
        </div>
      ) : (
        <button
          className={styles.addBtn}
          onClick={() => setShowNewInput(true)}
          title="Neue Datei"
        >
          +
        </button>
      )}
    </div>
  )
}
