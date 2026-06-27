import type { Runtime } from './Runtime'
import { createResult } from './Runtime'

const WS = { SPACE: ' ', TAB: '\t', LF: '\n' }
const STACK_SIZE = 1024
const MAX_STEPS = 1_000_000

const runWhitespace = (raw: string, stdin: string): { stdout: string; stderr: string; exitCode: number } => {
  const code: string[] = []
  for (const c of raw) {
    if (c === ' ' || c === '\t' || c === '\n') code.push(c)
  }
  if (code.length === 0) {
    return { stdout: '', stderr: 'Whitespace: Keine ausführbaren Zeichen gefunden (nur Leerzeichen, Tabs, Newlines).', exitCode: 1 }
  }

  const stack: number[] = new Array(STACK_SIZE).fill(0)
  let sp = 0
  let pc = 0
  let callStack: number[] = []
  let labels: Record<string, number> = {}
  let callLabels: Record<string, number> = {}
  let output = ''
  let inputIdx = 0
  const stdinStr = stdin
  let steps = 0

  const parseLabel = (start: number): { name: string; end: number } => {
    let s = ''
    let i = start
    while (i < code.length && code[i] !== '\n') {
      s += code[i]
      i++
    }
    return { name: s, end: i }
  }

  const push = (v: number) => {
    if (sp >= STACK_SIZE) throw new Error('Stack overflow')
    stack[sp++] = v
  }

  const pop = (): number => {
    if (sp <= 0) throw new Error('Stack underflow')
    return stack[--sp]
  }

  const readNumber = (start: number): { value: number; end: number } => {
    let sign = 1
    let i = start
    if (code[i] === WS.SPACE) { sign = 1; i++ } else if (code[i] === WS.TAB) { sign = -1; i++ }
    let n = ''
    while (i < code.length && code[i] !== '\n') {
      n += code[i] === WS.SPACE ? '0' : '1'
      i++
    }
    return { value: sign * parseInt(n || '0', 2), end: i }
  }

  try {
    // First pass: collect labels
    for (let i = 0; i < code.length; i++) {
      if (code[i] === WS.LF) {
        const imp = code.slice(i + 1, i + 3).join('')
        if (imp === '  ' || imp === ' \t') {
        const isCall = imp === ' \t'
        const { name, end } = parseLabel(i + 3)
          if (isCall) callLabels[name] = end + 1
          else labels[name] = end + 1
          i = end
        }
      }
    }

    pc = 0
    while (pc < code.length && steps < MAX_STEPS) {
      if (code[pc] === WS.SPACE) {
        // Stack manipulation
        const c = code[pc + 1]
        if (c === WS.SPACE) {
          const { value, end } = readNumber(pc + 2)
          push(value)
          pc = end + 1
        } else if (c === WS.LF) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            const v = pop(); push(v); push(v)
          } else if (a === WS.LF) {
            const v = pop(); push(v); push(v); push(v)
          } else if (a === WS.TAB) {
            const a2 = pop(); const b = pop(); push(a2); push(b)
          } else {
            pc += 3
            continue
          }
          pc += 3
        } else if (c === WS.TAB) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            const v = pop(); discard: { void v }
          } else if (a === WS.LF) {
            const depth = pop(); for (let i = 0; i < depth; i++) pop()
          } else if (a === WS.TAB) {
            const depth = pop(); for (let i = 0; i < depth; i++) {
              const v = pop(); push(v)
            }
          }
          pc += 3
        } else {
          pc++
        }
      } else if (code[pc] === WS.TAB) {
        const c = code[pc + 1]
        if (c === WS.SPACE) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            const a2 = pop(); const b = pop(); push(b + a2)
          } else if (a === WS.TAB) {
            const a2 = pop(); const b = pop(); push(b - a2)
          } else if (a === WS.LF) {
            const a2 = pop(); const b = pop(); push(b * a2)
          }
          pc += 3
        } else if (c === WS.TAB) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            const v = pop(); output += String.fromCharCode(v & 0xff)
          } else if (a === WS.TAB) {
            const v = pop(); output += (v).toString()
          } else if (a === WS.LF) {
            if (inputIdx < stdinStr.length) {
              push(stdinStr.charCodeAt(inputIdx++))
            } else {
              push(0)
            }
          }
          pc += 3
        } else if (c === WS.LF) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            callStack.push(pc + 3)
            const addr = pop()
            pc = addr
          } else if (a === WS.TAB) {
            pc = callStack.pop() ?? pc
          } else if (a === WS.LF) {
            pc = pc
          }
        } else {
          pc++
        }
      } else if (code[pc] === WS.LF) {
        const c = code[pc + 1]
        if (c === WS.SPACE) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            // mark label - skip
            const { end } = parseLabel(pc + 3)
            pc = end + 1
          } else if (a === WS.TAB) {
            const a2 = pop(); const b = pop(); if (a2 === 0) throw new Error('Div by zero')
            push(Math.floor(b / a2))
          } else if (a === WS.LF) {
            const a2 = pop(); const b = pop(); push(b % a2)
          }
        } else if (c === WS.TAB) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            const { name, end } = parseLabel(pc + 3)
            pc = callLabels[name] ?? end + 1
          } else if (a === WS.TAB) {
            const { name, end } = parseLabel(pc + 3)
            pc = callLabels[name] ?? end + 1
          } else if (a === WS.LF) {
            return { stdout: output, stderr: '', exitCode: 0 }
          }
        } else if (c === WS.LF) {
          const a = code[pc + 2]
          if (a === WS.SPACE) {
            const addr = pop(); const cond = pop(); if (cond === 0) pc = addr
            else pc += 3
          } else if (a === WS.TAB) {
            const addr = pop(); const cond = pop(); if (cond < 0) pc = addr
            else pc += 3
          }
        } else {
          pc++
        }
      } else {
        pc++
      }
      steps++
    }

    if (steps >= MAX_STEPS) {
      return { stdout: output, stderr: 'Whitespace: Maximale Schritte erreicht.', exitCode: 1 }
    }
    return { stdout: output, stderr: '', exitCode: 0 }
  } catch (err) {
    return {
      stdout: output,
      stderr: `Whitespace-Fehler: ${err instanceof Error ? err.message : String(err)}`,
      exitCode: 1,
    }
  }
}

export const whitespaceRuntime: Runtime = {
  id: 'whitespace',
  isLoaded: () => true,
  run: async (code, stdin) => {
    const start = performance.now()
    const { stdout, stderr, exitCode } = runWhitespace(code, stdin)
    const duration = Math.round(performance.now() - start)
    return createResult('whitespace', stdout, stderr, exitCode, duration, 1, code)
  },
}
