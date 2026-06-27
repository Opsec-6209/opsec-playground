import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

let enginePromise: Promise<any> | null = null
let luaEngine: any = null

export const luaRuntime: Runtime = {
  id: 'lua',
  isLoaded: () => luaEngine !== null,

  load: async (onProgress?: (pct: number) => void) => {
    if (luaEngine) return
    if (enginePromise) {
      await enginePromise
      return
    }

    enginePromise = (async () => {
      onProgress?.(10)
      const { LuaFactory } = await import('wasmoon')
      onProgress?.(50)
      const factory = new LuaFactory(undefined, '/wasm/glue.wasm')
      luaEngine = await factory.createEngine()
      onProgress?.(100)
    })()

    await enginePromise
  },

  run: async (code, stdin) => {
    if (!luaEngine) throw new Error('Lua-Engine noch nicht geladen')

    const start = performance.now()
    const stdout: string[] = []
    const stderr: string[] = []

    const lines = stdin.split('\n')
    let idx = 0

    try {
      const engine = luaEngine

      // Capture print
      engine.global.set('print', (...args: any[]) => {
        stdout.push(args.map(String).join('\t'))
      })

      // stdin via io.read()
      engine.global.set('luaReadLine', () => {
        return idx < lines.length ? lines[idx++] : null
      })

      // Override io.read with proxy that reads from stdin
      await engine.doString(`
        local _io_read = io.read
        io.read = function(...)
          local arg = ...
          if arg == nil or arg == "*l" or arg == "*L" then
            return luaReadLine()
          end
          return _io_read(...)
        end
      `)

      // Run user code
      await engine.doString(code)

      const ms = Math.round(performance.now() - start)
      return createResult('lua', stdout.join('\n'), stderr.join('\n'), 0, ms, 1, code)
    } catch (err: any) {
      const ms = Math.round(performance.now() - start)
      const msg = err?.message ?? String(err)
      stderr.push(msg)
      return createResult('lua', stdout.join('\n'), stderr.join('\n'), 1, ms, 1, code)
    }
  },
}
