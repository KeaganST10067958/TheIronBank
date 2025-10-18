import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import IronButton from '../components/IronButton'

export default function Login() {
  const navigate = useNavigate()

  // simple local state for form visuals only (no real auth)
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [touched, setTouched] = useState({ user: false, pass: false })
  const [showPass, setShowPass] = useState(false)

  const userInvalid = touched.user && user.trim() === ''
  const passInvalid = touched.pass && pass.trim() === ''

  // small helper to build label classes
  const labelCx = (hasValue, invalid) =>
    [
      'pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 px-1 text-sm transition-all',
      'bg-iron-800/60 rounded',
      'peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-neutral-400 peer-placeholder-shown:text-base',
      'peer-focus:top-2 peer-focus:text-xs peer-focus:text-ember-300',
      hasValue ? 'top-2 text-xs text-neutral-300' : '',
      invalid ? 'text-red-300' : '',
    ].join(' ')

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* steel texture + subtle gradient */}
      <div className="noise" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-iron-800/10 to-iron-900" />

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 w-full max-w-3xl mx-auto px-6 py-10"
      >
        {/* CUSTOMER (primary focus) */}
        <section className="bg-iron-800/60 border border-iron-600 rounded-2xl p-8 shadow-[0_0_30px_rgba(255,107,26,0.12)]">
          <h1 className="font-got text-4xl tracking-wider">Customer Login</h1>
          <p className="mt-2 text-neutral-300">
            Access your vaults, transfers, and ledgers.
          </p>

          {/* Inputs with floating labels + shake on invalid blur */}
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {/* Username / Email */}
            <motion.div
              animate={
                userInvalid
                  ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.38 }}
              className="relative"
            >
              <input
                id="login-username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, user: true }))}
                placeholder=" "
                autoComplete="username"
                className={[
                  'peer w-full bg-iron-700/70 border rounded-lg px-4 pt-5 pb-2 outline-none',
                  'focus:ring-2 focus:ring-ember-500/40',
                  userInvalid ? 'border-red-500/80' : 'border-iron-500',
                ].join(' ')}
              />
              <label htmlFor="login-username" className={labelCx(!!user, userInvalid)}>
                Email or Username
              </label>
              {userInvalid && (
                <p className="mt-1 text-xs text-red-300">Please enter your email or username.</p>
              )}
            </motion.div>

            {/* Password */}
            <motion.div
              animate={
                passInvalid
                  ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.38 }}
              className="relative"
            >
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, pass: true }))}
                placeholder=" "
                autoComplete="current-password"
                className={[
                  'peer w-full bg-iron-700/70 border rounded-lg pl-4 pr-12 pt-5 pb-2 outline-none',
                  'focus:ring-2 focus:ring-ember-500/40',
                  passInvalid ? 'border-red-500/80' : 'border-iron-500',
                ].join(' ')}
              />
              <label htmlFor="login-password" className={labelCx(!!pass, passInvalid)}>
                Password
              </label>

              {/* password reveal toggle */}
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-300/90 hover:text-ember-300 px-2 py-1 rounded"
                aria-label={showPass ? 'Hide password' : 'Show password'}
                title={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? 'Hide' : 'Show'}
              </button>

              {passInvalid && (
                <p className="mt-1 text-xs text-red-300">Please enter your password.</p>
              )}
            </motion.div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <label className="flex items-center gap-2 text-sm text-neutral-300/90">
              <input type="checkbox" className="accent-ember-500" />
              Remember me
            </label>

            {/* subtle link to staff page (also available in the header) */}
            <button
              onClick={() => navigate('/staff-login')}
              className="text-sm text-neutral-400 hover:text-ember-300 underline underline-offset-4"
              title="Staff access"
            >
              Staff?
            </button>
          </div>

          {/* For now this just routes without auth logic */}
          <IronButton
            onClick={() => navigate('/customer')}
            className="mt-8 w-full sm:w-auto"
          >
            Sign In
          </IronButton>
        </section>
      </motion.main>
    </div>
  )
}
