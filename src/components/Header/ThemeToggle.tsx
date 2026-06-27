import { useAppMode } from '../../store/AppContext'
import { useEditor } from '../../store/EditorContext'
import styles from './ThemeToggle.module.css'

export const ThemeToggle = () => {
  const { theme, toggleTheme, toggleSound, soundEnabled } = useAppMode()
  const { reset } = useEditor()
  const isDark = theme === 'dark'

  const handleReset = () => {
    if (window.confirm('Wirklich alles auf das Default-Showcase zurücksetzen?')) {
      reset()
    }
  }

  return (
    <div className={styles.actions}>
      <button
        className={`${styles.iconBtn} ${soundEnabled ? styles.active : ''}`}
        onClick={toggleSound}
        title={soundEnabled ? 'Sound aus' : 'Sound an'}
        aria-label="Sound umschalten"
      >
        {soundEnabled ? '🔊' : '🔇'}
      </button>
      <button
        className={styles.iconBtn}
        onClick={handleReset}
        title="Auf Default zurücksetzen"
        aria-label="Reset"
      >
        ↺
      </button>
      <button
        className={styles.themeBtn}
        onClick={toggleTheme}
        title={isDark ? 'Light Mode' : 'Dark Mode'}
        aria-label="Theme umschalten"
      >
        <span className={styles.iconWrap}>{isDark ? '☀️' : '🌙'}</span>
      </button>
    </div>
  )
}
