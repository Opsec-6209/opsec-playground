import type { LanguageId, RunResult } from '../../types'

export interface Runtime {
  id: LanguageId
  load?: () => Promise<void>
  isLoaded: () => boolean
  run(code: string, stdin: string): Promise<RunResult>
}

export const createResult = (
  language: LanguageId,
  stdout: string,
  stderr: string,
  exitCode: number,
  durationMs: number,
  tier: 1 | 2 | 3 | 4,
  code: string
): RunResult => ({
  id: Date.now() + Math.random(),
  language,
  stdout,
  stderr,
  exitCode,
  durationMs,
  tier,
  timestamp: Date.now(),
  code,
})

export const sleep = (ms: number): Promise<void> =>
  new Promise((res) => setTimeout(res, ms))
