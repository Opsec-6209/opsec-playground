import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

const runBrainfuck = (code: string, stdin: string): { stdout: string; stderr: string; exitCode: number } => {
  const tape = new Uint8Array(30000)
  let ptr = 0
  let pc = 0
  let output = ''
  let inputIdx = 0
  const stdinStr = stdin

  const findMatching = (start: number, open: string, close: string): number => {
    let depth = 1
    for (let i = start + 1; i < code.length; i++) {
      if (code[i] === open) depth++
      else if (code[i] === close) depth--
      if (depth === 0) return i
    }
    return -1
  }

  const findMatchingBack = (start: number, open: string, close: string): number => {
    let depth = 1
    for (let i = start - 1; i >= 0; i--) {
      if (code[i] === close) depth++
      else if (code[i] === open) depth--
      if (depth === 0) return i
    }
    return -1
  }

  const MAX_STEPS = 1_000_000
  let steps = 0

  try {
    while (pc < code.length && steps < MAX_STEPS) {
      const cmd = code[pc]
      switch (cmd) {
        case '>':
          ptr++
          if (ptr >= tape.length) ptr = 0
          break
        case '<':
          ptr--
          if (ptr < 0) ptr = tape.length - 1
          break
        case '+':
          tape[ptr] = (tape[ptr] + 1) & 0xff
          break
        case '-':
          tape[ptr] = (tape[ptr] - 1) & 0xff
          break
        case '.':
          output += String.fromCharCode(tape[ptr])
          break
        case ',':
          if (inputIdx < stdinStr.length) {
            tape[ptr] = stdinStr.charCodeAt(inputIdx++)
          } else {
            tape[ptr] = 0
          }
          break
        case '[':
          if (tape[ptr] === 0) {
            const match = findMatching(pc, '[', ']')
            if (match === -1) throw new Error(`Unmatched [ at ${pc}`)
            pc = match
          }
          break
        case ']':
          if (tape[ptr] !== 0) {
            const match = findMatchingBack(pc, '[', ']')
            if (match === -1) throw new Error(`Unmatched ] at ${pc}`)
            pc = match
          }
          break
        default:
          break
      }
      pc++
      steps++
    }
    if (steps >= MAX_STEPS) {
      return { stdout: output, stderr: '⚠️ Maximale Schritte (1M) erreicht. Abbruch.', exitCode: 1 }
    }
    return { stdout: output, stderr: '', exitCode: 0 }
  } catch (err) {
    return {
      stdout: output,
      stderr: `Brainfuck-Fehler: ${err instanceof Error ? err.message : String(err)}`,
      exitCode: 1,
    }
  }
}

export const brainfuckRuntime: Runtime = {
  id: 'brainfuck',
  isLoaded: () => true,
  run: async (code, stdin) => {
    const start = performance.now()
    const { stdout, stderr, exitCode } = runBrainfuck(code, stdin)
    const duration = Math.round(performance.now() - start)
    return createResult('brainfuck', stdout, stderr, exitCode, duration, 1, code)
  },
}
