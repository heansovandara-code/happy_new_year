import { motion } from 'framer-motion'
import { forwardRef, type ReactNode } from 'react'

type SceneTransitionProps = {
  children: ReactNode
}

export const SceneTransition = forwardRef<HTMLElement, SceneTransitionProps>(
  function SceneTransition({ children }, ref) {
    return (
      <motion.section
        ref={ref}
        className="absolute inset-0 z-10"
        initial={{ opacity: 0, scale: 1.045, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.985, y: -12 }}
        transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.section>
    )
  },
)
