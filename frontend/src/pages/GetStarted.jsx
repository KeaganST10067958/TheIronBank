import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnvilTitle from '../components/AnvilTitle'
import IronButton from '../components/IronButton'

export default function GetStarted() {
  const navigate = useNavigate()
  const emberRef = useRef(null)

  // Create floating ember particles once on mount
  useEffect(() => {
    const root = emberRef.current
    if (!root) return
    const count = 48 // a bit richer
    const spans = []
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span')
      s.style.left = Math.random() * 100 + '%'
      s.style.setProperty('--dur', 2 + Math.random() * 2.8 + 's')
      const size = 2 + Math.random() * 4
      s.style.width = `${size}px`
      s.style.height = `${size}px`
      root.appendChild(s)
      spans.push(s)
    }
    return () => spans.forEach((s) => s.remove())
  }, [])

  // Stagger variants for subtitle + buttons
  const container = {
    hidden: { opacity: 0, y: 12, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        when: 'beforeChildren',
        staggerChildren: 0.14,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* steel texture */}
      <div className="noise" />

      {/* embers */}
      <div ref={emberRef} className="embers" />

      {/* subtle pulsing glow under the hero — timed to feel like heat after impact */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 0.25, 0.15, 0.25, 0.1], scale: [0.9, 1.02, 1, 1.03, 1] }}
        transition={{ duration: 4.5, times: [0, 0.25, 0.5, 0.75, 1], repeat: Infinity, repeatDelay: 2 }}
        className="pointer-events-none absolute -inset-x-20 top-[42%] h-24 rounded-full bg-ember-500/8 blur-2xl"
      />

      {/* content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="z-10 max-w-3xl mx-auto text-center px-6"
      >
        {/* Heavier, slower title slam handled inside <AnvilTitle /> */}
        <AnvilTitle />

        <motion.p
          variants={item}
          className="mt-6 text-neutral-300/90 max-w-xl mx-auto"
        >
          Where ledgers are sealed in steel and fortunes are forged in fire.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div variants={item}>
            <IronButton onClick={() => navigate('/login')} className="min-w-[220px]">
              Enter the Vault
            </IronButton>
          </motion.div>

          <motion.div variants={item}>
            <IronButton variant="secondary" onClick={() => navigate('/login')} className="min-w-[220px]">
              Learn More (WIP)
            </IronButton>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
