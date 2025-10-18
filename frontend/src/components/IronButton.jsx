import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useClickSound } from './ClickSoundProvider'
import ClickSparks from './ClickSparks'

/**
 * IronButton
 * - Hover/press motion
 * - Anvil SFX (respects global toggle)
 * - Ember sparks + bright flash on click
 */
export default function IronButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  ...props
}) {
  const { play } = useClickSound()
  const [fire, setFire] = useState(false)
  const [flash, setFlash] = useState(false)
  const flashRef = useRef(null)

  const base =
    'relative inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold tracking-wide transition-colors border focus:outline-none focus:ring-2 focus:ring-ember-400/40 overflow-hidden'
  const variants = {
    primary:
      'bg-iron-700/80 hover:bg-iron-600 active:bg-iron-700 border-iron-500 text-white shadow-[0_0_20px_rgba(255,107,26,0.18)_inset]',
    secondary:
      'bg-iron-800/80 hover:bg-iron-700 active:bg-iron-800 border-iron-600 text-neutral-200',
  }

  function triggerFlash() {
    // toggle sparks
    setFire(false)
    queueMicrotask(() => setFire(true))

    // trigger bright flash overlay
    setFlash(false)
    // next frame so transition runs
    requestAnimationFrame(() => {
      setFlash(true)
      // auto clear after animation
      setTimeout(() => setFlash(false), 180) // ~0.18s flash
    })
  }

  function handleClick(e) {
    play()
    triggerFlash()
    onClick && onClick(e)
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${variants[variant]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {/* subtle ember rim light */}
      <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-ember-500/25" />

      {/* CONTENT */}
      <span className="relative z-10">{children}</span>

      {/* FLASH OVERLAY (very bright, very brief) */}
      <span
        ref={flashRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-40 rounded-xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,191,120,0.9) 0%, rgba(255,129,40,0.55) 35%, rgba(255,107,26,0.30) 55%, rgba(0,0,0,0) 65%)',
          boxShadow:
            '0 0 24px rgba(255,129,40,0.65), 0 0 60px rgba(255,107,26,0.35) inset',
          opacity: flash ? 1 : 0,
          transform: flash ? 'scale(1.0)' : 'scale(0.9)',
          transition: 'opacity 160ms ease-out, transform 160ms ease-out',
          mixBlendMode: 'screen',
        }}
      />

      {/* EXPANDING RING (paired with flash) */}
      <span
        aria-hidden
        className="pointer-events-none absolute z-30 rounded-full border-2 border-ember-400/90"
        style={{
          left: '50%',
          top: '50%',
          width: flash ? '180%' : '0%',
          height: flash ? '180%' : '0%',
          transform: 'translate(-50%, -50%)',
          opacity: flash ? 0 : 0.95,
          transition: 'width 220ms cubic-bezier(.2,.8,.2,1), height 220ms cubic-bezier(.2,.8,.2,1), opacity 220ms linear',
          filter: 'drop-shadow(0 0 16px rgba(255,107,26,0.65))',
        }}
      />

      {/* Ember spark burst overlay (top-most particles) */}
      <ClickSparks fire={fire} />
    </motion.button>
  )
}
