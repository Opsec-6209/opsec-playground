import type { Runtime } from './Runtime'
import { createResult } from './Runtime'
import { getLanguageById } from '../languages'

export const createShowcaseRuntime = (id: string): Runtime => ({
  id,
  isLoaded: () => true,
  run: async (code) => {
    const start = performance.now()
    const lang = getLanguageById(id)
    const name = lang?.name ?? id
    const stdout = `ℹ️ ${name} (Showcase-Modus)\n` +
      '────────────────────────────\n' +
      'Echte Ausführung ist für diese Sprache noch nicht implementiert.\n' +
      'Du kannst den Code bearbeiten und die Syntax-Highlighting genießen.\n\n' +
      'Tipp: Wechsle zu JavaScript, TypeScript, Python, Lua, SQL, Brainfuck oder Whitespace für echte Ausführung.\n'
    const duration = Math.round(performance.now() - start)
    return createResult(id, stdout, '', 0, duration, 4, code)
  },
})
