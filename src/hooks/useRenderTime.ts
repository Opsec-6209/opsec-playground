import { useEffect, useRef, useCallback } from 'react'

export function useRenderTime(deps: unknown[]) {
  const startRef = useRef<number>(0)
  const callbackRef = useRef<((ms: number) => void) | undefined>(undefined)

  useEffect(() => {
    startRef.current = performance.now()
  }, deps)

  const reportRender = useCallback(() => {
    if (callbackRef.current) {
      const ms = performance.now() - startRef.current
      callbackRef.current(Math.round(ms))
    }
  }, [])

  const setOnRender = useCallback((cb: (ms: number) => void) => {
    callbackRef.current = cb
  }, [])

  return { reportRender, setOnRender }
}
