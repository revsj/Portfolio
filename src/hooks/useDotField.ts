import { useEffect, useRef } from 'react'
import { THEME_CHANGE_EVENT } from '../lib/theme'

const TAU = Math.PI * 2
const MAX_DPR = 2
const MAX_DT = 1 / 30

const MOUSE_RADIUS = 110
const TOUCH_RADIUS = 82
const MOUSE_PUSH = 20
const TOUCH_PUSH = 16
const SPRING = 95
const DAMPING = 14
const ACCENT_MIX = 0.65

type RGB = readonly [number, number, number]

const FALLBACK_LIGHT: RGB = [74, 44, 29]
const FALLBACK_DARK: RGB = [245, 236, 224]
const FALLBACK_ACCENT: RGB = [214, 58, 24]

function parseColor(value: string): RGB | null {
  const input = value.trim().toLowerCase()
  if (!input) return null

  if (input.startsWith('#')) {
    const hex = input.slice(1)
    if (hex.length === 3) {
      const r = Number.parseInt(hex[0] + hex[0], 16)
      const g = Number.parseInt(hex[1] + hex[1], 16)
      const b = Number.parseInt(hex[2] + hex[2], 16)
      return [r, g, b]
    }
    if (hex.length === 6) {
      return [
        Number.parseInt(hex.slice(0, 2), 16),
        Number.parseInt(hex.slice(2, 4), 16),
        Number.parseInt(hex.slice(4, 6), 16),
      ]
    }
    return null
  }

  const match = input.match(/^rgba?\(([^)]+)\)$/)
  if (!match) return null
  const parts = match[1].split(/[\s,/]+/).filter(Boolean).map(Number)
  if (parts.length < 3 || parts.some((part) => !Number.isFinite(part))) return null
  return [parts[0], parts[1], parts[2]]
}

function fitByte(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)))
}

/**
 * Interactive dot grid rendered on one fixed canvas behind the page.
 *
 * - Slow sine drift keeps the grid gently alive.
 * - A damped spring pushes dots away from mouse/pen/touch points, then eases
 *   them back; nearby dots blend toward the cursor vermilion.
 * - Touch listeners are passive so taps and swipes never block scrolling.
 * - Pauses while the tab is hidden and draws a single static grid under
 *   `prefers-reduced-motion: reduce`.
 */
export function useDotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let width = 0
    let height = 0
    let spacing = 28
    let dotRadius = 1.35
    let count = 0

    let homeX = new Float32Array(0)
    let homeY = new Float32Array(0)
    let phase = new Float32Array(0)
    let offsetX = new Float32Array(0)
    let offsetY = new Float32Array(0)
    let velocityX = new Float32Array(0)
    let velocityY = new Float32Array(0)
    let drawX = new Float32Array(0)
    let drawY = new Float32Array(0)
    let mixArr = new Float32Array(0)
    const affected: number[] = []

    let dotColor: RGB = FALLBACK_LIGHT
    let dotAlpha = 0.2
    let accentColor: RGB = FALLBACK_ACCENT

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
      radius: MOUSE_RADIUS,
      push: MOUSE_PUSH,
    }

    const readColors = () => {
      const styles = getComputedStyle(root)
      const dark = root.dataset.theme === 'dark'
      dotColor =
        parseColor(styles.getPropertyValue('--dot-color')) ?? (dark ? FALLBACK_DARK : FALLBACK_LIGHT)
      accentColor = parseColor(styles.getPropertyValue('--color-cursor')) ?? FALLBACK_ACCENT
      const alpha = Number.parseFloat(styles.getPropertyValue('--dot-alpha'))
      dotAlpha = Number.isFinite(alpha) ? alpha : dark ? 0.18 : 0.2
    }

    const buildGrid = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      if (width === 0 || height === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      spacing = width < 640 ? 24 : width > 1800 ? 32 : 28
      dotRadius = width < 640 ? 1.2 : 1.35

      const cols = Math.ceil(width / spacing) + 2
      const rows = Math.ceil(height / spacing) + 2
      const startX = (width - (cols - 1) * spacing) / 2
      const startY = (height - (rows - 1) * spacing) / 2

      count = cols * rows
      homeX = new Float32Array(count)
      homeY = new Float32Array(count)
      phase = new Float32Array(count)
      offsetX = new Float32Array(count)
      offsetY = new Float32Array(count)
      velocityX = new Float32Array(count)
      velocityY = new Float32Array(count)
      drawX = new Float32Array(count)
      drawY = new Float32Array(count)
      mixArr = new Float32Array(count)

      let index = 0
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          homeX[index] = startX + col * spacing
          homeY[index] = startY + row * spacing
          phase[index] = (col * 1.37 + row * 2.11) % TAU
          index += 1
        }
      }
    }

    const drawStatic = () => {
      if (count === 0) return
      ctx.clearRect(0, 0, width, height)
      ctx.beginPath()
      for (let i = 0; i < count; i += 1) {
        const x = homeX[i]
        const y = homeY[i]
        ctx.moveTo(x + dotRadius, y)
        ctx.arc(x, y, dotRadius, 0, TAU)
      }
      ctx.fillStyle = `rgba(${dotColor[0]}, ${dotColor[1]}, ${dotColor[2]}, ${dotAlpha})`
      ctx.fill()
    }

    const drawFrame = (now: number, dt: number) => {
      if (count === 0) return

      const targetStrength = pointer.active ? 1 : 0
      if (dt > 0 && pointer.strength !== targetStrength) {
        pointer.strength +=
          (targetStrength - pointer.strength) * (1 - Math.exp(-dt * 18))
        if (Math.abs(targetStrength - pointer.strength) < 0.002) {
          pointer.strength = targetStrength
        }
      }

      const hasPointer = pointer.strength > 0.002
      const pointerX = pointer.x
      const pointerY = pointer.y
      const pointerRadius = pointer.radius
      const radiusSq = pointerRadius * pointerRadius
      const pushMax = pointer.push * pointer.strength
      const [baseR, baseG, baseB] = dotColor
      const [accentR, accentG, accentB] = accentColor
      const t = now * 0.001

      ctx.clearRect(0, 0, width, height)
      ctx.beginPath()
      affected.length = 0

      for (let i = 0; i < count; i += 1) {
        const ph = phase[i]
        const driftX =
          Math.sin(t * 0.36 + ph) * 1.35 + Math.sin(t * 0.15 + ph * 0.5) * 0.9
        const driftY =
          Math.cos(t * 0.31 + ph * 1.23) * 1.25 + Math.cos(t * 0.17 + ph * 0.7) * 0.85
        const homeDriftX = homeX[i] + driftX
        const homeDriftY = homeY[i] + driftY

        let ox = offsetX[i]
        let oy = offsetY[i]
        let vx = velocityX[i]
        let vy = velocityY[i]
        let mix = 0

        if (hasPointer) {
          const dx = homeDriftX - pointerX
          const dy = homeDriftY - pointerY
          const distSq = dx * dx + dy * dy
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq)
            const falloff = 1 - dist / pointerRadius
            const smooth = falloff * falloff * (3 - 2 * falloff)
            mix = smooth * pointer.strength * ACCENT_MIX
            const nx = dist > 0.001 ? dx / dist : Math.cos(ph)
            const ny = dist > 0.001 ? dy / dist : Math.sin(ph)
            const targetX = nx * pushMax * smooth
            const targetY = ny * pushMax * smooth
            const ax = (targetX - ox) * SPRING - vx * DAMPING
            const ay = (targetY - oy) * SPRING - vy * DAMPING
            vx += ax * dt
            vy += ay * dt
            ox += vx * dt
            oy += vy * dt
          } else if (ox !== 0 || oy !== 0 || vx !== 0 || vy !== 0) {
            const ax = -ox * SPRING - vx * DAMPING
            const ay = -oy * SPRING - vy * DAMPING
            vx += ax * dt
            vy += ay * dt
            ox += vx * dt
            oy += vy * dt
          }
        } else if (ox !== 0 || oy !== 0 || vx !== 0 || vy !== 0) {
          const ax = -ox * SPRING - vx * DAMPING
          const ay = -oy * SPRING - vy * DAMPING
          vx += ax * dt
          vy += ay * dt
          ox += vx * dt
          oy += vy * dt
        }

        if (ox * ox + oy * oy < 0.0004 && vx * vx + vy * vy < 0.0004) {
          ox = 0
          oy = 0
          vx = 0
          vy = 0
        }

        offsetX[i] = ox
        offsetY[i] = oy
        velocityX[i] = vx
        velocityY[i] = vy

        const x = homeDriftX + ox
        const y = homeDriftY + oy

        if (mix > 0.012) {
          drawX[i] = x
          drawY[i] = y
          mixArr[i] = mix
          affected.push(i)
        } else {
          const radius = dotRadius
          ctx.moveTo(x + radius, y)
          ctx.arc(x, y, radius, 0, TAU)
        }
      }

      ctx.fillStyle = `rgba(${baseR}, ${baseG}, ${baseB}, ${dotAlpha})`
      ctx.fill()

      for (let j = 0; j < affected.length; j += 1) {
        const i = affected[j]
        const mix = mixArr[i]
        const r = fitByte(baseR + (accentR - baseR) * mix)
        const g = fitByte(baseG + (accentG - baseG) * mix)
        const b = fitByte(baseB + (accentB - baseB) * mix)
        const alpha = Math.min(0.56, dotAlpha + mix * 0.3)
        ctx.beginPath()
        ctx.arc(drawX[i], drawY[i], dotRadius + mix * 0.5, 0, TAU)
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
        ctx.fill()
      }
    }

    let raf = 0
    let resizeRaf = 0
    let running = false
    let lastNow = 0

    const frame = (now: number) => {
      raf = 0
      if (!running) return
      const dt = Math.min(Math.max((now - lastNow) / 1000, 0), MAX_DT)
      lastNow = now
      drawFrame(now, dt)
      raf = requestAnimationFrame(frame)
    }

    const stopLoop = () => {
      running = false
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const startLoop = () => {
      if (running || reducedMotion.matches || document.hidden || count === 0) return
      running = true
      lastNow = performance.now()
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(frame)
    }

    const resetMotion = () => {
      offsetX.fill(0)
      offsetY.fill(0)
      velocityX.fill(0)
      velocityY.fill(0)
      pointer.active = false
      pointer.strength = 0
    }

    const clearPointer = () => {
      pointer.active = false
    }

    const setPointer = (x: number, y: number, touch: boolean) => {
      if (reducedMotion.matches) return
      pointer.x = x
      pointer.y = y
      pointer.active = true
      pointer.radius = touch ? TOUCH_RADIUS : MOUSE_RADIUS
      pointer.push = touch ? TOUCH_PUSH : MOUSE_PUSH
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      setPointer(event.clientX, event.clientY, false)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      setPointer(event.clientX, event.clientY, false)
    }

    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) setPointer(touch.clientX, touch.clientY, true)
    }

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) setPointer(touch.clientX, touch.clientY, true)
    }

    const onTouchEnd = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) setPointer(touch.clientX, touch.clientY, true)
      else clearPointer()
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
        pointer.active = false
        pointer.strength = 0
        return
      }
      if (reducedMotion.matches) {
        drawStatic()
      } else {
        startLoop()
      }
    }

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        stopLoop()
        resetMotion()
        drawStatic()
      } else {
        startLoop()
      }
    }

    const onThemeChange = () => {
      readColors()
      if (reducedMotion.matches) {
        drawStatic()
      } else {
        // Redraw now so the View Transition's incoming snapshot has the new dot color.
        drawFrame(performance.now(), 0)
      }
    }

    const resize = () => {
      resizeRaf = 0
      buildGrid()
      if (reducedMotion.matches) {
        resetMotion()
        drawStatic()
        return
      }
      const now = performance.now()
      drawFrame(now, 0)
      if (!running) startLoop()
    }

    const scheduleResize = () => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(resize)
    }

    readColors()
    buildGrid()
    if (reducedMotion.matches) {
      drawStatic()
    } else {
      drawFrame(performance.now(), 0)
      startLoop()
    }

    const observer = new ResizeObserver(scheduleResize)
    observer.observe(canvas)

    window.addEventListener('resize', scheduleResize)
    window.addEventListener(THEME_CHANGE_EVENT, onThemeChange)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })
    window.addEventListener('blur', clearPointer)
    document.addEventListener('mouseleave', clearPointer)
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener('change', onMotionChange)

    return () => {
      stopLoop()
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      observer.disconnect()
      window.removeEventListener('resize', scheduleResize)
      window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
      window.removeEventListener('blur', clearPointer)
      document.removeEventListener('mouseleave', clearPointer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedMotion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return canvasRef
}
