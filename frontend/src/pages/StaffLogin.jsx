import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import IronButton from '../components/IronButton'

/**
 * StaffLogin (enhanced UI)
 * - Floating labels
 * - Password show/hide
 * - Error visuals + shake on invalid blur
 * - No auth yet: login routes to /staff
 */
export default function StaffLogin() {
  const navigate = useNavigate()

  const [staff, setStaff] = useState('')
  const [pass, setPass] = useState('')
  const [touched, setTouched] = useState({ staff: false, pass: false })
  const [showPass, setShowPass] = useState(false)

  const staffInvalid = touched.staff && staff.trim() === ''
  const passInvalid = touched.pass && pass.trim() === ''

  const labelCx = (hasValue, invalid) =>
    [
      'pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 px-1 text-sm transition-all',
      'bg-iron-900/60 rounded',
      'peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-neutral-400 peer-placeholder-shown:text-base',
      'peer-focus:top-2 peer-focus:text-xs peer-focus:text-ember-300',
      hasValue ? 'top-2 text-xs text-neutral-300' : '',
      invalid ? 'text-red-300' : '',
    ].join(' ')

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="noise" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-iron-800/10 to-iron-900" />

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="z-10 w-full max-w-md mx-auto px-6 py-12"
      >
        <section className="bg-iron-900/60 border border-iron-700 rounded-2xl p-6 md:p-8">
          <h1 className="font-got text-3xl tracking-wider text-neutral-200">
            Staff Access
          </h1>
          <p className="mt-2 text-neutral-400 text-sm">Authorized personnel only.</p>

          <div className="mt-5 grid gap-4">
            {/* Staff ID / Email */}
            <motion.div
              animate={staffInvalid ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.38 }}
              className="relative"
            >
              <input
                id="staff-id"
                value={staff}
                onChange={(e) => setStaff(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, staff: true }))}
                placeholder=" "
                autoComplete="username"
                className={[
                  'peer w-full bg-iron-800/70 border rounded-lg px-4 pt-5 pb-2 outline-none',
                  'focus:ring-2 focus:ring-ember-500/30',
                  staffInvalid ? 'border-red-500/80' : 'border-iron-600',
                ].join(' ')}
              />
              <label htmlFor="staff-id" className={labelCx(!!staff, staffInvalid)}>
                Staff ID or Email
              </label>
              {staffInvalid && (
                <p className="mt-1 text-xs text-red-300">Please enter your staff ID or email.</p>
              )}
            </motion.div>

            {/* Password */}
            <motion.div
              animate={passInvalid ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.38 }}
              className="relative"
            >
              <input
                id="staff-pass"
                type={showPass ? 'text' : 'password'}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, pass: true }))}
                placeholder=" "
                autoComplete="current-password"
                className={[
                  'peer w-full bg-iron-800/70 border rounded-lg pl-4 pr-12 pt-5 pb-2 outline-none',
                  'focus:ring-2 focus:ring-ember-500/30',
                  passInvalid ? 'border-red-500/80' : 'border-iron-600',
                ].join(' ')}
              />
              <label htmlFor="staff-pass" className={labelCx(!!pass, passInvalid)}>
                Password
              </label>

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

          <IronButton
            variant="secondary"
            onClick={() => navigate('/staff')}
            className="mt-6 w-full"
          >
            Staff Login
          </IronButton>

          <button
            onClick={() => navigate('/login')}
            className="mt-4 block text-sm text-neutral-300 hover:text-ember-300 underline underline-offset-4"
            title="Back to customer login"
          >
            ← Back to Customer Login
          </button>
        </section>
      </motion.main>
    </div>
  )
}
