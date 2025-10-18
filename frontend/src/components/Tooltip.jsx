import { useState, useRef, useEffect } from 'react'

/**
 * Minimal tooltip component.
 * Usage:
 *  <Tooltip text="Sound effects on/off">
 *    <button>...</button>
 *  </Tooltip>
 */
export default function Tooltip({ text, children, side = 'bottom' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const positions = {
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }

  return (
    <span
      ref={ref}
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={`pointer-events-none absolute ${positions[side]} z-50 whitespace-nowrap
            rounded-md border border-iron-600/70 bg-iron-800/90 px-2.5 py-1.5 text-xs text-neutral-200 shadow-lg`}
        >
          {text}
          {/* little arrow */}
          <span
            className="absolute left-1/2 -translate-x-1/2 -top-1.5 w-3 h-3 rotate-45 border border-iron-600/70 bg-iron-800/90"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
          />
        </span>
      )}
    </span>
  )
}
