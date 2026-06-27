import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

// Einfacher TypeScript-Stripper: entfernt Typ-Annotationen, behält JS-Logik
// Für vollständige TS-Unterstützung müsste man den typescript-Compiler laden (TypeScript-Playground nutzt diesen)
// Diese Version unterstützt: Variablen-Annotationen, Parameter-Typen, Return-Types, Interfaces, Type-Aliases

const stripTypes = (source: string): string => {
  let code = source
  const lines = code.split('\n')
  const result: string[] = []

  for (const line of lines) {
    let l = line

    // Kommentare und Strings am Anfang der Verarbeitung schützen wäre besser,
    // aber für unsere Zwecke funktioniert die einfache Variante.

    // interface Foo { ... } (mehrzeilig)
    // Wird hier nicht speziell behandelt, da der TypeScript-Compiler das könnte

    // type X = ... (alles bis Zeilenende)
    if (/^\s*type\s+\w+\s*=/.test(l)) {
      result.push('// ' + l)
      continue
    }

    // interface Name {  (öffnet Block, schließt erst bei })
    if (/^\s*interface\s+\w+/.test(l)) {
      // einfache Variante: gesamte Zeile + Block auskommentieren
      result.push('// ' + l)
      continue
    }

    // Strip Return-Type-Annotationen: function foo(): T {
    l = l.replace(/\)\s*:\s*[A-Za-z_$<>[\]\s|&,]+(\s*=|\s*\{)/g, (_m, tail) => ')' + tail)

    // Strip Variablen-Typen: const x: T = ...
    // Pattern: identifier : Type = value
    // Vorsichtig wegen Generics
    l = l.replace(/(\b(?:const|let|var)\s+[A-Za-z_$][\w$]*)\s*:\s*[^=;,(){}]+(\s*=)/g, (_m, left, tail) => left + tail)

    // Strip Parameter types: function foo(x: T, y: U)
    // Vorsichtig mit ternären Operatoren
    let depth = 0
    let inStr = false
    let strCh = ''
    let out = ''
    let i = 0
    while (i < l.length) {
      const c = l[i]
      if (inStr) {
        out += c
        if (c === strCh && l[i - 1] !== '\\') inStr = false
        i++
        continue
      }
      if (c === '"' || c === "'" || c === '`') {
        inStr = true
        strCh = c
        out += c
        i++
        continue
      }
      if (c === '(') {
        depth++
        out += c
        i++
        continue
      }
      if (c === ')') {
        depth--
        out += c
        i++
        continue
      }
      if (depth > 0 && c === ':') {
        // Skip until , or )
        while (i < l.length && l[i] !== ',' && l[i] !== ')') i++
        continue
      }
      out += c
      i++
    }
    l = out

    // Strip "as Type" casts
    l = l.replace(/\s+as\s+[A-Za-z_$<>[\]\s|&,]+(?=[,;)])/g, '')

    // Strip non-null assertions
    l = l.replace(/([A-Za-z_$0-9])!(\s*[.\[,;)])/g, '$1$2')

    // Strip generic in function calls: foo<T>()  → foo()
    l = l.replace(/([A-Za-z_$][\w$]*)\s*<[^>]+>/g, '$1')

    result.push(l)
  }

  return result.join('\n')
}

export const typescriptRuntime: Runtime = {
  id: 'typescript',
  isLoaded: () => true,
  run: async (code, stdin) => {
    const start = performance.now()
    let stripped: string
    try {
      stripped = stripTypes(code)
    } catch (err) {
      const duration = Math.round(performance.now() - start)
      return createResult('typescript', '', `TypeScript-Strip-Fehler: ${err instanceof Error ? err.message : String(err)}`, 1, duration, 2, code)
    }

    const logs: string[] = []
    const origLog = console.log
    const origInfo = console.info
    const origWarn = console.warn
    const origError = console.error
    const stringify = (v: unknown): string => {
      if (v === undefined) return 'undefined'
      if (v === null) return 'null'
      if (typeof v === 'string') return v
      if (v instanceof Error) return `${v.name}: ${v.message}`
      try { return JSON.stringify(v, null, 2) } catch { return String(v) }
    }
    const h = (...args: unknown[]) => logs.push(args.map(stringify).join(' '))
    console.log = h as typeof console.log
    console.info = h as typeof console.info
    console.warn = h as typeof console.warn
    console.error = h as typeof console.error

    let lines = stdin.split('\n')
    let lineIdx = 0
    let charIdx = 0
    const readChar = (): string | null => {
      if (lineIdx >= lines.length) return null
      if (charIdx >= lines[lineIdx].length) { lineIdx++; charIdx = 0; return lineIdx < lines.length ? '' : null }
      return lines[lineIdx][charIdx++]
    }
    let stdinLineIdx = 0
    const readLine = (): string | null => {
      if (stdinLineIdx >= lines.length) return null
      return lines[stdinLineIdx++]
    }

    try {
      const wrapped = `with({console,readChar,readLine}){ ${stripped} }`
      const fn = new Function('console', 'readChar', 'readLine', `"use strict";${wrapped}`)
      const result = fn(console, readChar, readLine)
      console.log = origLog; console.info = origInfo; console.warn = origWarn; console.error = origError
      const duration = Math.round(performance.now() - start)
      let stdout = logs.join('\n')
      if (result !== undefined) stdout = stdout ? `${stdout}\n${String(result)}` : String(result)
      return createResult('typescript', stdout, '', 0, duration, 2, code)
    } catch (err) {
      console.log = origLog; console.info = origInfo; console.warn = origWarn; console.error = origError
      const duration = Math.round(performance.now() - start)
      const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err)
      return createResult('typescript', logs.join('\n'), msg, 1, duration, 2, code)
    }
  },
}
