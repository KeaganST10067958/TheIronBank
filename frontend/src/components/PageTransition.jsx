import { motion } from 'framer-motion'

/**
 * PageTransition
 * Wrap the *page root* with this to get a soft fade/scale transition
 * on route changes. Keeps the iron theme feeling polished.
 *
 * Usage:
 *  <PageTransition>
 *    ...page content...
 *  </PageTransition>
 */
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.99, y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  )
}
