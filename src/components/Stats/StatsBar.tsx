import { useEffect, useState } from 'react'
import { useEditor } from '../../store/EditorContext'
import styles from './StatsBar.module.css'

const countLines = (text: string): number => {
  if (!text) return 0
  return text.split('\n').filter((line) => line.trim().length > 0).length
}

const countChars = (text: string): number => text.length

const formatSavedAgo = (timestamp: number | null): string => {
  if (!timestamp) return 'nie'
  const diff = Math.floor((Date.now() - timestamp) / 1000)
  if (diff < 2) return 'gerade eben'
  if (diff < 60) return `vor ${diff}s`
  if (diff < 3600) return `vor ${Math.floor(diff / 60)}min`
  return `vor ${Math.floor(diff / 3600)}h`
}

export const StatsBar = () => {
  const { state, previewStats, consoleLogs } = useEditor()
  const [, forceUpdate] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => forceUpdate((n) => n + 1), 5000)
    return () => clearInterval(interval)
  }, [])

  const htmlLines = countLines(state.html)
  const cssLines = countLines(state.css)
  const jsLines = countLines(state.js)
  const totalChars = countChars(state.html) + countChars(state.css) + countChars(state.js)

  return (
    <div className={styles.bar}>
      <div className={styles.group}>
        <Stat label="HTML" value={`${htmlLines} Z`} accent="html" />
        <span className={styles.sep}>·</span>
        <Stat label="CSS" value={`${cssLines} Z`} accent="css" />
        <span className={styles.sep}>·</span>
        <Stat label="JS" value={`${jsLines} Z`} accent="js" />
        <span className={styles.sep}>·</span>
        <Stat label="Zeichen" value={totalChars.toLocaleString('de-DE')} />
      </div>

      <div className={styles.group}>
        {previewStats.renderTimeMs > 0 && (
          <>
            <span className={styles.icon} title="Letzter Render">⚡</span>
            <span className={styles.value}>{previewStats.renderTimeMs}ms</span>
            <span className={styles.sep}>·</span>
          </>
        )}
        <span
          className={`${styles.savedDot} ${
            previewStats.lastSaved ? styles.savedActive : ''
          }`}
        />
        <span className={styles.savedText}>
          Saved {formatSavedAgo(previewStats.lastSaved)}
        </span>
        <span className={styles.sep}>·</span>
        <span
          className={`${styles.errors} ${
            previewStats.hasErrors ? styles.errorsActive : ''
          }`}
        >
          {previewStats.hasErrors ? '✕' : '✓'} {consoleLogs.filter((l) => l.method === 'error').length} Errors
        </span>
      </div>
    </div>
  )
}

interface StatProps {
  label: string
  value: string | number
  accent?: 'html' | 'css' | 'js'
}

const Stat = ({ label, value, accent }: StatProps) => (
  <div className={styles.stat}>
    <span className={`${styles.statLabel} ${accent ? styles[`accent${accent.toUpperCase()}`] : ''}`}>
      {label}
    </span>
    <span className={styles.statValue}>{value}</span>
  </div>
)
