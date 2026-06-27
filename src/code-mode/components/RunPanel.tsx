import { useState, useRef, useEffect } from 'react'
import { useCode } from '../../store/CodeContext'
import { useSound } from '../../hooks/useSound'
import { runCode } from '../runtimes/Registry'
import { getLanguageById } from '../languages'
import { StdinInput } from './StdinInput'
import { OutputHistory } from './OutputHistory'
import styles from './RunPanel.module.css'

type Tab = 'output' | 'stdin' | 'history'

export const RunPanel = () => {
  const { state, addResult, setRunning, getActiveFile } = useCode()
  const play = useSound()
  const lang = getLanguageById(state.language)
  const active = getActiveFile()
  const [tab, setTab] = useState<Tab>('output')
  const outputRef = useRef<HTMLDivElement>(null)

  const canRun = lang && lang.tier <= 3

  useEffect(() => {
    if (outputRef.current && state.lastResult) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [state.lastResult?.stdout, state.lastResult?.stderr])

  const handleRun = async () => {
    if (!lang || !active || state.isRunning) return
    setRunning(true)
    play('pop')
    setTab('output')
    try {
      const result = await runCode(lang.id, active.content, state.stdin)
      addResult(result)
      if (result.exitCode === 0) {
        play('success')
      } else {
        play('error')
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      addResult({
        id: Date.now(),
        language: lang.id,
        stdout: '',
        stderr: `Runtime-Fehler: ${msg}`,
        exitCode: 1,
        durationMs: 0,
        tier: lang.tier,
        timestamp: Date.now(),
        code: active.content,
      })
      play('error')
    } finally {
      setRunning(false)
    }
  }

  const result = state.lastResult
  const hasOutput = result && (result.stdout || result.stderr)

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'output' ? styles.tabActive : ''}`}
            onClick={() => setTab('output')}
          >
            Output
            {result && (result.stdout || result.stderr) && <span className={styles.dot} />}
          </button>
          <button
            className={`${styles.tab} ${tab === 'stdin' ? styles.tabActive : ''}`}
            onClick={() => setTab('stdin')}
          >
            Stdin
            {state.stdin && <span className={styles.dot} />}
          </button>
          <button
            className={`${styles.tab} ${tab === 'history' ? styles.tabActive : ''}`}
            onClick={() => setTab('history')}
          >
            History
            {state.runHistory.length > 0 && (
              <span className={styles.count}>{state.runHistory.length}</span>
            )}
          </button>
        </div>
        <div className={styles.controls}>
          {result && (
            <span className={styles.duration}>
              {result.exitCode === 0 ? '✓' : '✕'} {result.durationMs}ms
            </span>
          )}
          <button
            className={`${styles.runBtn} ${state.isRunning ? styles.running : ''} ${
              !canRun ? styles.disabled : ''
            }`}
            onClick={handleRun}
            disabled={!canRun || state.isRunning}
            title={canRun ? 'Code ausführen' : 'Showcase-Modus – Ausführung nicht verfügbar'}
          >
            {state.isRunning ? (
              <>
                <span className={styles.spinner} />
                Running…
              </>
            ) : (
              <>▶ Run</>
            )}
          </button>
        </div>
      </div>
      <div className={styles.content}>
        {tab === 'output' && (
          <div ref={outputRef} className={styles.output}>
            {!result ? (
              <div className={styles.placeholder}>
                <span className={styles.placeholderIcon}>▶</span>
                <span>Drücke "Run" um den Code auszuführen</span>
              </div>
            ) : (
              <>
                {result.stdout && (
                  <pre className={styles.stdout}>{result.stdout}</pre>
                )}
                {result.stderr && (
                  <pre className={styles.stderr}>{result.stderr}</pre>
                )}
                {!hasOutput && (
                  <div className={styles.placeholder}>
                    <span>Programm beendet ohne Ausgabe.</span>
                  </div>
                )}
              </>
            )}
          </div>
        )}
        {tab === 'stdin' && <StdinInput />}
        {tab === 'history' && <OutputHistory />}
      </div>
    </div>
  )
}
