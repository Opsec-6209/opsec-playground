import { useLayoutEffect, useRef, useState } from 'react'
import { useAppMode } from '../../store/AppContext'
import { useSound } from '../../hooks/useSound'
import type { AppMode } from '../../types'
import styles from './ModeSwitcher.module.css'

const MODES: { id: AppMode; label: string; icon: string }[] = [
  { id: 'web', label: 'Web', icon: '🌐' },
  { id: 'code', label: 'Code', icon: '🅒' },
]

export const ModeSwitcher = () => {
  const { mode, switchMode } = useAppMode()
  const play = useSound()
  const containerRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState({ x: 0, width: 0 })

  useLayoutEffect(() => {
    if (!containerRef.current) return
    const active = containerRef.current.querySelector<HTMLButtonElement>(
      `[data-mode="${mode}"]`
    )
    if (active) {
      setIndicator({ x: active.offsetLeft, width: active.offsetWidth })
    }
  }, [mode])

  return (
    <div ref={containerRef} className={styles.switcher} role="tablist">
      <span
        className={styles.indicator}
        style={{
          transform: `translateX(${indicator.x}px)`,
          width: `${indicator.width}px`,
        }}
      />
      {MODES.map((m) => (
        <button
          key={m.id}
          data-mode={m.id}
          className={`${styles.mode} ${mode === m.id ? styles.active : ''}`}
          onClick={() => {
            switchMode(m.id)
            play('tab')
          }}
          aria-selected={mode === m.id}
        >
          <span className={styles.icon}>{m.icon}</span>
          <span className={styles.label}>{m.label}</span>
        </button>
      ))}
    </div>
  )
}
