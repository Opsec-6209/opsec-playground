import { useMemo, useState } from 'react'
import { useCode } from '../../store/CodeContext'
import { useSound } from '../../hooks/useSound'
import { CATEGORIES, LANGUAGES, getTierColor, getTierLabel } from '../languages'
import type { LanguageCategory } from '../../types'
import styles from './LanguageSelector.module.css'

export const LanguageSelector = () => {
  const { state, setLanguage } = useCode()
  const play = useSound()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<LanguageCategory | 'all'>('all')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return LANGUAGES.filter((l) => {
      if (q && !l.name.toLowerCase().includes(q) && !l.id.toLowerCase().includes(q)) {
        return false
      }
      if (activeCategory !== 'all' && l.category !== activeCategory) return false
      return true
    })
  }, [search, activeCategory])

  const grouped = useMemo(() => {
    const groups: Record<string, typeof LANGUAGES> = {}
    filtered.forEach((l) => {
      if (!groups[l.category]) groups[l.category] = []
      groups[l.category].push(l)
    })
    return groups
  }, [filtered])

  const handleSelect = (id: string) => {
    setLanguage(id)
    play('tab')
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.searchBar}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.search}
          type="text"
          placeholder="Suche nach Sprache…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className={styles.clear} onClick={() => setSearch('')}>
            ×
          </button>
        )}
      </div>
      <div className={styles.categoryBar}>
        <button
          className={`${styles.catBtn} ${activeCategory === 'all' ? styles.catActive : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          Alle
          <span className={styles.catCount}>{LANGUAGES.length}</span>
        </button>
        {CATEGORIES.map((c) => {
          const count = LANGUAGES.filter((l) => l.category === c.id).length
          if (count === 0) return null
          return (
            <button
              key={c.id}
              className={`${styles.catBtn} ${activeCategory === c.id ? styles.catActive : ''}`}
              onClick={() => setActiveCategory(c.id)}
            >
              {c.icon} {c.label}
              <span className={styles.catCount}>{count}</span>
            </button>
          )
        })}
      </div>
      <div className={styles.list}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <span>Keine Sprache gefunden für "{search}"</span>
          </div>
        ) : activeCategory === 'all' && !search ? (
          CATEGORIES.map((c) => {
            const list = grouped[c.id]
            if (!list || list.length === 0) return null
            return (
              <div key={c.id} className={styles.group}>
                <div className={styles.groupHeader}>
                  <span className={styles.groupIcon}>{c.icon}</span>
                  <span className={styles.groupLabel}>{c.label}</span>
                  <span className={styles.groupCount}>{list.length}</span>
                </div>
                <div className={styles.groupItems}>
                  {list.map((l) => (
                    <LanguageItem
                      key={l.id}
                      id={l.id}
                      icon={l.icon}
                      name={l.name}
                      tier={l.tier}
                      active={state.language === l.id}
                      onSelect={handleSelect}
                    />
                  ))}
                </div>
              </div>
            )
          })
        ) : (
          <div className={styles.flatList}>
            {filtered.map((l) => (
              <LanguageItem
                key={l.id}
                id={l.id}
                icon={l.icon}
                name={l.name}
                tier={l.tier}
                active={state.language === l.id}
                onSelect={handleSelect}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

interface ItemProps {
  id: string
  icon: string
  name: string
  tier: 1 | 2 | 3 | 4
  active: boolean
  onSelect: (id: string) => void
}

const LanguageItem = ({ id, icon, name, tier, active, onSelect }: ItemProps) => {
  return (
    <button
      className={`${styles.item} ${active ? styles.itemActive : ''}`}
      onClick={() => onSelect(id)}
      title={name}
    >
      <span className={styles.itemIcon}>{icon}</span>
      <span className={styles.itemName}>{name}</span>
      <span
        className={styles.tierBadge}
        style={{ color: getTierColor(tier), borderColor: getTierColor(tier) }}
        title={getTierLabel(tier)}
      >
        {tier === 1 ? '⚡' : tier === 2 ? '⇄' : tier === 3 ? '~' : 'ⓘ'}
      </span>
    </button>
  )
}
