import { useEffect, useState } from 'react'
import styles from './PageLoader.module.css'

interface PageLoaderProps {
  onComplete: () => void
  duration?: number
}

export const PageLoader = ({ onComplete, duration = 1400 }: PageLoaderProps) => {
  const [phase, setPhase] = useState<'enter' | 'hold' | 'exit'>('enter')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'), 100)
    const t2 = setTimeout(() => setPhase('exit'), duration)
    const t3 = setTimeout(onComplete, duration + 600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete, duration])

  if (phase === 'exit') {
    return (
      <div className={`${styles.loader} ${styles.exit}`}>
        <div className={styles.logoWrap}>
          <span className={styles.logo}>⚡</span>
          <span className={styles.title}>CodePlay</span>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.loader}>
      <div className={styles.logoWrap}>
        <span className={styles.logo}>⚡</span>
        <span className={styles.title}>CodePlay</span>
      </div>
      <div className={styles.bar}>
        <div className={styles.barFill} />
      </div>
      <p className={styles.subtitle}>Lade deinen Playground…</p>
    </div>
  )
}
