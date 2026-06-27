import type { LanguageId, RunResult } from '../../types'
import type { Runtime } from './Runtime'
import { brainfuckRuntime } from './brainfuck'
import { whitespaceRuntime } from './whitespace'
import { javascriptRuntime } from './javascript'
import { typescriptRuntime } from './typescript'
import { coffeescriptRuntime, livescriptRuntime } from './transpilers'
import { logoRuntime, basicRuntime, forthRuntime } from './interpreters'
import { pythonRuntime } from './python'
import { luaRuntime } from './lua'
import { sqlRuntime } from './sql'
import { createShowcaseRuntime } from './showcase'
import { getLanguageById } from '../languages'

const T1_RUNTIMES: Record<string, Runtime> = {
  javascript: javascriptRuntime,
  python: pythonRuntime,
  'python-scr': pythonRuntime,
  'python-data': pythonRuntime,
  lua: luaRuntime,
  'lua-scr': luaRuntime,
  sql: sqlRuntime,
  'sql-data': sqlRuntime,
  brainfuck: brainfuckRuntime,
  whitespace: whitespaceRuntime,
  scheme: createShowcaseRuntime('scheme'), // BiwaScheme needs separate setup
  r: createShowcaseRuntime('r'),           // WebR is complex
  'r-data': createShowcaseRuntime('r'),
  php: createShowcaseRuntime('php'),        // php-wasm ~2MB, deferred
  'php-scr': createShowcaseRuntime('php'),
  ruby: createShowcaseRuntime('ruby'),      // ruby.wasm ~5MB, deferred
}

const T2_RUNTIMES: Record<string, Runtime> = {
  typescript: typescriptRuntime,
  coffeescript: coffeescriptRuntime,
  livescript: livescriptRuntime,
  rescript: typescriptRuntime,
}

const T3_RUNTIMES: Record<string, Runtime> = {
  logo: logoRuntime,
  basic: basicRuntime,
  forth: forthRuntime,
}

const runtimeCache: Map<string, Runtime> = new Map()

export const getRuntime = (id: LanguageId): Runtime => {
  if (runtimeCache.has(id)) return runtimeCache.get(id)!

  const lang = getLanguageById(id)
  if (!lang) {
    return createShowcaseRuntime(id)
  }

  let runtime: Runtime | undefined
  if (lang.tier === 1) runtime = T1_RUNTIMES[id]
  else if (lang.tier === 2) runtime = T2_RUNTIMES[id]
  else if (lang.tier === 3) runtime = T3_RUNTIMES[id]

  if (!runtime) {
    runtime = createShowcaseRuntime(id)
  }

  runtimeCache.set(id, runtime)
  return runtime
}

export const hasRealExecution = (id: LanguageId): boolean => {
  const lang = getLanguageById(id)
  if (!lang) return false
  return lang.tier === 1 || lang.tier === 2 || lang.tier === 3
}

export const runCode = async (id: LanguageId, code: string, stdin: string): Promise<RunResult> => {
  const runtime = getRuntime(id)
  if (runtime.load && !runtime.isLoaded()) {
    await runtime.load()
  }
  return runtime.run(code, stdin)
}
