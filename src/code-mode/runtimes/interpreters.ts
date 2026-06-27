import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

// Minimaler Logo-Interpreter (Schildkröten-Grafik emuliert via console)
export const logoRuntime: Runtime = {
  id: 'logo',
  isLoaded: () => true,
  run: async (code) => {
    const start = performance.now()
    const output: string[] = []
    let x = 0, y = 0
    let heading = 0 // degrees
    let penDown = true
    const memory: Record<string, number> = {}

    const errs: string[] = []

    const log = (s: string) => output.push(s)

    const parseNum = (s: string): number => {
      const v = parseFloat(s)
      if (isNaN(v)) throw new Error(`Erwarte Zahl, bekam: ${s}`)
      return v
    }

    const lines = code.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith(';'))

    const commands: Record<string, (args: string[]) => void | Promise<void>> = {
      fd: (a) => {
        const d = parseNum(a[0])
        const rad = (heading * Math.PI) / 180
        x += d * Math.sin(rad)
        y += d * Math.cos(rad)
        if (penDown) log(`🐢 → (${x.toFixed(1)}, ${y.toFixed(1)})`)
      },
      bk: (a) => {
        const d = parseNum(a[0])
        const rad = (heading * Math.PI) / 180
        x -= d * Math.sin(rad)
        y -= d * Math.cos(rad)
        if (penDown) log(`🐢 ← (${x.toFixed(1)}, ${y.toFixed(1)})`)
      },
      rt: (a) => { heading = (heading + parseNum(a[0])) % 360 },
      lt: (a) => { heading = (heading - parseNum(a[0])) % 360 },
      cs: () => { x = 0; y = 0; heading = 0; output.length = 0; log('🧽 Bildschirm gelöscht') },
      pu: () => { penDown = false; log('✏️ Stift hoch') },
      pd: () => { penDown = true; log('✏️ Stift runter') },
      print: (a) => { log(a.join(' ').replace(/^"|"$/g, '')) },
      make: (a) => {
        const name = a[0]
        const val = parseNum(a[1])
        memory[name] = val
      },
    }

    try {
      for (const line of lines) {
        const tokens = line.split(/\s+/)
        const cmd = tokens[0].toLowerCase()
        const args = tokens.slice(1)
        const handler = commands[cmd]
        if (!handler) throw new Error(`Unbekannter Befehl: ${cmd}`)
        await handler(args)
      }
    } catch (err) {
      errs.push(err instanceof Error ? err.message : String(err))
    }

    const duration = Math.round(performance.now() - start)
    return createResult('logo', output.join('\n'), errs.join('\n'), errs.length > 0 ? 1 : 0, duration, 3, code)
  },
}

// Minimaler BASIC-Interpreter
export const basicRuntime: Runtime = {
  id: 'basic',
  isLoaded: () => true,
  run: async (code) => {
    const start = performance.now()
    const output: string[] = []
    const memory: Record<string, number | string> = {}
    const errs: string[] = []

    const log = (s: string) => output.push(s)

    const lines = code.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith("'") && !l.startsWith('REM'))

    try {
      for (const line of lines) {
        const m = line.match(/^(\d+)\s+(.+)$/i)
        if (!m) {
          errs.push(`Zeile ohne Nummer: ${line}`)
          continue
        }
        const rest = m[2]
        const upper = rest.toUpperCase()

        if (upper.startsWith('PRINT ')) {
          const expr = rest.slice(6)
          let result = expr.replace(/"([^"]*)"/g, '$1')
          // Variable substitution
          result = result.replace(/\b([A-Z][A-Z0-9]*)\b/gi, (mm) => {
            return memory[mm] !== undefined ? String(memory[mm]) : mm
          })
          log(result)
        } else if (upper.startsWith('LET ')) {
          const eq = rest.indexOf('=')
          if (eq === -1) { errs.push(`LET ohne =: ${line}`); continue }
          const name = rest.slice(4, eq).trim()
          const expr = rest.slice(eq + 1).trim()
          // simple expression: number or string
          const asNum = Number(expr)
          if (!isNaN(asNum) && expr !== '') {
            memory[name] = asNum
          } else {
            memory[name] = expr.replace(/^"|"$/g, '')
          }
        } else if (upper === 'END' || upper === 'STOP') {
          break
        } else {
          errs.push(`Unbekanntes Statement: ${rest}`)
        }
      }
    } catch (err) {
      errs.push(err instanceof Error ? err.message : String(err))
    }

    const duration = Math.round(performance.now() - start)
    return createResult('basic', output.join('\n'), errs.join('\n'), errs.length > 0 ? 1 : 0, duration, 3, code)
  },
}

// Minimaler Whitespace-ähnlicher Stack-Interpreter
export const forthRuntime: Runtime = {
  id: 'forth',
  isLoaded: () => true,
  run: async (code) => {
    const start = performance.now()
    const output: string[] = []
    const stack: number[] = []
    const errs: string[] = []

    const log = (s: string) => output.push(s)

    const lines = code.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('\\'))

    try {
      for (const line of lines) {
        const tokens = line.split(/\s+/)
        for (const tok of tokens) {
          const num = Number(tok)
          if (!isNaN(num) && /^-?\d+(\.\d+)?$/.test(tok)) {
            stack.push(num)
          } else if (tok === '+') {
            const b = stack.pop()!; const a = stack.pop()!; stack.push(a + b)
          } else if (tok === '-') {
            const b = stack.pop()!; const a = stack.pop()!; stack.push(a - b)
          } else if (tok === '*') {
            const b = stack.pop()!; const a = stack.pop()!; stack.push(a * b)
          } else if (tok === '/') {
            const b = stack.pop()!; const a = stack.pop()!; stack.push(a / b)
          } else if (tok === '.') {
            log(String(stack.pop() ?? ''))
          } else if (tok === 'DUP') {
            const a = stack[stack.length - 1]; stack.push(a)
          } else if (tok === 'DROP') {
            stack.pop()
          } else if (tok === 'SWAP') {
            const b = stack.pop()!; const a = stack.pop()!; stack.push(b); stack.push(a)
          } else if (tok === 'EMIT') {
            log(String.fromCharCode(stack.pop() ?? 0))
          } else if (tok === 'CR') {
            log('')
          } else {
            errs.push(`Unbekanntes Wort: ${tok}`)
          }
        }
      }
    } catch (err) {
      errs.push(err instanceof Error ? err.message : String(err))
    }

    const duration = Math.round(performance.now() - start)
    return createResult('forth', output.join('\n'), errs.join('\n'), errs.length > 0 ? 1 : 0, duration, 3, code)
  },
}
