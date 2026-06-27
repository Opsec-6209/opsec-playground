import { useEffect, useRef, useState } from 'react'
import { useEditor } from '../../store/EditorContext'
import type { ConsoleLog, ConsoleMethod } from '../../types'
import styles from './Console.module.css'

const METHOD_GLYPH: Record<ConsoleMethod, string> = {
  log: '›',
  warn: '⚠',
  error: '✕',
  info: 'ℹ',
}

const METHOD_COLOR: Record<ConsoleMethod, string> = {
  log: '#e4e4e7',
  warn: '#f59e0b',
  error: '#ef4444',
  info: '#60a5fa',
}

interface ConsoleProps {
  active: boolean
}

export const Console = ({ active }: ConsoleProps) => {
  const { consoleLogs, clearLogs } = useEditor()
  const [filter, setFilter] = useState<ConsoleMethod | 'all'>('all')
  const scrollRef = useRef<HTMLDivElement>(null)
  const lastIdRef = useRef(0)

  const filtered = filter === 'all' ? consoleLogs : consoleLogs.filter((l) => l.method === filter)

  useEffect(() => {
    if (filtered.length === 0) return
    const last = filtered[filtered.length - 1]
    if (last.id !== lastIdRef.current) {
      lastIdRef.current = last.id
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
      }
    }
  }, [filtered])

  if (!active) return null

  const counts = {
    log: consoleLogs.filter((l) => l.method === 'log').length,
    warn: consoleLogs.filter((l) => l.method === 'warn').length,
    error: consoleLogs.filter((l) => l.method === 'error').length,
    info: consoleLogs.filter((l) => l.method === 'info').length,
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {(['all', 'log', 'info', 'warn', 'error'] as const).map((f) => (
            <button
              key={f}
              className={`${styles.filter} ${filter === f ? styles.activeFilter : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'Alle' : f}
              {f !== 'all' && counts[f] > 0 && (
                <span className={styles.count}>{counts[f]}</span>
              )}
            </button>
          ))}
        </div>
        <button
          className={styles.clear}
          onClick={clearLogs}
          disabled={consoleLogs.length === 0}
        >
          Clear
        </button>
      </div>
      <div ref={scrollRef} className={styles.logs}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>›_</span>
            <span>Console ist leer. Probiere mal <code>console.log("hi")</code></span>
          </div>
        ) : (
          filtered.map((log) => (
            <LogLine key={log.id} log={log} />
          ))
        )}
      </div>
    </div>
  )
}

const LogLine = ({ log }: { log: ConsoleLog }) => {
  return (
    <div
      className={styles.line}
      style={{ color: METHOD_COLOR[log.method] }}
    >
      <span className={styles.glyph} style={{ color: METHOD_COLOR[log.method] }}>
        {METHOD_GLYPH[log.method]}
      </span>
      <span className={styles.text}>
        {log.parts.map((p, i) => (
          <span key={i} className={styles.part}>{p}</span>
        ))}
      </span>
    </div>
  )
}
