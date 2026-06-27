import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

const captureConsole = (logs: string[]): { restore: () => void } => {
  const original = {
    log: console.log,
    info: console.info,
    warn: console.warn,
    error: console.error,
    debug: console.debug,
  }

  const stringify = (v: unknown): string => {
    if (v === undefined) return 'undefined'
    if (v === null) return 'null'
    if (typeof v === 'string') return v
    if (typeof v === 'function') return `[Function ${v.name || 'anonymous'}]`
    if (v instanceof Error) return `${v.name}: ${v.message}`
    try {
      return JSON.stringify(v, null, 2)
    } catch {
      return String(v)
    }
  }

  const handler = (method: keyof typeof original) => (...args: unknown[]) => {
    const line = args.map(stringify).join(' ')
    logs.push(line)
    try {
      ;(original[method] as (...a: unknown[]) => void).apply(console, args)
    } catch {
      // ignore
    }
  }

  console.log = handler('log') as typeof console.log
  console.info = handler('info') as typeof console.info
  console.warn = handler('warn') as typeof console.warn
  console.error = handler('error') as typeof console.error
  console.debug = handler('debug') as typeof console.debug

  return {
    restore: () => {
      console.log = original.log
      console.info = original.info
      console.warn = original.warn
      console.error = original.error
      console.debug = original.debug
    },
  }
}

const setupStdinReader = (stdin: string): (() => string | null) => {
  const lines = stdin.split('\n')
  let lineIdx = 0
  let charIdx = 0
  return () => {
    if (lineIdx >= lines.length) return null
    if (charIdx >= lines[lineIdx].length) {
      lineIdx++
      charIdx = 0
      if (lineIdx >= lines.length) return null
      return ''
    }
    const ch = lines[lineIdx][charIdx++]
    return ch
  }
}

const setupStdinLineReader = (stdin: string): (() => string | null) => {
  const lines = stdin.split('\n')
  let idx = 0
  return () => {
    if (idx >= lines.length) return null
    return lines[idx++]
  }
}

export const javascriptRuntime: Runtime = {
  id: 'javascript',
  isLoaded: () => true,
  run: async (code, stdin) => {
    const start = performance.now()
    const logs: string[] = []
    const { restore } = captureConsole(logs)
    const readChar = setupStdinReader(stdin)
    const readLine = setupStdinLineReader(stdin)

    try {
      const wrapped = `with({console,readChar,readLine}){ ${code} }`
      const fn = new Function('console', 'readChar', 'readLine', `"use strict";${wrapped}`)
      const result = fn(console, readChar, readLine)

      const duration = Math.round(performance.now() - start)
      let stdout = logs.join('\n')
      if (result !== undefined) {
        stdout = stdout ? `${stdout}\n${String(result)}` : String(result)
      }
      restore()
      return createResult('javascript', stdout, '', 0, duration, 1, code)
    } catch (err) {
      const duration = Math.round(performance.now() - start)
      restore()
      const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err)
      return createResult('javascript', logs.join('\n'), msg, 1, duration, 1, code)
    }
  },
}
