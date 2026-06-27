import { useCode } from '../../store/CodeContext'
import { getLanguageById } from '../languages'
import styles from './OutputHistory.module.css'

const formatTime = (ts: number): string => {
  const d = new Date(ts)
  return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

export const OutputHistory = () => {
  const { state, clearHistory } = useCode()

  if (state.runHistory.length === 0) {
    return (
      <div className={styles.empty}>
        <span>Noch keine Runs vorhanden.</span>
        <span className={styles.hint}>Drücke "Run" um die Historie zu starten.</span>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.title}>Letzte {state.runHistory.length} Runs</span>
        <button className={styles.clear} onClick={clearHistory}>
          Clear
        </button>
      </div>
      <div className={styles.list}>
        {state.runHistory.map((r) => {
          const lang = getLanguageById(r.language)
          return (
            <div key={r.id} className={`${styles.item} ${r.exitCode === 0 ? styles.ok : styles.err}`}>
              <div className={styles.itemHeader}>
                <span className={styles.lang}>
                  {lang?.icon} {lang?.name ?? r.language}
                </span>
                <span className={styles.status}>{r.exitCode === 0 ? '✓' : '✕'}</span>
                <span className={styles.time}>{formatTime(r.timestamp)}</span>
                <span className={styles.duration}>{r.durationMs}ms</span>
              </div>
              {r.stdout && <pre className={styles.preview}>{r.stdout.split('\n').slice(0, 3).join('\n')}</pre>}
              {r.stderr && <pre className={styles.error}>{r.stderr.split('\n')[0]}</pre>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
