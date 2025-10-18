import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from '../components/Header'
import PageTransition from '../components/PageTransition'

/**
 * Layout that renders the header and animates child routes.
 * Uses AnimatePresence + PageTransition keyed by pathname.
 */
export default function AnimatedLayout() {
  const location = useLocation()

  return (
    <>
      <Header />
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Outlet />
        </PageTransition>
      </AnimatePresence>
    </>
  )
}
