import { LanguageSelector } from './components/LanguageSelector'
import { CodeEditor } from './components/CodeEditor'
import { FileTabs } from './components/FileTabs'
import { RunPanel } from './components/RunPanel'
import styles from './CodeMode.module.css'

export const CodeMode = () => {
  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <LanguageSelector />
      </aside>
      <section className={styles.main}>
        <FileTabs />
        <div className={styles.editorArea}>
          <CodeEditor />
        </div>
        <div className={styles.runArea}>
          <RunPanel />
        </div>
      </section>
    </div>
  )
}
