import { useLayoutEffect, useRef, useState } from 'react'
import { useEditor } from '../../store/EditorContext'
import { useSound } from '../../hooks/useSound'
import { TABS } from '../../constants/defaults'
import type { Tab } from '../../types'
import styles from './EditorTabs.module.css'

export const EditorTabs = () => {
  const { state, setActiveTab } = useEditor()
  const play = useSound()
  const containerRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState({ x: 0, width: 0 })

  useLayoutEffect(() => {
    if (!containerRef.current) return
    const activeBtn = containerRef.current.querySelector<HTMLButtonElement>(
      `[data-tab="${state.activeTab}"]`
    )
    if (activeBtn) {
      setIndicator({
        x: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      })
    }
  }, [state.activeTab])

  return (
    <div ref={containerRef} className={styles.tabs} role="tablist">
      <span
        className={styles.indicator}
        style={{
          transform: `translateX(${indicator.x}px)`,
          width: `${indicator.width}px`,
        }}
      />
      {TABS.map((tab) => (
        <button
          key={tab.id}
          data-tab={tab.id}
          role="tab"
          aria-selected={state.activeTab === tab.id}
          className={`${styles.tab} ${state.activeTab === tab.id ? styles.active : ''}`}
          onClick={() => {
            setActiveTab(tab.id as Tab)
            play('tab')
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
