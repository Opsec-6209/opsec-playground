import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/'

declare global {
  interface Window {
    loadPyodide: (opts?: { indexURL?: string }) => Promise<any>
    pythonStdin: (() => string | null) | undefined
  }
}

let pyodideInstance: any = null
let loadPromise: Promise<void> | null = null

export const pythonRuntime: Runtime = {
  id: 'python',
  isLoaded: () => pyodideInstance !== null,

  load: async (onProgress?: (pct: number) => void) => {
    if (pyodideInstance) return
    if (loadPromise) {
      await loadPromise
      return
    }

    loadPromise = (async () => {
      onProgress?.(5)

      // Load pyodide.js via script tag
      if (!window.loadPyodide) {
        const script = document.createElement('script')
        script.src = PYODIDE_INDEX + 'pyodide.js'
        const loaded = new Promise<void>((resolve, reject) => {
          script.onload = () => resolve()
          script.onerror = () => reject(new Error('Konnte Pyodide-Script nicht laden'))
        })
        document.head.appendChild(script)
        await loaded
        onProgress?.(40)
      }

      pyodideInstance = await window.loadPyodide({
        indexURL: PYODIDE_INDEX,
      })
      onProgress?.(85)

      const py = pyodideInstance
      await py.runPythonAsync(`
import sys as _sys
class _StdinProxy:
    def readline(self):
        from js import window
        line = window.pythonStdin()
        return line + "\\n" if line is not None else ""
_sys.stdin = _StdinProxy()
      `)
      onProgress?.(100)
    })()

    await loadPromise
  },

  run: async (code, stdin) => {
    if (!pyodideInstance) throw new Error('Pyodide noch nicht geladen')

    const start = performance.now()
    const stdout: string[] = []
    const stderr: string[] = []

    const lines = stdin.split('\n')
    let idx = 0
    window.pythonStdin = () => (idx < lines.length ? lines[idx++] : null)

    try {
      const py = pyodideInstance
      py.setStdout({ batched: (s: string) => { stdout.push(s) } })
      py.setStderr({ batched: (s: string) => { stderr.push(s) } })

      await py.runPythonAsync(code)

      const ms = Math.round(performance.now() - start)
      return createResult('python', stdout.join(''), stderr.join(''), stderr.length > 0 ? 1 : 0, ms, 1, code)
    } catch (err: any) {
      const ms = Math.round(performance.now() - start)
      stderr.push(err?.message ?? String(err))
      return createResult('python', stdout.join(''), stderr.join('\n'), 1, ms, 1, code)
    } finally {
      window.pythonStdin = undefined
    }
  },
}
