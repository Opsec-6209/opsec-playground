import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

let SQL: any = null
let loadPromise: Promise<void> | null = null

export const sqlRuntime: Runtime = {
  id: 'sql',
  isLoaded: () => SQL !== null,

  load: async (onProgress?: (pct: number) => void) => {
    if (SQL) return
    if (loadPromise) {
      await loadPromise
      return
    }

    loadPromise = (async () => {
      onProgress?.(10)
      const init = (await import('sql.js')).default
      onProgress?.(60)
      SQL = await init()
      onProgress?.(100)
    })()

    await loadPromise
  },

  run: async (code, _stdin) => {
    if (!SQL) throw new Error('SQLite-Engine noch nicht geladen')

    const start = performance.now()
    const output: string[] = []
    const stderr: string[] = []

    try {
      const db = new SQL.Database()

      const statements = splitSQLStatements(code)

      for (const stmt of statements) {
        if (!stmt.trim()) continue

        try {
          const results = db.exec(stmt)

          if (results.length > 0) {
            for (const result of results) {
              output.push(formatTable(result.columns, result.values))
            }
          } else {
            const changes = db.getRowsModified()
            if (changes > 0) {
              output.push(`OK (${changes} Zeile${changes !== 1 ? 'n' : ''} betroffen)`)
            }
          }
        } catch (e: any) {
          // Individual statement error
          if (stmt.trim().length < 500) {
            stderr.push(`Fehler bei "${stmt.trim()}": ${e.message}`)
          } else {
            stderr.push(`Fehler: ${e.message}`)
          }
        }
      }

      db.close()

      const ms = Math.round(performance.now() - start)
      return createResult(
        'sql',
        output.join('\n\n'),
        stderr.join('\n'),
        stderr.length > 0 ? 1 : 0,
        ms,
        1,
        code,
      )
    } catch (err: any) {
      const ms = Math.round(performance.now() - start)
      return createResult('sql', output.join('\n'), (err?.message ?? String(err)), 1, ms, 1, code)
    }
  },
}

const formatTable = (columns: string[], rows: any[][]): string => {
  if (!columns || columns.length === 0) return ''

  const colWidths = columns.map((col, i) => {
    const maxInRow = Math.max(...rows.map((r) => String(r[i] ?? 'NULL').length))
    return Math.max(col.length, maxInRow, 4)
  })

  const padRight = (s: string, w: number) => s + ' '.repeat(Math.max(0, w - s.length))
  const sepLine = '+' + colWidths.map((w) => '-'.repeat(w + 2)).join('+') + '+'

  const header =
    '| ' + columns.map((c, i) => padRight(c, colWidths[i])).join(' | ') + ' |'
  const rowsTexts = rows.map(
    (row) => '| ' + row.map((val, i) => padRight(String(val ?? 'NULL'), colWidths[i])).join(' | ') + ' |',
  )

  return [sepLine, header, sepLine, ...rowsTexts, sepLine].join('\n')
}

const splitSQLStatements = (sql: string): string[] => {
  const result: string[] = []
  let current = ''
  let inString = false
  let strCh = ''

  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i]
    const prev = i > 0 ? sql[i - 1] : ''

    if (inString) {
      current += ch
      if (ch === strCh && prev !== '\\') inString = false
    } else {
      if (ch === "'" || ch === '"') {
        inString = true
        strCh = ch
        current += ch
      } else if (ch === ';') {
        result.push(current.trim())
        current = ''
      } else {
        current += ch
      }
    }
  }

  if (current.trim()) result.push(current.trim())
  return result
}
