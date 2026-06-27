import { useCode } from '../../store/CodeContext'
import styles from './StdinInput.module.css'

export const StdinInput = () => {
  const { state, setStdin } = useCode()

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.title}>Standard Input (stdin)</span>
        <span className={styles.hint}>
          Wird via <code>readLine()</code> / <code>readChar()</code> gelesen
        </span>
      </div>
      <textarea
        className={styles.area}
        value={state.stdin}
        onChange={(e) => setStdin(e.target.value)}
        placeholder={`Gib hier deine Eingabe ein, eine Zeile pro readLine()...

Beispiel:
Alice
Bob
CodePlay`}
        spellCheck={false}
      />
      <div className={styles.footer}>
        <span className={styles.count}>
          {state.stdin.length} Zeichen · {state.stdin.split('\n').length} Zeilen
        </span>
        <button
          className={styles.clear}
          onClick={() => setStdin('')}
          disabled={!state.stdin}
        >
          Leeren
        </button>
      </div>
    </div>
  )
}
