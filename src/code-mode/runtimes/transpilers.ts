import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

// Sehr einfache CoffeeScript-zu-JavaScript-Transpilation
// Unterstützt: Variablen, Funktionen, String-Interpolation, If/Else, Loops, Listen

const transpileCoffeeScript = (source: string): string => {
  let code = source
  const lines = code.split('\n')
  const result: string[] = []

  for (let raw of lines) {
    if (!raw.trim() || raw.trim().startsWith('#')) {
      result.push(raw)
      continue
    }

    let l = raw

    // Funktionsdefinition: square = (x) -> x*x  →  function square(x) { return x*x }
    l = l.replace(/^(\s*)([A-Za-z_$][\w$]*)\s*=\s*\(([^)]*)\)\s*->\s*(.*)$/, (_m, sp, name, params, body) => {
      return `${sp}function ${name}(${params}) {\n${sp}  return ${body.trim()}\n${sp}}`
    })

    // Funktionsdefinition: square = (x) -> ...mehrzeilig... (nur single-line hier)
    l = l.replace(/^(\s*)([A-Za-z_$][\w$]*)\s*=\s*([^=]+)->\s*(.*)$/, (_m, sp, name, params, body) => {
      return `${sp}function ${name}(${params.trim()}) {\n${sp}  return ${body.trim()}\n${sp}}`
    })

    // Implicit function call: alert "hi"  →  alert("hi")
    l = l.replace(/^(\s*)(alert|console\.log|print)\s+(.+)$/, (_m, sp, fn, rest) => {
      return `${sp}${fn}(${rest.trim()})`
    })

    // Range: [1..5]  →  [1,2,3,4,5]
    l = l.replace(/\[(\d+)\.\.(\d+)\]/g, (_m, a, b) => {
      const arr = []
      for (let i = parseInt(a); i <= parseInt(b); i++) arr.push(i)
      return '[' + arr.join(', ') + ']'
    })

    // String interpolation: "Hello #{name}"  →  `Hello ${name}`
    l = l.replace(/"([^"]*)#\{([^}]+)\}([^"]*)"/g, '`$1${$2}$3`')

    // not → !
    l = l.replace(/\bnot\s+/g, '! ')

    // and / or → && / ||
    l = l.replace(/\band\b/g, '&&')
    l = l.replace(/\bor\b/g, '||')

    // unless X  →  if (!X)
    l = l.replace(/^(\s*)unless\s+(.+)$/, '$1if (!$2)')

    result.push(l)
  }

  return result.join('\n')
}

export const coffeescriptRuntime: Runtime = {
  id: 'coffeescript',
  isLoaded: () => true,
  run: async (code, stdin) => {
    const start = performance.now()
    let transpiled: string
    try {
      transpiled = transpileCoffeeScript(code)
    } catch (err) {
      return createResult('coffeescript', '', `CoffeeScript-Fehler: ${err instanceof Error ? err.message : String(err)}`, 1, 0, 2, code)
    }

    const logs: string[] = []
    const origLog = console.log
    const stringify = (v: unknown): string => {
      if (typeof v === 'string') return v
      if (v instanceof Error) return v.message
      try { return JSON.stringify(v) } catch { return String(v) }
    }
    console.log = (...args: unknown[]) => logs.push(args.map(stringify).join(' '))

    let lines = stdin.split('\n')
    let stdinLineIdx = 0
    const readLine = (): string | null => stdinLineIdx < lines.length ? lines[stdinLineIdx++] : null
    const readChar = (): string | null => {
      const l = readLine()
      return l === null ? null : l[0] ?? ''
    }

    try {
      const fn = new Function('console', 'readChar', 'readLine', `"use strict";with({console,readChar,readLine}){ ${transpiled} }`)
      fn(console, readChar, readLine)
      console.log = origLog
      const duration = Math.round(performance.now() - start)
      return createResult('coffeescript', logs.join('\n'), '', 0, duration, 2, code)
    } catch (err) {
      console.log = origLog
      const duration = Math.round(performance.now() - start)
      const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err)
      return createResult('coffeescript', logs.join('\n'), msg, 1, duration, 2, code)
    }
  },
}

// LiveScript ist CoffeeScript sehr ähnlich
export const livescriptRuntime: Runtime = {
  id: 'livescript',
  isLoaded: () => true,
  run: async (code, stdin) => {
    // Konvertiere LiveScript → CoffeeScript → JS
    let csCode = code
    csCode = csCode.replace(/^(\s*)([A-Za-z_$][\w$]*)\s*=\s*([^=]+)=>\s*(.*)$/gm, '$1$2 = ($3) -> $4')
    return coffeescriptRuntime.run(csCode, stdin).then((r) => ({
      ...r,
      language: 'livescript',
    }))
  },
}
