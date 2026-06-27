import { useEffect, useState } from 'react'
import { EditorTabs } from './EditorTabs'
import { ThemeToggle } from './ThemeToggle'
import { ModeSwitcher } from './ModeSwitcher'
import { useAppMode } from '../../store/AppContext'
import styles from './Header.module.css'

export const Header = () => {
  const { mode } = useAppMode()
  const [showSaved, setShowSaved] = useState(false)
  const [lastTimestamp, setLastTimestamp] = useState<number | null>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        setShowSaved(true)
        setLastTimestamp(Date.now())
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    if (showSaved) {
      const t = setTimeout(() => setShowSaved(false), 1500)
      return () => clearTimeout(t)
    }
  }, [showSaved, lastTimestamp])

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logoWrap}>
          <span className={styles.logo}>⚡</span>
        </div>
        <div className={styles.brandText}>
          <span className={styles.title}>CodePlay</span>
          <span className={styles.subtitle}>v0.3 · {mode === 'web' ? 'Web' : 'Code'}</span>
        </div>
      </div>
      <div className={styles.center}>
        <ModeSwitcher />
        {mode === 'web' && (
          <div className={styles.tabsWrap}>
            <EditorTabs />
          </div>
        )}
      </div>
      <div className={styles.right}>
        <div className={`${styles.savedBadge} ${showSaved ? styles.savedVisible : ''}`}>
          <span className={styles.checkmark}>✓</span>
          Saved
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
