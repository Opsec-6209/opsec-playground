import { useEffect, useState, useCallback } from 'react'
import { Header } from '../components/Header/Header'
import { MonacoEditor } from '../components/Editor/MonacoEditor'
import { Preview } from '../components/Preview/Preview'
import { SplitPane } from '../components/Layout/SplitPane'
import { StatsBar } from '../components/Stats/StatsBar'
import { Confetti } from '../components/Effects/Confetti'
import { useEditor } from '../store/EditorContext'
import { useSound } from '../hooks/useSound'
import styles from './WebMode.module.css'

export const WebMode = () => {
  const { state, previewStats } = useEditor()
  const [confettiTrigger, setConfettiTrigger] = useState(0)
  const [confettiOrigin, setConfettiOrigin] = useState<{ x: number; y: number } | undefined>()
  const play = useSound()

  useEffect(() => {
    if (
      previewStats.hasEdited &&
      previewStats.renderTimeMs > 0 &&
      !previewStats.hasErrors
    ) {
      setConfettiTrigger((n) => n + 1)
      setConfettiOrigin(undefined)
      play('success')
    }
  }, [previewStats.renderTimeMs, previewStats.hasErrors, previewStats.hasEdited, play])

  const handleHeaderClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (target.closest('button')) {
      const rect = target.getBoundingClientRect()
      setConfettiOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      })
    }
  }, [])

  useEffect(() => {
    document.addEventListener('click', handleHeaderClick)
    return () => document.removeEventListener('click', handleHeaderClick)
  }, [handleHeaderClick])

  return (
    <div className={styles.mode}>
      <Header />
      <main className={styles.main}>
        <SplitPane
          left={<MonacoEditor tab={state.activeTab} />}
          right={<Preview />}
          defaultRatio={0.5}
        />
      </main>
      <StatsBar />
      <Confetti
        trigger={confettiTrigger}
        originX={confettiOrigin?.x}
        originY={confettiOrigin?.y}
      />
    </div>
  )
}
