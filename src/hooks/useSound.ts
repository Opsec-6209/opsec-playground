import { useRef, useCallback } from 'react'
import { useAppMode } from '../store/AppContext'

type SoundType = 'click' | 'save' | 'error' | 'success' | 'tab' | 'pop'

export const useSound = () => {
  const ctxRef = useRef<AudioContext | null>(null)
  const { soundEnabled } = useAppMode()

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctxRef.current = new Ctor()
    }
    if (ctxRef.current?.state === 'suspended') {
      ctxRef.current.resume()
    }
    return ctxRef.current
  }, [])

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08) => {
      if (!soundEnabled) return
      try {
        const ctx = getCtx()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = type
        osc.frequency.value = freq
        osc.connect(gain)
        gain.connect(ctx.destination)
        const now = ctx.currentTime
        gain.gain.setValueAtTime(volume, now)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
        osc.start(now)
        osc.stop(now + duration)
      } catch {
        // ignore
      }
    },
    [soundEnabled, getCtx]
  )

  const playChord = useCallback(
    (freqs: number[], duration = 0.3, volume = 0.05) => {
      if (!soundEnabled) return
      freqs.forEach((f) => playTone(f, duration, 'sine', volume))
    },
    [soundEnabled, playTone]
  )

  const play = useCallback(
    (type: SoundType) => {
      switch (type) {
        case 'click':
          playTone(800, 0.05, 'square', 0.03)
          break
        case 'tab':
          playTone(600, 0.08, 'sine', 0.05)
          break
        case 'save':
          playTone(500, 0.1, 'sine', 0.06)
          setTimeout(() => playTone(750, 0.1, 'sine', 0.06), 60)
          break
        case 'pop':
          playTone(1000, 0.06, 'sine', 0.05)
          break
        case 'error':
          playTone(200, 0.2, 'square', 0.06)
          break
        case 'success':
          playChord([523.25, 659.25, 783.99], 0.4, 0.04)
          break
      }
    },
    [playTone, playChord]
  )

  return play
}
