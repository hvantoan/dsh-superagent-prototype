/**
 * HiDPI `<canvas>` icon renderer for `@local/dsh-agent-browser-sidebar`.
 * Renders crisp, colorful, Retina-scaled icons harmonious with both light and
 * dark themes.
 */
import { useEffect, useRef } from 'react'

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rad, y)
  ctx.arcTo(x + w, y, x + w, y + h, rad)
  ctx.arcTo(x + w, y + h, x, y + h, rad)
  ctx.arcTo(x, y + h, x, y, rad)
  ctx.arcTo(x, y, x + w, y, rad)
  ctx.closePath()
}

function drawBack(ctx, s) {
  const grad = ctx.createLinearGradient(0, 0, s, s)
  grad.addColorStop(0, '#3B82F6')
  grad.addColorStop(1, '#2563EB')
  ctx.strokeStyle = grad
  ctx.lineWidth = s * 0.125
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(s * 0.63, s * 0.22)
  ctx.lineTo(s * 0.33, s * 0.5)
  ctx.lineTo(s * 0.63, s * 0.78)
  ctx.stroke()
}

function drawForward(ctx, s) {
  const grad = ctx.createLinearGradient(0, 0, s, s)
  grad.addColorStop(0, '#3B82F6')
  grad.addColorStop(1, '#2563EB')
  ctx.strokeStyle = grad
  ctx.lineWidth = s * 0.125
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(s * 0.37, s * 0.22)
  ctx.lineTo(s * 0.67, s * 0.5)
  ctx.lineTo(s * 0.37, s * 0.78)
  ctx.stroke()
}

function drawReload(ctx, s) {
  const grad = ctx.createLinearGradient(0, 0, s, s)
  grad.addColorStop(0, '#06B6D4')
  grad.addColorStop(1, '#0D9488')
  ctx.strokeStyle = grad
  ctx.lineWidth = s * 0.12
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.arc(s * 0.5, s * 0.5, s * 0.31, -Math.PI * 0.15, Math.PI * 1.55, false)
  ctx.stroke()
  // Arrowhead
  ctx.beginPath()
  ctx.moveTo(s * 0.78, s * 0.17)
  ctx.lineTo(s * 0.80, s * 0.39)
  ctx.lineTo(s * 0.58, s * 0.36)
  ctx.stroke()
}

function drawEnter(ctx, s) {
  const grad = ctx.createLinearGradient(0, 0, s, s)
  grad.addColorStop(0, '#10B981')
  grad.addColorStop(1, '#059669')
  ctx.strokeStyle = grad
  ctx.lineWidth = s * 0.125
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(s * 0.78, s * 0.22)
  ctx.lineTo(s * 0.78, s * 0.52)
  ctx.quadraticCurveTo(s * 0.78, s * 0.66, s * 0.64, s * 0.66)
  ctx.lineTo(s * 0.24, s * 0.66)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(s * 0.42, s * 0.48)
  ctx.lineTo(s * 0.23, s * 0.66)
  ctx.lineTo(s * 0.42, s * 0.84)
  ctx.stroke()
}

function drawDesktop(ctx, s) {
  const screenGrad = ctx.createLinearGradient(s * 0.1, s * 0.15, s * 0.9, s * 0.7)
  screenGrad.addColorStop(0, '#6366F1')
  screenGrad.addColorStop(1, '#0EA5E9')
  roundRect(ctx, s * 0.1, s * 0.14, s * 0.8, s * 0.54, s * 0.1)
  ctx.fillStyle = screenGrad
  ctx.fill()
  ctx.strokeStyle = '#4F46E5'
  ctx.lineWidth = s * 0.06
  ctx.stroke()

  // Subtle screen shine
  roundRect(ctx, s * 0.18, s * 0.22, s * 0.64, s * 0.18, s * 0.04)
  ctx.fillStyle = 'rgba(255,255,255,0.28)'
  ctx.fill()

  // Stand
  ctx.strokeStyle = '#6366F1'
  ctx.lineWidth = s * 0.09
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(s * 0.5, s * 0.70)
  ctx.lineTo(s * 0.5, s * 0.85)
  ctx.moveTo(s * 0.31, s * 0.86)
  ctx.lineTo(s * 0.69, s * 0.86)
  ctx.stroke()
}

function drawTablet(ctx, s) {
  const screenGrad = ctx.createLinearGradient(s * 0.2, s * 0.1, s * 0.8, s * 0.9)
  screenGrad.addColorStop(0, '#8B5CF6')
  screenGrad.addColorStop(1, '#3B82F6')
  roundRect(ctx, s * 0.19, s * 0.1, s * 0.62, s * 0.8, s * 0.1)
  ctx.fillStyle = screenGrad
  ctx.fill()
  ctx.strokeStyle = '#6D28D9'
  ctx.lineWidth = s * 0.06
  ctx.stroke()

  roundRect(ctx, s * 0.27, s * 0.19, s * 0.46, s * 0.54, s * 0.04)
  ctx.fillStyle = 'rgba(255,255,255,0.24)'
  ctx.fill()

  ctx.fillStyle = '#FFFFFF'
  ctx.beginPath()
  ctx.arc(s * 0.5, s * 0.81, s * 0.04, 0, Math.PI * 2)
  ctx.fill()
}

function drawMobile(ctx, s) {
  const screenGrad = ctx.createLinearGradient(s * 0.25, s * 0.08, s * 0.75, s * 0.92)
  screenGrad.addColorStop(0, '#0EA5E9')
  screenGrad.addColorStop(1, '#10B981')
  roundRect(ctx, s * 0.27, s * 0.08, s * 0.46, s * 0.84, s * 0.1)
  ctx.fillStyle = screenGrad
  ctx.fill()
  ctx.strokeStyle = '#0284C7'
  ctx.lineWidth = s * 0.06
  ctx.stroke()

  roundRect(ctx, s * 0.34, s * 0.17, s * 0.32, s * 0.56, s * 0.04)
  ctx.fillStyle = 'rgba(255,255,255,0.24)'
  ctx.fill()

  ctx.fillStyle = '#FFFFFF'
  ctx.beginPath()
  ctx.arc(s * 0.5, s * 0.82, s * 0.038, 0, Math.PI * 2)
  ctx.fill()
}

function drawGear(ctx, s) {
  const cx = s * 0.5
  const cy = s * 0.5
  const outer = s * 0.42
  const inner = s * 0.30
  const teeth = 8
  const grad = ctx.createLinearGradient(0, 0, s, s)
  grad.addColorStop(0, '#F59E0B')
  grad.addColorStop(1, '#EA580C')

  ctx.beginPath()
  for (let i = 0; i < teeth * 2; i += 1) {
    const angle = (i * Math.PI) / teeth
    const radius = i % 2 === 0 ? outer : inner
    const x = cx + Math.cos(angle) * radius
    const y = cy + Math.sin(angle) * radius
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fillStyle = grad
  ctx.fill()

  ctx.beginPath()
  ctx.arc(cx, cy, s * 0.15, 0, Math.PI * 2)
  ctx.fillStyle = '#FFF7ED'
  ctx.fill()
  ctx.strokeStyle = '#C2410C'
  ctx.lineWidth = s * 0.04
  ctx.stroke()
}

function drawGlobe(ctx, s) {
  const cx = s * 0.5
  const cy = s * 0.5
  const r = s * 0.4
  const grad = ctx.createRadialGradient(s * 0.35, s * 0.32, r * 0.1, cx, cy, r)
  grad.addColorStop(0, '#38BDF8')
  grad.addColorStop(0.55, '#0EA5E9')
  grad.addColorStop(1, '#2563EB')

  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = grad
  ctx.fill()

  ctx.strokeStyle = 'rgba(255,255,255,0.85)'
  ctx.lineWidth = Math.max(0.9, s * 0.065)
  ctx.beginPath()
  ctx.ellipse(cx, cy, r * 0.48, r * 0.96, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(cx - r * 0.94, cy)
  ctx.lineTo(cx + r * 0.94, cy)
  ctx.stroke()
}

function drawLocal(ctx, s) {
  const cx = s * 0.5
  const cy = s * 0.5
  const r = s * 0.4
  const grad = ctx.createRadialGradient(s * 0.35, s * 0.32, r * 0.1, cx, cy, r)
  grad.addColorStop(0, '#34D399')
  grad.addColorStop(0.55, '#10B981')
  grad.addColorStop(1, '#0D9488')

  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = grad
  ctx.fill()

  ctx.strokeStyle = 'rgba(255,255,255,0.88)'
  ctx.lineWidth = Math.max(0.9, s * 0.07)
  ctx.beginPath()
  ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2)
  ctx.stroke()
  ctx.fillStyle = '#FFFFFF'
  ctx.beginPath()
  ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2)
  ctx.fill()
}

function drawPlus(ctx, s) {
  const grad = ctx.createLinearGradient(0, 0, s, s)
  grad.addColorStop(0, '#0EA5E9')
  grad.addColorStop(1, '#0D9488')
  ctx.strokeStyle = grad
  ctx.lineWidth = s * 0.14
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(s * 0.5, s * 0.22)
  ctx.lineTo(s * 0.5, s * 0.78)
  ctx.moveTo(s * 0.22, s * 0.5)
  ctx.lineTo(s * 0.78, s * 0.5)
  ctx.stroke()
}

function drawClose(ctx, s) {
  ctx.strokeStyle = '#E11D48'
  ctx.lineWidth = s * 0.13
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(s * 0.26, s * 0.26)
  ctx.lineTo(s * 0.74, s * 0.74)
  ctx.moveTo(s * 0.74, s * 0.26)
  ctx.lineTo(s * 0.26, s * 0.74)
  ctx.stroke()
}

function drawEmptyBrowser(ctx, s) {
  const x = s * 0.08
  const y = s * 0.14
  const w = s * 0.84
  const h = s * 0.72

  // Body
  const bodyGrad = ctx.createLinearGradient(x, y, x + w, y + h)
  bodyGrad.addColorStop(0, '#EFF6FF')
  bodyGrad.addColorStop(1, '#ECFEFF')
  roundRect(ctx, x, y, w, h, s * 0.12)
  ctx.fillStyle = bodyGrad
  ctx.fill()

  const borderGrad = ctx.createLinearGradient(x, y, x + w, y + h)
  borderGrad.addColorStop(0, '#3B82F6')
  borderGrad.addColorStop(1, '#0D9488')
  ctx.strokeStyle = borderGrad
  ctx.lineWidth = s * 0.045
  ctx.stroke()

  // Title bar
  ctx.save()
  roundRect(ctx, x, y, w, h, s * 0.12)
  ctx.clip()
  ctx.fillStyle = 'rgba(59, 130, 246, 0.14)'
  ctx.fillRect(x, y, w, s * 0.19)
  ctx.restore()

  ctx.strokeStyle = 'rgba(59, 130, 246, 0.28)'
  ctx.lineWidth = Math.max(0.8, s * 0.025)
  ctx.beginPath()
  ctx.moveTo(x, y + s * 0.19)
  ctx.lineTo(x + w, y + s * 0.19)
  ctx.stroke()

  // Traffic light dots
  const dots = ['#FF5F57', '#FEBC2E', '#28C840']
  dots.forEach((color, i) => {
    ctx.beginPath()
    ctx.arc(x + s * (0.11 + i * 0.095), y + s * 0.095, s * 0.032, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
  })

  // Center play/globe accent
  const triGrad = ctx.createLinearGradient(s * 0.4, s * 0.42, s * 0.65, s * 0.72)
  triGrad.addColorStop(0, '#0EA5E9')
  triGrad.addColorStop(1, '#0D9488')
  ctx.beginPath()
  ctx.moveTo(s * 0.43, s * 0.45)
  ctx.lineTo(s * 0.64, s * 0.58)
  ctx.lineTo(s * 0.43, s * 0.71)
  ctx.closePath()
  ctx.fillStyle = triGrad
  ctx.fill()
}

function drawCustomSize(ctx, s) {
  const grad = ctx.createLinearGradient(s * 0.1, s * 0.1, s * 0.9, s * 0.9)
  grad.addColorStop(0, '#EC4899')
  grad.addColorStop(1, '#8B5CF6')
  roundRect(ctx, s * 0.12, s * 0.16, s * 0.76, s * 0.68, s * 0.1)
  ctx.strokeStyle = grad
  ctx.lineWidth = s * 0.08
  ctx.stroke()

  ctx.fillStyle = 'rgba(139, 92, 246, 0.18)'
  ctx.fill()

  // Diagonal resize arrows
  ctx.strokeStyle = grad
  ctx.lineWidth = s * 0.08
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(s * 0.34, s * 0.66)
  ctx.lineTo(s * 0.66, s * 0.34)
  ctx.moveTo(s * 0.50, s * 0.34)
  ctx.lineTo(s * 0.66, s * 0.34)
  ctx.lineTo(s * 0.66, s * 0.50)
  ctx.moveTo(s * 0.50, s * 0.66)
  ctx.lineTo(s * 0.34, s * 0.66)
  ctx.lineTo(s * 0.34, s * 0.50)
  ctx.stroke()
}

const DRAWERS = {
  back: drawBack,
  forward: drawForward,
  reload: drawReload,
  enter: drawEnter,
  desktop: drawDesktop,
  tablet: drawTablet,
  mobile: drawMobile,
  custom: drawCustomSize,
  gear: drawGear,
  globe: drawGlobe,
  local: drawLocal,
  plus: drawPlus,
  close: drawClose,
  emptyBrowser: drawEmptyBrowser,
}

export function CanvasIcon({ name, size = 14, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const draw = DRAWERS[name]
    if (!draw) return
    const dpr = Math.max(2, typeof window !== 'undefined' ? (window.devicePixelRatio || 1) : 2)
    canvas.width = Math.round(size * dpr)
    canvas.height = Math.round(size * dpr)
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, size, size)
    draw(ctx, size)
  }, [name, size])

  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      className={className ? `abs-canvas-icon ${className}` : 'abs-canvas-icon'}
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    />
  )
}
