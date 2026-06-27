import { useEffect } from 'react'
import { useEditor } from '../store/EditorContext'
import type { ConsoleMethod } from '../types'

interface IncomingMessage {
  type: 'console' | 'error' | 'ready'
  method?: ConsoleMethod
  args?: string[]
  msg?: string
  line?: number
  col?: number
}

const MAX_PART_LENGTH = 200

const formatParts = (args: string[]): string[] => {
  return args.map((a) => {
    if (a.length > MAX_PART_LENGTH) return a.slice(0, MAX_PART_LENGTH) + '…'
    return a
  })
}

export const useConsoleCapture = () => {
  const { addLog, setHasError } = useEditor()

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      const data = event.data as IncomingMessage
      if (!data || typeof data !== 'object') return

      if (data.type === 'console' && data.method && data.args) {
        addLog({
          method: data.method,
          parts: formatParts(data.args),
        })
      } else if (data.type === 'error' && data.msg) {
        addLog({
          method: 'error',
          parts: [`${data.msg}${data.line ? ` (Zeile ${data.line})` : ''}`],
        })
        setHasError(true)
      } else if (data.type === 'ready') {
        setHasError(false)
      }
    }

    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [addLog, setHasError])
}
