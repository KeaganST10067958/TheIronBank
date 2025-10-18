import { motion } from 'framer-motion'

/**
 * THE IRON BANK title with a slower, heavier anvil slam.
 * - Reduced spring stiffness + slight delay for a weighty feel
 * - Longer impact ring + heat shimmer durations
 */
export default function AnvilTitle() {
  return (
    <div className="relative select-none">
      {/* Expanding impact ring (slower) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="animate-impactRing w-72 h-10 rounded-xl border border-ember-500/40"
          style={{ animationDuration: '1200ms' }}
        />
      </div>

      <motion.h1
        initial={{ y: -280, scale: 1.06, rotateX: 14, opacity: 0 }}
        animate={{ y: 0, scale: 1, rotateX: 0, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 60, // lower = slower
          damping: 28,    // higher = less jitter
          delay: 0.15,    // brief anticipation before impact
        }}
        className="font-got text-5xl md:text-6xl lg:text-7xl text-neutral-100 tracking-widest text-center drop-shadow-[0_10px_14px_rgba(0,0,0,0.6)]"
        style={{ textShadow: '0 0 18px rgba(255,107,26,0.45)' }}
      >
        THE IRON BANK
      </motion.h1>

      {/* Subtle heat shimmer (slower) */}
      <div
        className="absolute -inset-x-10 top-full h-6 animate-heatShimmer bg-gradient-to-b from-ember-500/10 to-transparent rounded-full"
        style={{ animationDuration: '5.5s' }}
      />
    </div>
  )
}
