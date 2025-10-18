import { useEffect, useRef } from 'react'

/**
 * ClickSparks (high-visibility version)
 * - 28 round embers (size 6–10px) + 10 streaks (2x10px lines) with motion blur
 * - Strong glow + mix-blend so they pop on dark backgrounds
 * - 700ms travel for embers / 550ms for streaks
 * - Bright expanding flash ring behind particles
 * - Renders on top of button content (z-50)
 */
export default function ClickSparks({ fire }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!fire) return
    const host = ref.current
    if (!host) return

    const embers = []
    const streaks = []

    // --- FLASH RING ---
    const ring = document.createElement('span')
    ring.style.position = 'absolute'
    ring.style.left = '50%'
    ring.style.top = '50%'
    ring.style.width = '0px'
    ring.style.height = '0px'
    ring.style.border = '2px solid rgba(255,107,26,0.85)'
    ring.style.borderRadius = '9999px'
    ring.style.transform = 'translate(-50%, -50%) scale(0.2)'
    ring.style.opacity = '0.95'
    ring.style.filter = 'drop-shadow(0 0 16px rgba(255,107,26,0.65))'
    ring.style.pointerEvents = 'none'
    ring.style.transition =
      'transform 520ms cubic-bezier(.2,.8,.2,1), opacity 520ms linear'
    host.appendChild(ring)

    // next frame: expand and fade
    requestAnimationFrame(() => {
      const size = Math.max(host.clientWidth, host.clientHeight) * 1.6
      ring.style.width = `${size}px`
      ring.style.height = `${size}px`
      ring.style.transform = 'translate(-50%, -50%) scale(1)'
      ring.style.opacity = '0'
    })

    // --- ROUND EMBERS ---
    const emberCount = 28
    for (let i = 0; i < emberCount; i++) {
      const p = document.createElement('span')
      const angle = (i / emberCount) * Math.PI * 2 + (Math.random() * 0.6 - 0.3)
      const speed = 40 + Math.random() * 40
      const dx = Math.cos(angle) * speed
      const dy = Math.sin(angle) * speed
      const size = 6 + Math.random() * 4 // 6–10px

      p.style.position = 'absolute'
      p.style.left = '50%'
      p.style.top = '50%'
      p.style.width = `${size}px`
      p.style.height = `${size}px`
      p.style.borderRadius = '9999px'
      p.style.transform = 'translate(-50%, -50%)'
      p.style.pointerEvents = 'none'
      p.style.opacity = '1'
      p.style.background =
        'radial-gradient(circle, #fff3e0 0%, #ffd6a1 25%, #ff9f52 50%, #ff6b1a 70%, rgba(0,0,0,0) 72%)'
      p.style.filter =
        'drop-shadow(0 0 10px rgba(255,107,26,0.95)) drop-shadow(0 0 20px rgba(255,159,82,0.55))'
      p.style.mixBlendMode = 'screen'

      const dur = 700
      p.style.transition = `transform ${dur}ms cubic-bezier(.2,.8,.2,1), opacity ${dur}ms linear`

      host.appendChild(p)
      embers.push({ el: p, dx, dy })
    }

    // --- STREAKS (thin glowing lines) ---
    const streakCount = 10
    for (let i = 0; i < streakCount; i++) {
      const s = document.createElement('span')
      const angle = Math.random() * Math.PI * 2
      const speed = 55 + Math.random() * 55
      const dx = Math.cos(angle) * speed
      const dy = Math.sin(angle) * speed

      s.style.position = 'absolute'
      s.style.left = '50%'
      s.style.top = '50%'
      s.style.width = '2px'
      s.style.height = '10px'
      s.style.borderRadius = '2px'
      s.style.transform = `translate(-50%, -50%) rotate(${(angle * 180) / Math.PI}deg)`
      s.style.transformOrigin = 'center'
      s.style.pointerEvents = 'none'
      s.style.opacity = '1'
      s.style.background = 'linear-gradient(180deg, #ffffff, #ffb36a, rgba(0,0,0,0))'
      s.style.filter =
        'drop-shadow(0 0 8px rgba(255,107,26,0.9)) blur(0.2px)'
      s.style.mixBlendMode = 'screen'

      const dur = 550
      s.style.transition = `transform ${dur}ms cubic-bezier(.2,.8,.2,1), opacity ${dur}ms linear`

      host.appendChild(s)
      streaks.push({ el: s, dx, dy })
    }

    // fly out on next frame
    requestAnimationFrame(() => {
      embers.forEach(({ el, dx, dy }) => {
        el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`
        el.style.opacity = '0'
      })
      streaks.forEach(({ el, dx, dy }) => {
        el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${el.style.transform.match(/rotate\\(([^)]+)\\)/)[1]})`
        el.style.opacity = '0'
      })
    })

    // cleanup
    const tt = setTimeout(() => {
      try { ring.remove() } catch {}
      embers.forEach(({ el }) => el.remove())
      streaks.forEach(({ el }) => el.remove())
    }, 800)

    return () => clearTimeout(tt)
  }, [fire])

  return <div ref={ref} className="pointer-events-none absolute inset-0 z-50" />
}
