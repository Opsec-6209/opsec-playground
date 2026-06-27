import { useEffect, useRef, useCallback } from 'react'

interface ConfettiProps {
  trigger: number
  originX?: number
  originY?: number
}

const COLORS = ['#5b5bf5', '#f472b6', '#fbbf24', '#10b981', '#06b6d4', '#a78bfa']

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  rotation: number
  rotationSpeed: number
  life: number
  shape: 'square' | 'circle' | 'triangle'
}

export const Confetti = ({ trigger, originX, originY }: ConfettiProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number | null>(null)
  const lastTriggerRef = useRef(0)

  const fire = useCallback((x: number, y: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = reduced ? 20 : 80

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const velocity = 6 + Math.random() * 10
      const shapes: Array<'square' | 'circle' | 'triangle'> = ['square', 'circle', 'triangle']
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 6,
        size: 6 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
        life: 1,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      })
    }
  }, [])

  useEffect(() => {
    if (trigger === 0 || trigger === lastTriggerRef.current) return
    lastTriggerRef.current = trigger

    const x = originX ?? window.innerWidth / 2
    const y = originY ?? window.innerHeight / 2
    fire(x, y)
  }, [trigger, originX, originY, fire])

  useEffect(() => {
    const cvs = canvasRef.current
    if (!cvs) return
    const ctx = cvs.getContext('2d')
    if (!ctx) return

    const resize = () => {
      cvs.width = window.innerWidth
      cvs.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const animate = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height)
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0)
      particlesRef.current.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.35
        p.vx *= 0.99
        p.rotation += p.rotationSpeed
        p.life -= 0.012

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = p.color

        if (p.shape === 'square') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
        } else if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.moveTo(0, -p.size / 2)
          ctx.lineTo(p.size / 2, p.size / 2)
          ctx.lineTo(-p.size / 2, p.size / 2)
          ctx.closePath()
          ctx.fill()
        }
        ctx.restore()
      })

      if (particlesRef.current.length > 0) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        animationRef.current = null
      }
    }

    const checkAndAnimate = () => {
      if (particlesRef.current.length > 0 && animationRef.current === null) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    const interval = setInterval(checkAndAnimate, 100)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', resize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 99999,
      }}
    />
  )
}
