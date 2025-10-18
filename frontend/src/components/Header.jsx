import { useLocation, useNavigate } from 'react-router-dom'
import { useClickSound } from './ClickSoundProvider'
import Tooltip from './Tooltip'

/**
 * Top-right header controls:
 * - Home link (back to Get Started)
 * - SFX toggle (with tooltip, persists to localStorage)
 * - Small "Staff" link to /staff-login
 */
export default function Header() {
  const { enabled, toggle, play } = useClickSound()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <header className="fixed top-0 right-0 z-40 p-4 sm:p-5">
      <div className="flex items-center gap-3 sm:gap-4 bg-iron-800/60 border border-iron-600/60 rounded-xl px-3 py-2 backdrop-blur">
        {/* Home link (back to Get Started) */}
        {pathname === '/' ? (
          <span className="text-sm text-neutral-400 select-none">Home</span>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-sm text-neutral-300 hover:text-ember-300 underline underline-offset-4 decoration-iron-600/60"
            title="Back to Get Started"
          >
            Home
          </button>
        )}

        {/* Divider dot */}
        <span className="w-1 h-1 rounded-full bg-iron-600/80" />

        {/* SFX toggle with tooltip */}
        <Tooltip text={enabled ? 'Sound effects: ON' : 'Sound effects: OFF'}>
          <button
            type="button"
            aria-pressed={enabled}
            onClick={() => {
              const turningOn = !enabled
              toggle()
              if (turningOn) setTimeout(() => play(), 50) // tiny confirm click when turning ON
            }}
            className={`text-sm font-semibold px-3 py-1.5 rounded-lg border transition
              ${enabled
                ? 'bg-iron-700/80 border-iron-500 text-neutral-100'
                : 'bg-iron-900/60 border-iron-700 text-neutral-400'}
            `}
          >
            SFX: {enabled ? 'ON' : 'OFF'}
          </button>
        </Tooltip>

        {/* Divider dot */}
        <span className="w-1 h-1 rounded-full bg-iron-600/80" />

        {/* Staff link (subtle) */}
        {pathname === '/staff-login' ? (
          <span className="text-sm text-neutral-400 select-none">Staff</span>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/staff-login')}
            className="text-sm text-neutral-300 hover:text-ember-300 underline underline-offset-4 decoration-iron-600/60"
            title="Go to Staff Access"
          >
            Staff
          </button>
        )}
      </div>
    </header>
  )
}
